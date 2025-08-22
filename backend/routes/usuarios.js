// backend/routes/usuarios.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

const router = express.Router();

/* Middleware de autenticación*/
function auth(req, res, next) {
  const token = req.header('Authorization') || '';
  if (!token) return res.status(401).json({ mensaje: 'Token requerido' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = { id: decoded.id };
    next();
  } catch {
    return res.status(401).json({ mensaje: 'Token inválido' });
  }
}

/* Health / Ping*/
// GET /api/usuarios/ping
router.get('/ping', (req, res) => {
  return res.json({ ok: true, time: new Date().toISOString() });
});

/* Listado de usuarios*/
// GET /api/usuarios  → lista todos SIN contraseña
router.get('/', async (req, res) => {
  try {
    const usuarios = await Usuario.find().select('-contraseña');
    return res.json(usuarios);
  } catch (e) {
    console.error('[LISTAR] Error:', e);
    return res.status(500).json({ mensaje: 'Error al listar usuarios' });
  }
});

/* Registro*/
// POST /api/usuarios/registro
router.post('/registro', async (req, res) => {
  try {
    const { nombre, correo } = req.body;
    const passwordPlano = req.body.contrasena || req.body.contraseña; // acepta ambos

    if (!nombre || !correo || !passwordPlano) {
      return res.status(400).json({ mensaje: 'nombre, correo y contraseña son obligatorios' });
    }

    // normaliza correo
    const correoNorm = String(correo).toLowerCase().trim();

    const existe = await Usuario.findOne({ correo: correoNorm });
    if (existe) return res.status(400).json({ mensaje: 'Correo ya registrado' });

    const hash = await bcrypt.hash(passwordPlano, 10);
    await new Usuario({ nombre, correo: correoNorm, contraseña: hash }).save();

    return res.status(201).json({ mensaje: 'Usuario creado correctamente' });
  } catch (e) {
    console.error('[REGISTRO] Error:', e);
    return res.status(500).json({ mensaje: 'Error en el registro' });
  }
});

/*Login*/
// POST /api/usuarios/login
router.post('/login', async (req, res) => {
  try {
    const correo = String(req.body?.correo || '').toLowerCase().trim();
    const passwordPlano = req.body.contrasena || req.body.contraseña;

    if (!correo || !passwordPlano) {
      return res.status(400).json({ mensaje: 'correo y contraseña son obligatorios' });
    }

    const usuario = await Usuario.findOne({ correo });
    if (!usuario) return res.status(400).json({ mensaje: 'Usuario no encontrado' });

    const ok = await bcrypt.compare(passwordPlano, usuario.contraseña);
    if (!ok) return res.status(401).json({ mensaje: 'Contraseña incorrecta' });

    const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    return res.json({ token });
  } catch (e) {
    console.error('[LOGIN] Error:', e);
    return res.status(500).json({ mensaje: 'Error en el login' });
  }
});

/*Perfil (protegido)*/
// GET /api/usuarios/perfil
router.get('/perfil', auth, async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.usuario.id).select('-contraseña');
    return res.json(usuario);
  } catch (e) {
    console.error('[PERFIL] Error:', e);
    return res.status(500).json({ mensaje: 'Error al obtener perfil' });
  }
});

// GET /api/usuarios  → lista todos (sin contraseña)
router.get('/', async (req, res) => {
  const usuarios = await Usuario.find().select('-contraseña');
  res.json(usuarios);
});

module.exports = router;
