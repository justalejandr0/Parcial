const express = require("express");
const app = express();
const PORT = 3002;

const config = require('./canciones.json')
//console.log(config)

app.get("/canciones",(req,res)=>{config});


//Importante> escuchar en 0.0.0.0 para que funcione dentro del contenedor
app.listen(PORT,"0.0.0.0",()=>{console.log('Servicio de Usuarios corriendo en puerto ${PORT}');});