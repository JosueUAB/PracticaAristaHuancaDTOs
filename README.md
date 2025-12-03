### NODE API REST DIPLOMADO MODULO 2
![NestJS](https://nestjs.com/img/logo-small.svg "NestJS")

- Desarrollar una API para la gestión de Personas y Estudiantes.
- Para base de datos se utiliza PostgreSQL (o la configurada) y TypeORM.
- El proyecto cuenta con su respectivo CRUD para ambas entidades.
- A continuación se encontrará una secuencia de los request o los endpoint para que puedan usar la API.
- **El puerto que se está utilizando es el 3000**

#### Datos del Estudiante
###### Nombre: Arista Huanca Josue Israel
###### Curso: 2º Sistemas Complementario

---

# PERSONA

## 1. Crear una persona en base de datos
```http
POST http://localhost:3000/api/v1/persona
** Envío del JSON **
{
    "paterno": "Perez",
    "materno": "Gomez",
    "nombres": "Juan",
    "fechanacimiento": "1990-01-01",
    "direccion": "Av. Siempre Viva 123",
    "telefono": 70012345
}

** Respuesta **
{
    "id": 1,
    "nombre": "Juan",
    "apellido": "Perez"
}
```
- **400 Bad Request**: Datos inválidos o faltantes (mensajes en español).
- **201 Created**: Persona creada exitosamente.

## 2. Obtener la lista de todas las personas
```http
GET http://localhost:3000/api/v1/persona
** Respuesta del JSON **
[
    {
        "id": 1,
        "nombre": "Juan",
        "apellido": "Perez"
    },
    {
        "id": 2,
        "nombre": "Maria",
        "apellido": "Lopez"
    }
]
```
- **200 OK**: Petición exitosa.

## 3. Buscar una persona y obtener detalles por ID
```http
GET http://localhost:3000/api/v1/persona/1
** Respuesta del JSON **
{
    "id": 1,
    "nombre": "Juan",
    "apellido": "Perez"
}
```
- **404 Not Found**: Persona no encontrada.
- **200 OK**: Persona encontrada.

## 4. Actualizar los datos de una persona por ID
```http
PATCH http://localhost:3000/api/v1/persona/1
** JSON Enviado **
{
    "nombres": "Juan Carlos",
    "telefono": 77777777
}

** Respuesta JSON **
{
    "id": 1,
    "nombre": "Juan Carlos",
    "apellido": "Perez"
}
```
- **404 Not Found**: Persona no encontrada.
- **200 OK**: Persona actualizada correctamente.

## 5. Eliminar una persona por ID
```http
DELETE http://localhost:3000/api/v1/persona/1
** Respuesta **
(Sin contenido o 200 OK)
```
- **404 Not Found**: Persona no encontrada.
- **200 OK**: Persona eliminada.

---

# ESTUDIANTE

## 6. Crear un estudiante en base de datos
```http
POST http://localhost:3000/api/v1/estudiante
** Envío del JSON **
{
    "planestudio": "Ingeniería de Sistemas",
    "personaId": 1
}

** Respuesta **
{
    "id": 1,
    "planestudio": "Ingeniería de Sistemas",
    "personaId": 1
}
```
- **400 Bad Request**: Datos inválidos o Persona no encontrada.
- **201 Created**: Estudiante creado.

## 7. Obtener la lista de todos los estudiantes
```http
GET http://localhost:3000/api/v1/estudiante
** Respuesta del JSON **
[
    {
        "id": 1,
        "planestudio": "Ingeniería de Sistemas",
        "personaId": 1
    }
]
```
- **200 OK**: Petición exitosa.

## 8. Buscar un estudiante y obtener detalles por ID
```http
GET http://localhost:3000/api/v1/estudiante/1
** Respuesta del JSON **
{
    "id": 1,
    "planestudio": "Ingeniería de Sistemas",
    "personaId": 1
}
```
- **404 Not Found**: Estudiante no encontrado.
- **200 OK**: Estudiante encontrado.

## 9. Actualizar los datos de un estudiante por ID
```http
PATCH http://localhost:3000/api/v1/estudiante/1
** JSON Enviado **
{
    "planestudio": "Ingeniería Industrial"
}

** Respuesta JSON **
{
    "id": 1,
    "planestudio": "Ingeniería Industrial",
    "personaId": 1
}
```
- **404 Not Found**: Estudiante no encontrado.
- **200 OK**: Estudiante actualizado correctamente.

## 10. Eliminar un estudiante por ID
```http
DELETE http://localhost:3000/api/v1/estudiante/1
** Respuesta **
(Sin contenido o 200 OK)
```
- **404 Not Found**: Estudiante no encontrado.
- **200 OK**: Estudiante eliminado.
