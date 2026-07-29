import express from "express"; //ES
//import {configDotenv} from "dotenv"
//configDotenv()
//const express = require("express")//CJS
import "dotenv/config"

const app = express()
const puerto = process.env.PORT || 3030;

app.get("/",(req,res)=>{
    res.send("Hola  3407180 del SENA")
})

app.listen(puerto,()=>{
    console.log(`Servidor funcionando en el puerto ${puerto}!!`);
})


//ENPOINTS//

app.get("/saludo/:ficha", (req, res) => {
    const ficha = req.params.ficha;

    res.send(`<h3>Hola Gente de YouTube</h3>
              <p>La ficha es: ${ficha}</p>`);
});


app.listen(puerto,()=>{
    console.log(`Servidor htpp://localhost:${puerto}
        htpp://localhost:3030${puerto}`);
})

app.get("/clientes/:id",(req,res)=>{
    const id = req.params.id
    res.send(`<h3> Soy cliente </h3>${id}`)
})

//Nuevos endpoints de taller sin internet 

app.get("/Producto/:Categoria", (req, res) => {
    const Categoria = req.params.Categoria;

    res.send(`<h3>Hola cliente</h3>
              <p>La Categoria de tu producto es: ${Categoria}</p>`);
});

app.get("/Producto/:Categoria/:id", (req, res) => {
    const id = req.params.id;
     const Categoria = req.params.Categoria;

    res.send(`<h3>Hola cliente</h3>
              <p>La Categoria de tu producto es:${Categoria} ID:${id}</p>`);
});

app.get("/libros/:ISBN", (req, res) => {
    const ISBN = req.params.ISBN;

    res.send(`<h3>Hola cliente</h3>
              <p>Tu ISBN es:${ISBN}</p>`);
});


// LISTAS EN EXPRESS Y NAVEGACION DE RUTAS  

app.get("/productos/:categoria", (req, res) => {

    const categoria = req.params.categoria;
    const fechaV = req.query.fechaV;
    const marca = req.query.marca;

    res.send(`
        <h2>Información del Producto</h2>
        <p><strong>Categoría:</strong> ${categoria}</p>
        <p><strong>Fecha de Vencimiento:</strong> ${fechaV}</p>
        <p><strong>Marca:</strong> ${marca}</p>
    `);

});

// ejemplo: http://localhost:3030/productos/lacteos?fechaV=28/07/2026&marca=ABCD123

app.get("/libro/:ISBN", (req, res) => {

    const ISBN = req.params.ISBN;
    const titulo = req.query.titulo;
    const autor = req.query.autor;

    res.send(`
        <h2>Información del Libro</h2>
        <p><strong>ISBN:</strong> ${ISBN}</p>
        <p><strong>Título:</strong> ${titulo}</p>
        <p><strong>Autor:</strong> ${autor}</p>
    `);

});

// ejemplo:http://localhost:3030/libro/9781234567890?titulo=El%20Principito&autor=Antoine%20de%20Saint-Exupery



app.listen(puerto,()=>{
    console.log(`Servidor htpp://localhost:${puerto}
        htpp://localhost:3030${puerto}`);
})


