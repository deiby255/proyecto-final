const { Schema, model } = require('mongoose');

const UsuarioSchema = new Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true, lowercase: true, trim: true },
  contraseña: { type: String, required: true }
}, { timestamps: true });

module.exports = model('Usuario', UsuarioSchema);
