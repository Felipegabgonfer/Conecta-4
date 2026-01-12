class Fin extends Escena {
    //atributos de la escena
    #sound = null
    //constructor
    constructor(contenedor, siguiente) {
        //llamada constructor clase base
        super(contenedor, siguiente)
        //obteniendo elementos del DOM necesarios para la escena
        //configuración de escuchadores de eventos y asociarlos a métodos internos de la clase
        var portada = contenedor.querySelector("#final");
        var boton_scene1_toscene2 = contenedor.querySelector("#boton_scene4_toscene1");
        boton_scene1_toscene2.addEventListener("click", this._siguiente);
        //inicio del sonido
        this.#sound = contenedor.querySelector(".song");

    }
    /**
     * Implementación método abstrcato
     */
    inicio() {
        /*
        Chrome: chrome://settings/content/sound
        Firefox: about:config y buscar media.autoplay.default
        Edge: edge://settings/content/mediaAutoplay
         */
        if (this.#sound != null) {
            this.#sound.play();
        }
    }
    /**
     * Implementación método abstrcato
     */
    parar() {
        if (this.#sound != null) {
            this.#sound.pause();
        }
    }
    /**
     * Implementación método abstrcato, no es una buena práctica POO se debería
     * no tener estos casos, pero añade complejidad al desarrollo
     */
    reiniciar() {
    }
}