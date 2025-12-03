import { ApiProperty } from '@nestjs/swagger';

export class PersonaResponseDto {
    @ApiProperty({ example: 1, description: 'Identificador único de la persona' })
    id: number;

    @ApiProperty({ example: 'Juan', description: 'Nombre de la persona' })
    nombre: string;

    @ApiProperty({ example: 'Perez', description: 'Apellido de la persona' })
    apellido: string;
}
