class ListarTareas {
    constructor(repositorio) {
        this.repositorio = repositorio;
    }

    ejecutar() {
        return this.repositorio.listar();
    }
}
module.exports = ListarTareas;