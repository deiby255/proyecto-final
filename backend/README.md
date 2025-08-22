# Backend - Proyecto Final Full Stack

Backend – API Express (Node.js + JWT + MongoDB)

API REST sencilla para autenticación de usuarios y gestión de Items.
Usa Express, JWT para auth y Mongoose. Por defecto corre con MongoDB en memoria para que puedas probar sin instalar nada.

Modelos

User
name: string (requerido)
email: string (único, requerido)
password: string (hash)
role: 'admin' | 'usuario' (por defecto usuario)

Item
title: string (requerido)
description: string (opcional)
owner: ObjectId<User> (requerido)