import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCheckInDto } from './dto/create-checkin.dto';
import { CheckInStatus } from '@prisma/client';
import { evaluateUnits, GeoUnit, isValidCoordinate, MAX_ACCEPTED_ACCURACY_METERS, MAX_READING_AGE_MS } from './geofence';

@Injectable()
export class CheckInsService {
  constructor(private prisma: PrismaService) {}

  async checkIn(userId: string, dto: CreateCheckInDto) {
    const requested = dto.restaurantSlug
      ? await this.prisma.restaurant.findUnique({ where: { slug: dto.restaurantSlug } })
      : null;
    if (dto.restaurantSlug && !requested) {
      throw new NotFoundException(`Estabelecimento "${dto.restaurantSlug}" não encontrado.`);
    }

    const brandSlug = requested?.brandSlug ?? 'pretobar';
    const units = await this.prisma.restaurant.findMany({ where: { isActive: true, brandSlug } });
    if (!units.length) throw new NotFoundException('Nenhuma unidade disponível para check-in.');

    const now = new Date();
    const hasPosition = isValidCoordinate(dto.approxLatitude, dto.approxLongitude);
    let target = requested;
    let approxDistanceMeters: number | null = null;
    let verifiedByGeofence = false;

    if (hasPosition) {
      if (dto.readingTimestamp != null && Math.abs(now.getTime() - dto.readingTimestamp) > MAX_READING_AGE_MS) {
        throw new BadRequestException({ code: 'LOCATION_STALE', message: 'A leitura de localização está desatualizada. Tente novamente.' });
      }
      if (dto.accuracyMeters != null && dto.accuracyMeters > MAX_ACCEPTED_ACCURACY_METERS) {
        throw new BadRequestException({
          code: 'LOCATION_IMPRECISE',
          message: `O GPS está impreciso (± ${Math.round(dto.accuracyMeters)} m). Ative a localização precisa, aproxime-se de uma janela ou da calçada e tente de novo.`,
        });
      }
      const ranked = evaluateUnits(units as unknown as GeoUnit[], {
        latitude: dto.approxLatitude as number,
        longitude: dto.approxLongitude as number,
        accuracyMeters: dto.accuracyMeters,
      });
      const matched = ranked.find((r) => r.inside && r.unit.geofenceEnabled);
      if (matched) {
        target = units.find((u) => u.id === matched.unit.id) ?? target;
        approxDistanceMeters = matched.distanceMeters;
        verifiedByGeofence = true;
      } else {
        const requestedRule = requested && ranked.find((r) => r.unit.id === requested.id);
        if (requested && !requested.geofenceEnabled) {
          // Modo demonstração da unidade: validação desligada por um administrador.
          approxDistanceMeters = requestedRule?.distanceMeters ?? null;
        } else {
          const nearest = ranked.find((r) => r.unit.geofenceEnabled) ?? ranked[0];
          throw new BadRequestException({
            code: 'GEOFENCE_OUTSIDE',
            message: nearest
              ? `Você está a ${nearest.distanceMeters} m do ${nearest.unit.name}. Chegue ao bar para marcar presença.`
              : 'Não foi possível localizar uma unidade próxima.',
            nearest: nearest && {
              slug: nearest.unit.slug,
              name: nearest.unit.name,
              distanceMeters: nearest.distanceMeters,
              radiusMeters: nearest.effectiveRadiusMeters,
            },
          });
        }
      }
    } else {
      if (!requested) {
        throw new BadRequestException({ code: 'LOCATION_REQUIRED', message: 'Precisamos da sua localização para confirmar que você está no bar.' });
      }
      if (requested.geofenceEnabled) {
        throw new BadRequestException({ code: 'LOCATION_REQUIRED', message: 'Precisamos da sua localização para confirmar que você está no bar.' });
      }
    }

    const restaurant = target as NonNullable<typeof target>;
    // Duração padrão: 4 horas
    const expiresAt = new Date(now.getTime() + 4 * 3600000);

    return this.prisma.$transaction(async tx => {
      // A atualização do perfil serializa check-ins simultâneos da mesma conta.
      await tx.profile.update({ where: { userId }, data: { checkInCount: { increment: 1 } } });
      await tx.checkIn.updateMany({ where: { userId, status: CheckInStatus.ACTIVE }, data: { status: CheckInStatus.CHECKED_OUT, endedAt: now } });
      return tx.checkIn.create({
        data: {
          userId,
          restaurantId: restaurant.id,
          status: CheckInStatus.ACTIVE,
          startedAt: now,
          expiresAt,
          approxDistanceMeters,
          accuracyMeters: dto.accuracyMeters ?? null,
          verifiedByGeofence,
        },
        include: {
          restaurant: true,
        },
      });
    });
  }


