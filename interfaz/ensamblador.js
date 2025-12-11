// Ensamblador: construye adaptadores y casos de uso (Inbound/Outbound adapters)
const RepoMemoria = require("../infraestructura/RepoMemoria");
const CrearTarea = require("../casos-de-uso/CrearTarea");
const ListarTareas = require("../casos-de-uso/ListarTareas");
const CompletarTarea = require("../casos-de-uso/CompletarTarea");

const repo = new RepoMemoria();

const crearTarea = new CrearTarea(repo);
const listarTareas = new ListarTareas(repo);
const completarTarea = new CompletarTarea(repo);

module.exports = {
    repo,
    crearTarea,
    listarTareas,
    completarTarea
};
