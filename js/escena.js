class Escena {
    _contenedor = null;
    _siguiente = null;
    constructor (contenedor,siguiente){
        this._siguiente=siguiente;
        this._contenedor=contenedor;
    }
    inicio(){
        throw new Error('Método inicio de la clse escena(Clase abstracta), se tiene que implementar en el hijo');
    }
    parar(){
        throw new Error('Método parar de la clase escena(Clase abstracta), se tiene que implementar en el hijo');
    }
    reinicar(){
        throw new Error('Método reiniciar de la clase escena(Clase abstracta), se tiene que implementar en el hijo');
    }
}