const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.use((req,res,next)=>{ console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`); next(); });

mongoose.connect(process.env.MONGO_URI)
  .then(()=>console.log("MongoDB conectado"))
  .catch(err=>console.error("Error en MongoDB", err));

app.use("/api/usuarios", require("./routes/usuarios"));

module.exports = app;