  async checkOut(userId: string) {
    const activeCheckIn = await this.prisma.checkIn.findFirst({
      where: {
        userId,
        status: CheckInStatus.ACTIVE,
      },
    });

    if (!activeCheckIn) {
      throw new BadRequestException('Você não possui nenhum check-in ativo no momento.');
    }

    const updated = await this.prisma.checkIn.update({
      where: { id: activeCheckIn.id },
      data: {
        status: CheckInStatus.CHECKED_OUT,
        endedAt: new Date(),
      },
    });

    return { message: 'Check-out realizado com sucesso.', checkIn: updated };
  }

  async getActiveCheckIn(userId: string) {
    const active = await this.prisma.checkIn.findFirst({
      where: {
        userId,
        status: CheckInStatus.ACTIVE,
        expiresAt: { gt: new Date() },
      },
      include: {
        restaurant: true,
      },
      orderBy: { startedAt: 'desc' },
    });

    return active;
  }

  async getNearbyUnits(latitude?: number, longitude?: number, accuracyMeters?: number) {
    const units = await this.prisma.restaurant.findMany({
      where: { isActive: true, brandSlug: 'pretobar' },
      orderBy: { name: 'asc' },
    });

    if (!isValidCoordinate(latitude, longitude)) {
      return {
        located: false,
        units: units.map((u) => ({
          slug: u.slug,
          name: u.name,
          unitLabel: u.unitLabel || u.neighborhood,
          address: u.address,
          neighborhood: u.neighborhood,
          servesLunch: u.servesLunch,
          geofenceEnabled: u.geofenceEnabled,
          radiusMeters: u.geofenceRadiusMeters,
          calibrated: Boolean(u.locationCalibratedAt),
          distanceMeters: null,
          inside: false,
        })),
      };
    }

    const ranked = evaluateUnits(units as unknown as GeoUnit[], {
      latitude: latitude as number,
      longitude: longitude as number,
      accuracyMeters,
    });

    return {
      located: true,
      matchedSlug: ranked.find((r) => r.inside)?.unit.slug ?? null,
      units: ranked.map((r) => {
        const full = units.find((u) => u.id === r.unit.id)!;
        return {
          slug: full.slug,
          name: full.name,
          unitLabel: full.unitLabel || full.neighborhood,
          address: full.address,
          neighborhood: full.neighborhood,
          servesLunch: full.servesLunch,
          geofenceEnabled: full.geofenceEnabled,
          radiusMeters: r.effectiveRadiusMeters,
          calibrated: Boolean(full.locationCalibratedAt),
          distanceMeters: r.distanceMeters,
          inside: r.inside,
        };
      }),
    };
  }

  async getLoyalty(userId: string) {
    const [profile, verifiedCount, recentUnits] = await Promise.all([
      this.prisma.profile.findUnique({ where: { userId }, select: { checkInCount: true } }),
      this.prisma.checkIn.count({ where: { userId, verifiedByGeofence: true } }),
      this.prisma.checkIn.findMany({
        where: { userId },
        orderBy: { startedAt: 'desc' },
        take: 10,
        select: {
          startedAt: true,
          verifiedByGeofence: true,
          restaurant: { select: { slug: true, name: true, unitLabel: true, neighborhood: true } },
        },
      }),
    ]);

    const totalCheckIns = profile?.checkInCount ?? 0;
    const cycleSize = 10;
    const stamps = totalCheckIns % cycleSize;
    const completedCycles = Math.floor(totalCheckIns / cycleSize);
    const tier =
      totalCheckIns >= 20
        ? { id: 'embaixador', label: 'Embaixador Meu Preto', badge: '👑' }
        : totalCheckIns >= 10
          ? { id: 'socio', label: 'Sócio da Mesa', badge: '🍻' }
          : totalCheckIns >= 4
            ? { id: 'frequente', label: 'Frequente da Calçada', badge: '🔥' }
            : { id: 'chegando', label: 'Chegando na Resenha', badge: '✨' };

    return {
      totalCheckIns,
      verifiedCheckIns: verifiedCount,
      stamps,
      cycleSize,
      remainingForReward: cycleSize - stamps,
      completedCycles,
      rewardTitle: 'Porção de Pastéis do Preto por conta da casa',
      tier,
      recentVisits: recentUnits.map((v) => ({
        date: v.startedAt,
        verified: v.verifiedByGeofence,
        unitSlug: v.restaurant.slug,
        unitName: v.restaurant.name,
        unitLabel: v.restaurant.unitLabel || v.restaurant.neighborhood,
      })),
    };
  }

