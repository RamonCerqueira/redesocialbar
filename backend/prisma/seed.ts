import { PrismaClient, Role, UserStatus, RestaurantRole, CheckInStatus, PostType, ReactionType, InterestStatus, EventRsvpStatus, CouponStatus, MeetupStatus } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando Seed Multi-Unidade do Tô no Preto Bar (Pituba + Patamares)...');

  await prisma.auditLog.deleteMany();
  await prisma.advertisement.deleteMany();
  await prisma.block.deleteMany();
  await prisma.report.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.message.deleteMany();
  await prisma.conversationParticipant.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.meetupParticipant.deleteMany();
  await prisma.meetup.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.promotion.deleteMany();
  await prisma.eventParticipant.deleteMany();
  await prisma.event.deleteMany();
  await prisma.match.deleteMany();
  await prisma.interest.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.reaction.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.postMedia.deleteMany();
  await prisma.post.deleteMany();
  await prisma.checkIn.deleteMany();
  await prisma.restaurantMember.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.restaurant.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('PretoBar@2026', 10);

  // 1. Unidade Pituba (Matriz desde 2010)
  const pituba = await prisma.restaurant.create({
    data: {
      name: 'Preto Bar Pituba',
      slug: 'pretobar',
      brandSlug: 'pretobar',
      unitLabel: 'Pituba',
      servesLunch: false,
      geofenceEnabled: true,
      geofenceRadiusMeters: 100,
      tagline: 'Ponto de encontro da vida noturna soteropolitana desde 2010',
      description:
        'A matriz clássica da Rua Guillard Muniz: chopes Amstel e Heineken trincando, Drinks do Pretinho, pastéis e petiscos clássicos de boteco, mesinhas na calçada, telão para jogos e sala climatizada exclusiva de 30 m² para aniversários (até 35 pessoas).',
      address: 'Rua Guillard Muniz, 771',
      neighborhood: 'Pituba',
      city: 'Salvador',
      state: 'BA',
      phone: '(71) 99706-5636',
      instagram: '@pretobar',
      logoUrl: '/LogoPretoBarSemFundo.png',
      coverUrl: '/hero-preto-bar.png',
      rating: 4.5,
      approxLatitude: -12.9915,
      approxLongitude: -38.4607,
      openingHours: {
        'Segunda-feira': 'Fechado',
        'Terça-feira': '18:00 às 00:00',
        'Quarta-feira': '18:00 às 00:00',
        'Quinta-feira': '14:00 às 01:00',
        'Sexta-feira': '18:00 às 02:00',
        'Sábado': '18:00 às 02:00',
        'Domingo': '17:00 às 23:00',
      },
      menuCategories: [
        {
          name: 'Pastéis do Preto & Clássicos de Boteco',
          highlight: true,
          items: [
            { name: 'Pastel de Coração com Catupiry', price: 'R$ 33,70', description: 'Queridinho da casa: massa sequinha e recheio farto de coração, queijo e catupiry', tags: ['Mais pedido', 'Especialidade'] },
            { name: 'Croquetes de Fumeiro', price: 'R$ 38,70', description: 'Crocantes por fora, cremosos por dentro com fumeiro artesanal e queijo derretido', tags: ['Clássico'] },
            { name: "L'amour (Queijo Brie Folhado)", price: 'R$ 47,20', description: 'Queijo brie envolto em massa folhada dourada com geleia de pimenta artesanal', tags: ['Para compartilhar'] },
            { name: 'Sanduíche Da Casa', price: 'R$ 57,70', description: 'Cubos de filé mignon, queijo muçarela derretido e maionese de bacon artesanal', tags: ['Boteco raiz'] },
          ],
        },
        {
          name: 'Pratos & Porções para Compartilhar',
          items: [
            { name: 'Prato Da Roça', price: 'R$ 60,70', description: 'Picadinho de filé mignon flambado no conhaque, molho escuro, ovo de gema mole, banana-da-terra, arroz e farofa crocante', tags: ['Clássico do Preto'] },
            { name: 'Bueno (Filé Mignon ao Gorgonzola)', price: 'R$ 87,90', description: 'Cubos de filé mignon flambados no conhaque ao molho cremoso de gorgonzola com torradas', tags: ['Para a mesa'] },
            { name: 'Baiano (Carne do Sol com Fritas)', price: 'R$ 74,00', description: 'Carne do sol acebolada acompanhada de fritas crocantes, vinagrete e farofa' },
            { name: 'Atlântico (Camarão ao Gorgonzola)', price: 'R$ 84,00', description: 'Camarões salteados no creme de gorgonzola servidos bem quentes' },
          ],
        },
        {
          name: 'Chopes & Drinks do Pretinho',
          highlight: true,
          items: [
            { name: 'Chopp Amstel (300ml)', price: 'R$ 6,90', description: 'Na pressão com colarinho cremoso — Happy Hour promocional a R$ 4,90 em dias selecionados!', tags: ['Happy Hour R$ 4,90'] },
            { name: 'Chopp Amstel (Pint 500ml)', price: 'R$ 11,90', description: 'Pint trincando direto da torneira do Preto' },
            { name: 'Chopp Heineken (300ml / Pint 500ml)', price: 'R$ 9,90', description: 'Puro malte ultra gelado (Pint 500ml por R$ 14,90)', tags: ['Puro malte'] },
            { name: 'Gin Crush (Drinks do Pretinho)', price: 'R$ 30,90', description: 'Gin Beefeater, tangerina, limão siciliano e espuma cremosa de gengibre', tags: ['Autoral'] },
            { name: 'Gin Mule / Gin Pitaya', price: 'R$ 32,90', description: 'Coquetelaria autoral da linha Drinks do Pretinho com frutas frescas e especiarias' },
          ],
        },
      ],
    },
  });

  // 2. Unidade Patamares (Inaugurada em Julho/2026 · Chef Jamil Máximo · Almoço Sex–Dom)
  const patamares = await prisma.restaurant.create({
    data: {
      name: 'Preto Bar Patamares',
      slug: 'pretobar-patamares',
      brandSlug: 'pretobar',
      unitLabel: 'Patamares',
      servesLunch: true,
      geofenceEnabled: true,
      geofenceRadiusMeters: 100,
      tagline: '16 anos de Preto Bar em ambiente 100% climatizado com Almoço do Pretinho',
      description:
        'A nova unidade do Grupo Preto na Rua Bicuíba: ambiente totalmente climatizado, comanda individual, cozinha assinada pelo Chef Jamil Máximo, Almoço do Pretinho de sexta a domingo a partir das 12h e toda a resenha clássica do Preto Bar.',
      address: 'Rua Bicuíba, 55',
      neighborhood: 'Patamares',
      city: 'Salvador',
      state: 'BA',
      phone: '(71) 99706-5636',
      instagram: '@pretobar',
      logoUrl: '/LogoPretoBarSemFundo.png',
      coverUrl: '/hero-preto-bar.png',
      rating: 4.7,
      approxLatitude: -12.9583,
      approxLongitude: -38.4045,
      openingHours: {
        'Segunda-feira': 'Fechado',
        'Terça-feira': '17:00 às 00:00',
        'Quarta-feira': '17:00 às 00:00',
        'Quinta-feira': '17:00 às 00:00',
        'Sexta-feira': '12:00 às 01:00',
        'Sábado': '12:00 às 01:00',
        'Domingo': '12:00 às 00:00',
      },
      menuCategories: [
        {
          name: 'Almoço do Pretinho (Sex, Sáb e Dom · 12h)',
          highlight: true,
          description: 'Menu especial de almoço assinado pelo Chef Jamil Máximo na unidade Patamares.',
          items: [
            { name: 'Feijoada do Pretinho', price: 'R$ 69,90', description: 'Feijoada completa com carnes selecionadas, arroz, couve, farofa e laranja', tags: ['Sex a Dom'] },
            { name: 'Moqueca Baiana (Peixe ou Camarão)', price: 'R$ 89,90', description: 'Receita tradicional baiana servida fumegante com arroz, pirão e farofa de dendê', tags: ['Chef Jamil'] },
            { name: 'Filé Mignon à Brazuca', price: 'R$ 64,90', description: 'Filé mignon (200g) grelhado no ponto com vinagrete, farofa, arroz e batata frita' },
            { name: 'Prato Da Roça', price: 'R$ 60,70', description: 'Picadinho de filé mignon flambado no conhaque, molho escuro, ovo de gema mole, banana-da-terra, arroz e farofa', tags: ['Clássico'] },
            { name: 'Filé à Parmegiana', price: 'R$ 68,90', description: 'Empanado crocante coberto com molho artesanal de tomate e queijo gratinado' },
          ],
        },
        {
          name: 'Criações do Chef Jamil Máximo & Petiscos',
          items: [
            { name: 'Nino Moela', price: 'R$ 36,90', description: 'Moela de galinha marinada no tempero exclusivo do Chef Jamil, servida com pão', tags: ['Novo'] },
            { name: 'Tábua Furiosa', price: 'R$ 94,90', description: 'Fumeiro em cubos acebolado, frango empanado, dadinhos de tapioca e fritas com aioli branco e geleia de pimenta', tags: ['Para a galera'] },
            { name: 'Coxinha Sem Massa na Panko', price: 'R$ 37,90', description: 'Recheada com frango bem temperado e catupiry cremoso, empanada na farinha panko' },
            { name: 'Croquetes de Fumeiro', price: 'R$ 38,70', description: 'Fumeiro artesanal com queijo derretido, vinagrete e limão' },
            { name: 'Pastel de Coração com Catupiry', price: 'R$ 33,70', description: 'O clássico da casa também na unidade Patamares' },
          ],
        },
        {
          name: 'Chopes & Drinks do Pretinho',
          items: [
            { name: 'Chopp Amstel (300ml / Pint 500ml)', price: 'R$ 6,90', description: 'Pint 500ml por R$ 11,90 · Terça com Happy Hour promocional a R$ 4,90', tags: ['Happy Hour'] },
            { name: 'Chopp Heineken (300ml / Pint 500ml)', price: 'R$ 9,90', description: 'Pint 500ml por R$ 14,90 — servido trincando na comanda individual' },
            { name: 'Gin Crush (Beefeater)', price: 'R$ 30,90', description: 'Tangerina, limão siciliano e espuma de gengibre' },
            { name: 'Gin Red White', price: 'R$ 33,90', description: 'Gin Beefeater com frutas vermelhas e toque cítrico refrescante' },
          ],
        },
      ],
    },
  });

  console.log(`✅ Unidades criadas: ${pituba.name} (${pituba.slug}) e ${patamares.name} (${patamares.slug})`);

  // 3. Usuários Demonstrativos (divididos entre Pituba e Patamares)
  const usersData = [
    {
      email: 'ramon@tonopretobar.com.br',
      name: 'Ramon Valente',
      username: 'ramonvalente',
      role: Role.RESTAURANT_ADMIN,
      bio: 'Frequentador fiel do Preto Bar na Pituba. Chopp Heineken trincando, telão e boas conversas na calçada.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      interests: ['Tecnologia', 'Chopp Heineken', 'Resenha', 'Pituba'],
      unit: 'pituba',
      checkInCount: 14,
    },
    {
      email: 'carolina.mendes@tonopretobar.com.br',
      name: 'Carolina Mendes',
      username: 'carol_mendes',
      role: Role.USER,
      bio: 'Jornalista cultural e fã do Gin Crush nos Drinks do Pretinho. Sempre na calçada da Guillard Muniz!',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
      interests: ['Fotografia', 'Cultura Baiana', 'Gin Crush', 'Música'],
      unit: 'pituba',
      checkInCount: 8,
    },
    {
      email: 'lucas.oliveira@tonopretobar.com.br',
      name: 'Lucas Oliveira',
      username: 'lucas_ssa',
      role: Role.USER,
      bio: 'Engenheiro civil e torcedor do Bahia. Ponto certo no telão do Preto Bar Pituba em dia de jogo.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      interests: ['Futebol', 'Telão', 'Chopp Amstel', 'Amigos'],
      unit: 'pituba',
      checkInCount: 19,
    },
    {
      email: 'marina.castro@tonopretobar.com.br',
      name: 'Marina Castro',
      username: 'marinacastro',
      role: Role.USER,
      bio: 'Designer de produto, viciada no L’amour (brie folhado) e no Pastel de Coração com Catupiry!',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
      interests: ['Design', 'Gastronomia', 'Arte', 'Drinks'],
      unit: 'pituba',
      checkInCount: 11,
    },
    {
      email: 'gabriel.costa@tonopretobar.com.br',
      name: 'Gabriel Costa',
      username: 'gabrielcosta',
      role: Role.USER,
      bio: 'Músico e produtor cultural. Se tem resenha animada na Guillard Muniz, tô por perto.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      interests: ['Música', 'Noite Baiana', 'Chopp', 'Pituba'],
      unit: 'pituba',
      checkInCount: 6,
    },
    {
      email: 'beatriz.silva@tonopretobar.com.br',
      name: 'Beatriz Silva',
      username: 'biassilva',
      role: Role.USER,
      bio: 'Publicitária, amo o Happy Hour de Chopp Amstel a R$ 4,90 e a nova unidade de Patamares!',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
      interests: ['Happy Hour', 'Patamares', 'Gin Mule', 'Risadas'],
      unit: 'patamares',
      checkInCount: 7,
    },
    {
      email: 'thiago.almeida@tonopretobar.com.br',
      name: 'Thiago Almeida',
      username: 'thiago_almeida',
      role: Role.USER,
      bio: 'Advogado e fã do Almoço do Pretinho em Patamares: Feijoada sexta e Moqueca no domingo.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80',
      interests: ['Gastronomia', 'Almoço do Pretinho', 'Patamares', 'Chopp'],
      unit: 'patamares',
      checkInCount: 9,
    },
    {
      email: 'juliana.rocha@tonopretobar.com.br',
      name: 'Juliana Rocha',
      username: 'jurocha_ssa',
      role: Role.USER,
      bio: 'Nutricionista que ama a Tábua Furiosa e a comanda individual da unidade Patamares!',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      interests: ['Bem-Estar', 'Petiscos', 'Patamares', 'Amizade'],
      unit: 'patamares',
      checkInCount: 5,
    },
    {
      email: 'felipe.dias@tonopretobar.com.br',
      name: 'Felipe Dias',
      username: 'felipedias_ba',
      role: Role.USER,
      bio: 'Empreendedor, fã da Nino Moela do Chef Jamil e de chopp trincando no ar-condicionado de Patamares.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=400&q=80',
      interests: ['Negócios', 'Chef Jamil', 'Chopp', 'Patamares'],
      unit: 'patamares',
      checkInCount: 13,
    },
    {
      email: 'camila.peixoto@tonopretobar.com.br',
      name: 'Camila Peixoto',
      username: 'camilapeixoto',
      role: Role.USER,
      bio: 'Professora de dança, energia lá em cima e fã número 1 da playlist do Preto Bar.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?auto=format&fit=crop&w=400&q=80',
      interests: ['Dança', 'Música', 'Alegria', 'Amigos'],
      unit: 'patamares',
      checkInCount: 10,
    },
    {
      email: 'equipe.preto@tonopretobar.com.br',
      name: 'Preto Bar Oficial',
      username: 'pretobar',
      role: Role.RESTAURANT_ADMIN,
      bio: 'Perfil oficial do Preto Bar — Pituba (desde 2010) & Patamares. Chopes, drinques, petiscos e resenha em Salvador.',
      city: 'Salvador, BA',
      avatarUrl: '/LogoPretoBarSemFundo.png',
      interests: ['Chopp Gelado', 'Drinks do Pretinho', 'Boteco', 'Salvador'],
      unit: 'pituba',
      checkInCount: 42,
    },
    {
      email: 'larissa.nunes@tonopretobar.com.br',
      name: 'Larissa Nunes',
      username: 'larissa_nunes',
      role: Role.USER,
      bio: 'Médica, adoro sentar na calçada do Preto na Pituba depois de um plantão corrido.',
      city: 'Salvador, BA',
      avatarUrl: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?auto=format&fit=crop&w=400&q=80',
      interests: ['Medicina', 'Drinks', 'Conversas'],
      unit: 'pituba',
      checkInCount: 6,
    },
  ];

  const createdUsers: any[] = [];
  for (const u of usersData) {
    const user = await prisma.user.create({
      data: {
        email: u.email,
        passwordHash,
        role: u.role,
        status: UserStatus.ACTIVE,
        profile: {
          create: {
            name: u.name,
            username: u.username,
            bio: u.bio,
            avatarUrl: u.avatarUrl,
            city: u.city,
            interests: u.interests,
            checkInCount: u.checkInCount,
            showInFlirtRadar: true,
            allowFlirtFrom: 'EVERYONE',
            invisibleMode: false,
          },
        },
      },
      include: { profile: true },
    });
    createdUsers.push({ ...user, unit: u.unit });

    if (u.role === Role.RESTAURANT_ADMIN) {
      for (const rest of [pituba, patamares]) {
        await prisma.restaurantMember.create({
          data: {
            restaurantId: rest.id,
            userId: user.id,
            role: u.username === 'pretobar' ? RestaurantRole.OWNER : RestaurantRole.MANAGER,
          },
        });
      }
    }

    const now = new Date();
    const startedAt = new Date(now.getTime() - Math.floor(Math.random() * 80 + 10) * 60000);
    const expiresAt = new Date(startedAt.getTime() + 4 * 3600000);
    await prisma.checkIn.create({
      data: {
        userId: user.id,
        restaurantId: u.unit === 'patamares' ? patamares.id : pituba.id,
        status: CheckInStatus.ACTIVE,
        startedAt,
        expiresAt,
        approxDistanceMeters: Math.floor(Math.random() * 35 + 8),
        accuracyMeters: 14,
        verifiedByGeofence: true,
      },
    });
  }

  const ramon = createdUsers.find((u) => u.profile.username === 'ramonvalente');
  const carol = createdUsers.find((u) => u.profile.username === 'carol_mendes');
  const lucas = createdUsers.find((u) => u.profile.username === 'lucas_ssa');
  const marina = createdUsers.find((u) => u.profile.username === 'marinacastro');
  const bia = createdUsers.find((u) => u.profile.username === 'biassilva');
  const thiago = createdUsers.find((u) => u.profile.username === 'thiago_almeida');
  const oficial = createdUsers.find((u) => u.profile.username === 'pretobar');

  // Follows
  await prisma.follow.createMany({
    data: [
      { followerId: ramon.id, followingId: carol.id },
      { followerId: carol.id, followingId: ramon.id },
      { followerId: ramon.id, followingId: lucas.id },
      { followerId: marina.id, followingId: ramon.id },
      { followerId: bia.id, followingId: thiago.id },
    ],
  });

  // Posts PITUBA
  const p1 = await prisma.post.create({
    data: {
      type: PostType.FEED,
      isOfficial: true,
      isPinned: true,
      restaurantId: pituba.id,
      authorId: oficial.id,
      content: '🍻 Happy Hour na calçada da Guillard Muniz! Chopp Amstel 300ml a R$ 4,90, Pastel de Coração com Catupiry saindo quente e telão ligado. Quem tá no Preto hoje?',
      likesCount: 31,
      commentsCount: 2,
      media: { create: [{ url: '/happy_hour_banner_clean.png', type: 'IMAGE', sortOrder: 0 }] },
    },
  });

  await prisma.post.create({
    data: {
      type: PostType.FEED,
      restaurantId: pituba.id,
      authorId: carol.id,
      content: 'Gin Crush com espuma de gengibre + L’amour (brie folhado com geleia de pimenta). A sexta na Pituba nunca decepciona! ✨🍸',
      likesCount: 24,
      commentsCount: 1,
      media: { create: [{ url: '/hero-preto-bar.png', type: 'IMAGE', sortOrder: 0 }] },
    },
  });

  // Posts PATAMARES
  await prisma.post.create({
    data: {
      type: PostType.FEED,
      isOfficial: true,
      isPinned: true,
      restaurantId: patamares.id,
      authorId: oficial.id,
      content: '🔥 Almoço do Pretinho em Patamares! Sexta, sábado e domingo a partir das 12h com Feijoada, Moqueca, Da Roça e criações do Chef Jamil Máximo em ambiente 100% climatizado e comanda individual.',
      likesCount: 28,
      commentsCount: 1,
      media: { create: [{ url: '/hero-preto-bar.png', type: 'IMAGE', sortOrder: 0 }] },
    },
  });

  await prisma.post.create({
    data: {
      type: PostType.FEED,
      restaurantId: patamares.id,
      authorId: bia.id,
      content: 'Tábua Furiosa + Chopp Heineken trincando na Rua Bicuíba! A unidade de Patamares ficou surreal de linda 🍻🔥',
      likesCount: 19,
      commentsCount: 0,
      media: { create: [{ url: '/happy_hour_banner_clean.png', type: 'IMAGE', sortOrder: 0 }] },
    },
  });

  await prisma.comment.createMany({
    data: [
      { postId: p1.id, authorId: carol.id, content: 'Já garanti minha mesa na calçada! Guarda um chopp!' },
      { postId: p1.id, authorId: lucas.id, content: 'Telão ligado e Croquete de Fumeiro na mesa!' },
    ],
  });

  // Paquera Pituba & Patamares
  await prisma.post.createMany({
    data: [
      {
        type: PostType.FLIRT,
        flirtContext: 'Calçada • Mesa 14 (Pituba)',
        restaurantId: pituba.id,
        authorId: ramon.id,
        content: 'Vi alguém de sorriso fácil nas mesas externas da Guillard... Se estiver a fim de resenha boa, o próximo Gin Crush tá pago! 👀🍸',
        likesCount: 12,
      },
      {
        type: PostType.FLIRT,
        flirtContext: 'Perto do Telão (Pituba)',
        restaurantId: pituba.id,
        authorId: marina.id,
        content: 'Alguém no balcão tomando Chopp Heineken querendo dividir uma porção de Pastel de Coração com Catupiry?',
        likesCount: 16,
      },
      {
        type: PostType.FLIRT,
        flirtContext: 'Salão Climatizado (Patamares)',
        restaurantId: patamares.id,
        authorId: bia.id,
        content: 'Troquei olhares com a mesa ao lado pedindo Tábua Furiosa aqui em Patamares... Manda um oi! ✨🍻',
        likesCount: 11,
      },
    ],
  });

  // Eventos Pituba & Patamares
  const evPituba1 = await prisma.event.create({
    data: {
      title: 'Terça do Chopp a R$ 4,90 · Happy Hour do Preto',
      category: 'HAPPY HOUR',
      description: 'Chopp Amstel 300ml por R$ 4,90 a partir das 18h na calçada da Pituba, petiscos clássicos e a melhor resenha da semana.',
      date: new Date(Date.now() + 86400000 * 1),
      startTime: '18:00',
      coverImageUrl: '/happy_hour_banner_clean.png',
      restaurantId: pituba.id,
    },
  });
  await prisma.event.create({
    data: {
      title: 'Noite de Telão · Brasileirão ao Vivo na Pituba',
      category: 'TELÃO & JOGOS',
      description: 'Transmissão do jogão no telão do Preto Bar com chopp trincando, Croquetes de Fumeiro e mesa cheia na Rua Guillard Muniz.',
      date: new Date(Date.now() + 86400000 * 3),
      startTime: '19:30',
      coverImageUrl: '/hero-preto-bar.png',
      restaurantId: pituba.id,
    },
  });
  await prisma.event.create({
    data: {
      title: 'Almoço do Pretinho · Feijoada & Moqueca (Chef Jamil)',
      category: 'ALMOÇO',
      description: 'De sexta a domingo a partir das 12h na unidade Patamares: ambiente climatizado, comanda individual e pratos baianos clássicos.',
      date: new Date(Date.now() + 86400000 * 2),
      startTime: '12:00',
      coverImageUrl: '/hero-preto-bar.png',
      restaurantId: patamares.id,
    },
  });

  await prisma.eventParticipant.createMany({
    data: [
      { eventId: evPituba1.id, userId: ramon.id, status: EventRsvpStatus.GOING },
      { eventId: evPituba1.id, userId: carol.id, status: EventRsvpStatus.GOING },
      { eventId: evPituba1.id, userId: lucas.id, status: EventRsvpStatus.GOING },
    ],
  });

  // Promoções Pituba & Patamares
  const promoPituba = await prisma.promotion.create({
    data: {
      title: 'Chopp Amstel R$ 4,90 no Happy Hour',
      discountText: 'Chopp 300ml a R$ 4,90 para quem está no bar',
      description: 'Faça check-in verificado no Preto Bar Pituba e resgate seu cupom exclusivo de Happy Hour.',
      validUntil: new Date(Date.now() + 86400000 * 30),
      terms: 'Válido para consumo presencial na unidade Pituba. 1 resgate por dia.',
      totalCoupons: 100,
      redeemedCount: 14,
      badge: 'HAPPY HOUR',
      restaurantId: pituba.id,
    },
  });
  await prisma.promotion.create({
    data: {
      title: 'Combo Pastel de Coração + Chopp Heineken',
      discountText: 'Desconto especial no clássico do Preto',
      description: 'Apresente o cupom ao garçom na Pituba ao pedir a porção de Pastel de Coração com Catupiry.',
      validUntil: new Date(Date.now() + 86400000 * 20),
      terms: 'Válido para consumo no local.',
      totalCoupons: 60,
      redeemedCount: 9,
      badge: 'CLÁSSICO DO PRETO',
      restaurantId: pituba.id,
    },
  });
  await prisma.promotion.create({
    data: {
      title: '1º Chopp Grátis no Almoço do Pretinho',
      discountText: 'Na pedida de qualquer prato de almoço em Patamares',
      description: 'Exclusivo para check-in ativo na unidade Patamares de sexta a domingo das 12h às 16h.',
      validUntil: new Date(Date.now() + 86400000 * 30),
      terms: 'Válido na unidade Patamares (Rua Bicuíba, 55) na comanda individual.',
      totalCoupons: 80,
      redeemedCount: 6,
      badge: 'PATAMARES',
      restaurantId: patamares.id,
    },
  });

  await prisma.coupon.create({
    data: {
      code: 'PRETOBAR-CHOPP-490',
      promotionId: promoPituba.id,
      userId: ramon.id,
      status: CouponStatus.CLAIMED,
    },
  });

  // Encontros (Meetups)
  await prisma.meetup.createMany({
    data: [
      {
        title: '🍻 Resenha na Calçada da Guillard',
        description: 'Mesa aberta nas externas do Preto Bar Pituba a partir das 19h30. Chopp gelado e Pastel de Coração!',
        scheduledFor: new Date(Date.now() + 3600000 * 3),
        status: MeetupStatus.SCHEDULED,
        creatorId: ramon.id,
        restaurantId: pituba.id,
      },
      {
        title: '🍲 Almoço da Turma em Patamares',
        description: 'Feijoada + Gin Crush no ar-condicionado da Rua Bicuíba. Comanda individual pra ninguém passar aperto!',
        scheduledFor: new Date(Date.now() + 86400000 * 2),
        status: MeetupStatus.SCHEDULED,
        creatorId: bia.id,
        restaurantId: patamares.id,
      },
    ],
  });

  // Banners / Destaques
  await prisma.advertisement.createMany({
    data: [
      {
        title: 'Aniversário na Sala Climatizada (35 pessoas)',
        description: 'Espaço privativo de 30 m² na Pituba com TV e atendimento personalizado. Reserve pelo WhatsApp (71) 99706-5636.',
        imageUrl: '/hero-preto-bar.png',
        targetUrl: 'https://wa.me/5571997065636?text=Ol%C3%A1!%20Quero%20reservar%20a%20sala%20climatizada%20para%20anivers%C3%A1rio%20no%20Preto%20Bar%20Pituba.',
        buttonText: 'Reservar no WhatsApp',
        sponsorName: 'Preto Bar Eventos',
        type: 'BANNER',
        restaurantId: pituba.id,
      },
      {
        title: 'Conheça também a Unidade Patamares',
        description: 'Rua Bicuíba, 55 · 100% climatizada, comanda individual e Almoço do Pretinho de sexta a domingo com Chef Jamil Máximo.',
        imageUrl: '/happy_hour_banner_clean.png',
        targetUrl: '/restaurante/pretobar-patamares',
        buttonText: 'Ver Patamares',
        sponsorName: 'Grupo Preto',
        type: 'BANNER',
        restaurantId: pituba.id,
      },
      {
        title: 'Almoço do Pretinho · Sex a Dom a partir das 12h',
        description: 'Feijoada, Moquecas, Filé à Brazuca e Da Roça assinados pelo Chef Jamil Máximo na Rua Bicuíba.',
        imageUrl: '/hero-preto-bar.png',
        targetUrl: '/restaurante/pretobar-patamares',
        buttonText: 'Ver cardápio',
        sponsorName: 'Preto Patamares',
        type: 'BANNER',
        restaurantId: patamares.id,
      },
    ],
  });

  console.log('🎉 Seed Multi-Unidade concluído com sucesso!');
  console.log(`Unidades: ${pituba.slug} (Pituba) | ${patamares.slug} (Patamares)`);
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
