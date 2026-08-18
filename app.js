const express = require("express");
const sistemaArchivos = require("fs");
const ruta = require("path");

const app = express();
const puerto = process.env.PORT || 3000;

app.use(express.json());

//ruta de mi archivo json
const rutaArchivoJson = ruta.join(__dirname, "aprendises.json");

app.get("/", (req, res) => {
    res.send("Api Aprendices");
});

//LISTA APRENDICES

app.get("/api/aprendices", (req, res) => {
    sistemaArchivos.readFile(rutaArchivoJson, "utf-8", (error, datos) => {
        if (error) {
            return res.status(500).json({ error: "Error conexion bd." });
        }

        const listaAprendices = JSON.parse(datos);
        res.json(listaAprendices);
    });
});

//endpoint para adicionar
app.post("/api/aprendices", (req, res) => {
    // capturar los datos
    const datosAprendiz = req.body;

    sistemaArchivos.readFile(rutaArchivoJson, "utf-8", (error, datos) => {
        if (error) {
            return res.status(500).json({ Error: "Error conexion bd." });
        }

        const listaAprendices = JSON.parse(datos);
        //agregar a la lista javascript
        listaAprendices.push(datosAprendiz);

        //escritura de archivo
        sistemaArchivos.writeFile(rutaArchivoJson, JSON.stringify(listaAprendices, null, 2), (error) => {
            if (error) {
                return res.json({ Error: "No se puede registrar." });
            }
            res.status(201).json(datosAprendiz);
        });
    });
});


// Endpoint para editar/actualizar un aprendiz
app.put("/api/aprendices/:id", (req, res) => {
    const idAprendiz = req.params.id; 
    const datosActualizados = req.body;

    sistemaArchivos.readFile(rutaArchivoJson, "utf-8", (error, datos) => {
        if (error) {
            return res.status(500).json({ error: "Error de conexión bd." });
        }

        let listaAprendices = JSON.parse(datos);

        // --- AGREGA ESTAS DOS LÍNEAS DE PRUEBA ---
        console.log("ID que estás buscando:", idAprendiz);
        console.log("Contenido actual del JSON:", listaAprendices);
        // ----------------------------------------

        const indice = listaAprendices.findIndex(aprendiz => aprendiz.id == idAprendiz);

        if (indice === -1) {
            return res.status(404).json({ error: "Aprendiz no encontrado." });
        }

        listaAprendices[indice] = { ...listaAprendices[indice], ...datosActualizados };

        sistemaArchivos.writeFile(rutaArchivoJson, JSON.stringify(listaAprendices, null, 2), (error) => {
            if (error) {
                return res.status(500).json({ error: "No se pudo actualizar el registro." });
            }
            // Devolver el aprendiz ya actualizado como confirmación
            res.status(200).json(listaAprendices[indice]);
        });
    });
});

app.put("/api/aprendices/:id", (req, res) => {
    const idAprendiz = parseInt(req.params.id, 10);
    const datosAprendiz = req.body;

    sistemaArchivos.readFile(rutaArchivoJson, "utf-8", (error, datos) => {
        if (error) {
            return res.status(500).json({ error: "Error de conexión bd." });
        }

        let listaAprendices = JSON.parse(datos);
          //actualizar aprendiz
          listaAprendices = listaAprendises.map(aprendiz => {
            return aprendiz.id === idAprendiz ? {...aprendiz, ...datosAprendiz} : 
            aprendiz
          })

          sistemaArchivos.writeFile(rutaArchivoJson, JSON.stringify(listaAprendices, null, 2), (error) => {
            if (error) {
                return res.status(500).json({ error: "No se pudo actualizar el registro." });
            }
            // Devolver el aprendiz ya actualizado como confirmación
            res.status(200).json(datosAprendiz[indice]);
        });

        
        });
    });


    


app.listen(puerto, () => {
    console.log(`SERVIDOR http://localhost:${puerto}
        http://127.0.0.1:${puerto}`);
});