  async getWhoIsHere(restaurantSlug: string, currentUserId?: string, filter?: 'all' | 'new' | 'friends' | 'flirt') {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { slug: restaurantSlug },
    });

    if (!restaurant) {
      throw new NotFoundException(`Estabelecimento "${restaurantSlug}" não encontrado.`);
    }

    const now = new Date();

    // Auto-expirar check-ins vencidos em background
    await this.prisma.checkIn.updateMany({
      where: {
        restaurantId: restaurant.id,
        status: CheckInStatus.ACTIVE,
        expiresAt: { lte: now },
      },
      data: {
        status: CheckInStatus.EXPIRED,
      },
    });

    // Buscar lista de IDs de amigos que o usuário atual segue
    let followedUserIds: string[] = [];
    if (currentUserId && filter === 'friends') {
      const follows = await this.prisma.follow.findMany({
        where: { followerId: currentUserId },
        select: { followingId: true },
      });
      followedUserIds = follows.map((f) => f.followingId);
    }

    // Buscar quem bloqueou ou foi bloqueado
    let blockedUserIds: string[] = [];
    if (currentUserId) {
      const blocks = await this.prisma.block.findMany({
        where: {
          OR: [{ blockerId: currentUserId }, { blockedId: currentUserId }],
        },
      });
      blockedUserIds = blocks.map((b) => (b.blockerId === currentUserId ? b.blockedId : b.blockerId));
    }

    const checkIns = await this.prisma.checkIn.findMany({
      where: {
        restaurantId: restaurant.id,
        status: CheckInStatus.ACTIVE,
        expiresAt: { gt: now },
        user: {
          id: { notIn: blockedUserIds, ...(filter === 'friends' ? { in: followedUserIds } : {}) },
          status: 'ACTIVE',
          profile: {
            invisibleMode: false,
            isPrivate: false,
            ...(filter === 'new' ? { checkInCount: { lte: 6 } } : {}),
            ...(filter === 'flirt' ? { showInFlirtRadar: true } : {}),
          },
        },
      },
      include: {
        user: {
          include: {
            profile: true,
          },
        },
      },
      orderBy: { startedAt: 'desc' },
    });

    // Contagem total de pessoas presentes no momento
    const totalCount = await this.prisma.checkIn.count({
      where: {
        restaurantId: restaurant.id,
        status: CheckInStatus.ACTIVE,
        expiresAt: { gt: now },
      },
    });

    // Mapear resultado para formato limpo sem expor dados privados
    const patrons = checkIns.map((ci) => {
      const p = ci.user.profile;
      return {
        checkInId: ci.id,
        userId: ci.user.id,
        name: p?.name || 'Frequentador',
        username: p?.username || 'usuario',
        avatarUrl: p?.avatarUrl,
        bio: p?.bio,
        city: p?.city,
        interests: p?.interests || [],
        checkInCount: p?.checkInCount || 1,
        showInFlirtRadar: p?.showInFlirtRadar ?? true,
        startedAt: ci.startedAt,
        timePresentMinutes: Math.max(0, Math.floor((now.getTime() - new Date(ci.startedAt).getTime()) / 60000)),
      };
    });

    return {
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        slug: restaurant.slug,
      },
      totalActivePatrons: totalCount,
      patrons,
    };
  }

  private calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371e3; // Metros
    const φ1 = (lat1 * Math.PI) / 180;
    const φ2 = (lat2 * Math.PI) / 180;
    const Δφ = ((lat2 - lat1) * Math.PI) / 180;
    const Δλ = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return Math.round(R * c);
  }
}
