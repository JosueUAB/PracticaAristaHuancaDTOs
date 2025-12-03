import { ApiProperty } from '@nestjs/swagger';

export class EstudianteResponseDto {
    @ApiProperty({ example: 1, description: 'Identificador único del estudiante' })
    id: number;

    @ApiProperty({ example: 'SIS', description: 'Plan de Estudio' })
    planestudio: string;

    @ApiProperty({ example: 1, description: 'ID de la persona asociada' })
    personaId: number;
}
