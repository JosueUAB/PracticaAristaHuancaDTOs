import { ApiProperty } from "@nestjs/swagger";
import { IsInt, IsNotEmpty, IsString } from "class-validator";

export class CreateEstudianteDto {

    @ApiProperty({
        example:'SIS',
        description: 'Plan de Estudio de Ingenieria de sistemas'
    })
    @IsString({ message: 'El plan de estudio debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'El plan de estudio no puede estar vacío' })
    planestudio: string;

    @ApiProperty({
        example: 1,
        description: 'ID de la persona asociada al estudiante'
    })
    @IsInt({ message: 'El ID de la persona debe ser un número entero' })
    @IsNotEmpty({ message: 'El ID de la persona es obligatorio' })
    personaId: number;
}
