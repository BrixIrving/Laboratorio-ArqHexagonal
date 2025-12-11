/**
 * Puerto (interfaz) para el repositorio de tareas.
 * Aquí definimos los métodos que los casos de uso esperan.
 * En JavaScript no hay interfaces nativas, así que exportamos
 * una clase abstracta con métodos que deben implementarse.
 */
class RepositorioTareas {
    guardar(tarea) {
        throw new Error('Método "guardar" no implementado');
    }

    listar() {
        throw new Error('Método "listar" no implementado');
    }

    buscarPorId(id) {
        throw new Error('Método "buscarPorId" no implementado');
    }

    actualizar(tarea) {
        throw new Error('Método "actualizar" no implementado');
    }
}

module.exports = RepositorioTareas;
