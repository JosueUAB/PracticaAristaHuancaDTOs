import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreatePersonaDto {

    @ApiProperty({ example: 'Perez', description: 'Apellido paterno de la persona' })
    @IsString({message:'El apellido paterno debe ser una cadena de texto'})
    @IsNotEmpty({message:'El apellido paterno no puede estar vacío'})
    paterno: string;

    @ApiProperty({ example: 'Gomez', description: 'Apellido materno de la persona', required: false })
    @IsString({message:'El apellido materno debe ser una cadena de texto'})
    @IsOptional()
    materno: string;

    @ApiProperty({ example: 'Juan', description: 'Nombres de la persona' })
    @IsString({message:'El nombre debe ser una cadena de texto'})
    @IsNotEmpty({message:'El nombre no puede estar vacío'})
    nombres: string;

    @ApiProperty({ example: '1990-01-01', description: 'Fecha de nacimiento (YYYY-MM-DD)' })
    @IsString({message:'La fecha de nacimiento debe ser una cadena de texto'})
    @IsNotEmpty({message:'La fecha de nacimiento no puede estar vacía'})
    fechanacimiento: string;

    @ApiProperty({ example: 'Av. Siempre Viva 123', description: 'Dirección de domicilio', required: false })
    @IsString({message:'La dirección debe ser una cadena de texto'})
    @IsOptional()
    direccion: string;

    @ApiProperty({ example: 70012345, description: 'Número de teléfono', required: false })
    @IsInt({message:'El teléfono debe ser un número entero'})
    @IsOptional()
    telefono: number;
}
