import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PersonaService } from './persona.service';
import { CreatePersonaDto } from './dto/create-persona.dto';
import { UpdatePersonaDto } from './dto/update-persona.dto';

import { PersonaResponseDto } from './dto/persona-response.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Persona')
@Controller('api/v1/persona')
export class PersonaController {
  constructor(private readonly personaService: PersonaService) {}

  @Post()
  @ApiOperation({ summary: 'Crea una nueva Persona'})
  @ApiResponse({status: 201, description:'Persona creada', type: PersonaResponseDto})
  @ApiResponse({status: 400, description:'Datos inválidos'})
  async create(@Body() createPersonaDto: CreatePersonaDto): Promise<PersonaResponseDto> {
    const persona = await this.personaService.create(createPersonaDto);
    return {
        id: persona.id,
        nombre: persona.nombres,
        apellido: persona.paterno
    };
  }

  @Get()
  @ApiOperation({ summary: 'Listar Personas'})
  @ApiResponse({status: 200, description:'Lista de personas', type: [PersonaResponseDto]})
  async findAll(): Promise<PersonaResponseDto[]> {
    const personas = await this.personaService.findAll();
    return personas.map(persona => ({
        id: persona.id,
        nombre: persona.nombres,
        apellido: persona.paterno
    }));
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una persona por ID'})
  @ApiResponse({status: 200, description:'Persona encontrada', type: PersonaResponseDto})
  @ApiResponse({status: 404, description:'Persona no encontrada'})
  async findOne(@Param('id') id: string): Promise<PersonaResponseDto> {
    const persona = await this.personaService.findOne(+id);
    return {
        id: persona.id,
        nombre: persona.nombres,
        apellido: persona.paterno
    };
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una persona'})
  @ApiResponse({status: 200, description:'Persona actualizada', type: PersonaResponseDto})
  @ApiResponse({status: 404, description:'Persona no encontrada'})
  async update(@Param('id') id: string, @Body() updatePersonaDto: UpdatePersonaDto): Promise<PersonaResponseDto> {
    const persona = await this.personaService.update(+id, updatePersonaDto);
    return {
        id: persona.id,
        nombre: persona.nombres,
        apellido: persona.paterno
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una persona'})
  @ApiResponse({status: 200, description:'Persona eliminada'})
  @ApiResponse({status: 404, description:'Persona no encontrada'})
  async remove(@Param('id') id: string): Promise<void> {
    return await this.personaService.remove(+id);
  }
}
