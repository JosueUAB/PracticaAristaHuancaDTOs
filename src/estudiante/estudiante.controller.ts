import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EstudianteService } from './estudiante.service';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';
import { EstudianteResponseDto } from './dto/estudiante-response.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Estudiante')
@Controller('api/v1/estudiante')
export class EstudianteController {
  constructor(private readonly estudianteService: EstudianteService) {}

  @Post()
  @ApiOperation({ summary: 'Crea un nuevo Estudiante'})
  @ApiResponse({status: 201, description:'Estudiante creado', type: EstudianteResponseDto})
  @ApiResponse({status: 400, description:'Datos inválidos'})
  async create(@Body() createEstudianteDto: CreateEstudianteDto): Promise<EstudianteResponseDto> {
    const estudiante = await this.estudianteService.create(createEstudianteDto);
    return {
        id: estudiante.id,
        planestudio: estudiante.planestudio,
        personaId: estudiante.persona.id 
    };
  }

  @ApiOperation({ summary: 'Listar Estudiantes'})
  @ApiResponse({status: 200, description:'Lista de estudiantes', type: [EstudianteResponseDto]})
  @Get()
  async findAll(): Promise<EstudianteResponseDto[]> {
    const estudiantes = await this.estudianteService.findAll();
    return estudiantes.map(estudiante => ({
        id: estudiante.id,
        planestudio: estudiante.planestudio,
        personaId: estudiante.persona?.id 
    }));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un estudiante por ID'})
  @ApiResponse({status: 200, description:'Estudiante encontrado', type: EstudianteResponseDto})
  @ApiResponse({status: 404, description:'Estudiante no encontrado'})
  async findOne(@Param('id') id: string): Promise<EstudianteResponseDto> {
    const estudiante = await this.estudianteService.findOne(+id);
    return {
        id: estudiante.id,
        planestudio: estudiante.planestudio,
        personaId: estudiante.persona?.id 
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un estudiante'})
  @ApiResponse({status: 200, description:'Estudiante actualizado', type: EstudianteResponseDto})
  @ApiResponse({status: 404, description:'Estudiante no encontrado'})
  async update(@Param('id') id: string, @Body() updateEstudianteDto: UpdateEstudianteDto): Promise<EstudianteResponseDto> {
    const estudiante = await this.estudianteService.update(+id, updateEstudianteDto);
    return {
        id: estudiante.id,
        planestudio: estudiante.planestudio,
        personaId: estudiante.persona?.id 
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un estudiante'})
  @ApiResponse({status: 200, description:'Estudiante eliminado'})
  @ApiResponse({status: 404, description:'Estudiante no encontrado'})
  async remove(@Param('id') id: string): Promise<void> {
    return await this.estudianteService.remove(+id);
  }
}
