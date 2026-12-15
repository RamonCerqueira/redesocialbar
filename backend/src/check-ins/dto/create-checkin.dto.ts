import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';

export class CreateCheckInDto {
  // Opcional: quando ausente (ou se o usuário estiver em outra unidade), a unidade é definida pela localização.
  @IsString()
  @IsOptional()
  @IsNotEmpty({ message: 'Identificador do restaurante é obrigatório' })
  restaurantSlug?: string;

  @IsNumber()
  @Min(-90)
  @Max(90)
  @IsOptional()
  approxLatitude?: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  @IsOptional()
  approxLongitude?: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  accuracyMeters?: number;

  // Instante (ms desde 1970) em que o GPS do aparelho fez a leitura.
  @IsNumber()
  @IsOptional()
  readingTimestamp?: number;
}

export class GeofenceSettingsDto {
  @IsBoolean()
  @IsOptional()
  geofenceEnabled?: boolean;

  @IsNumber()
  @Min(30)
  @Max(500)
  @IsOptional()
  geofenceRadiusMeters?: number;
}

export class CalibrateLocationDto {
  @IsNumber()
  @Min(-90)
  @Max(90)
  latitude!: number;

  @IsNumber()
  @Min(-180)
  @Max(180)
  longitude!: number;

  @IsNumber()
  @Min(0)
  @IsOptional()
  accuracyMeters?: number;
}
