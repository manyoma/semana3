class Nodo {
    constructor(valor) {
        this.valor = valor;
        this.siguiente = null;
    }
}

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamaño = 0;
    }

    agregar(valor) {
        const nuevoNodo = new Nodo(valor);
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }
        this.tamaño++;
    }

    contar() {
        let total = 0;
        let actual = this.cabeza;
        while (actual !== null) {
            total++;
            actual = actual.siguiente;
        }
        return total;
    }

    tamanioRecursivo() {
        function contar(nodo) {
            if (nodo === null) {
                return 0;
            }
            return 1 + contar(nodo.siguiente);
        }
        return contar(this.cabeza);
    }

    costoTotal() {
        let total = 0;
        let actual = this.cabeza;
        while (actual !== null) {
            total += actual.valor.costo;
            actual = actual.siguiente;
        }
        return total;
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            if (nodo === null) {
                return 0;
            }
            return nodo.valor.costo + sumar(nodo.siguiente);
        }
        return sumar(this.cabeza);
    }

    buscarIterativo(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.valor)) {
                return actual.valor;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    buscarRecursivo(condicion) {
        function buscar(nodo) {
            if (nodo === null) {
                return null;
            }
            if (condicion(nodo.valor)) {
                return nodo.valor;
            }
            return buscar(nodo.siguiente);
        }
        return buscar(this.cabeza);
    }

    imprimirAlReves() {
        function imprimir(nodo) {
            if (nodo === null) {
                return;
            }

            imprimir(nodo.siguiente);

            console.log(nodo.valor);
        }

        imprimir(this.cabeza);
    }

    imprimirAlRevesIterativo() {
        let pila = [];
        let actual = this.cabeza;

        while (actual !== null) {
            pila.push(actual.valor);
            actual = actual.siguiente;
        }

        while (pila.length > 0) {
            console.log(pila.pop());
        }
    }
}

module.exports = {
    Nodo,
    ListaEnlazada
};
