const express = require('express');
//Importar
const RepoMemoria = require("../infraestructura/RepoMemoria");
const CrearTarea = require("../casos-de-uso/CrearTarea");
const ListarTareas =  require("../casos-de-uso/ListarTareas");
const CompletarTarea = require("../casos-de-uso/CompletarTarea");

const app = express();
app.use(express.json());

// En lugar de instanciar aquí, usamos el ensamblador (separa el wiring)
const { crearTarea, listarTareas, completarTarea } = require('./ensamblador');

//Rutas
app.post('/tareas', (req, res) => {
    const { titulo } = req.body;
    if (!titulo) {
        return res.status(400).json({ error: "El título debe ser ingresado" });
    }
    const tarea = crearTarea.ejecutar(titulo);
    res.json(tarea);
});
app.get('/tareas', (req, res) => {
    const tareas = listarTareas.ejecutar();
    res.json(tareas);
});
app.patch('/tareas/:id/completar', (req, res) => {
    const { id } = req.params;
    try {
        const tarea = completarTarea.ejecutar(id);
        res.json(tarea);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
});

//Iniciar servidor
app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});