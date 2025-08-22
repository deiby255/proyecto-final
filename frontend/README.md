# Frontend - Proyecto Final Full Stack

Frontend – Angular (Routing + Forms + Auth + Consumo de API)

Aplicación Angular que implementa rutas, formularios reactivos con validaciones, gestión básica de autenticación (token en localStorage) y consumo de API para items.

Rutas

/ → Home (lista pública de items)
/login → Login (formulario reactivo)
/register → Registro (formulario reactivo)
/dashboard → Privada con AuthGuard (crear y listar items del usuario autenticado)

Formularios y validaciones

Login / Registro: validaciones de requerido, email válido y longitud mínima de contraseña.
Dashboard (Crear Item): validación de título requerido y longitud mínima.
Mensajes de error/éxito visibles al usuario.