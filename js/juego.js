class Juego{
    //array de escenas
    #scenes = []
    #actual = 0
    //para pruebas de funcioanmiento
    //#nextButton = null
    //#previusButton = null
    #contenedor = null
    #dataplayer1 = null
    #dataplayer2 = null
    constructor(queryCSS) {
        this.contenedor = document.querySelector(queryCSS)
        for (const child of this.contenedor.querySelectorAll(".escena")) {
            var id = child.getAttribute("id")
            var scene = null;
            switch (id) {
                case "intro":
                    scene = new Intro(child, this.siguiente)
                    break;
                case "config":
                    scene = new Opciones(child, (opciones) => {
                        this.#dataplayer1 = opciones.player1
                        this.#dataplayer2 = opciones.player2
                        this.siguiente()
                    })
                    break;
                case "tablero":
                    scene = new Tablero(child, this.siguiente, {
                        player1: this.#dataplayer1,
                        player2: this.#dataplayer2,
                    })
                    break; 
                case "final":

                    scene = new Fin( child, this.siguente)
                    
                    break;
            }
            //se añaden al array asociativo/lista
            if (scene != null)
                this.#scenes.push(scene)
            this.#update()
        }
    }
    #update = () => {
        this.#scenes.forEach((element, index) => {
            if (index == 2 && index == this.#actual) {
                element.setOptions({
                    player1: this.#dataplayer1,
                    player2: this.#dataplayer2
                })
            }
            element._contenedor.classList.remove("activa");
            if (index == this.#actual) {
                element._contenedor.classList.add("activa");
                element.inicio()
            } else {
                element.parar()
            }
        });

    }
    /**
     * funcionles lambda (almacenado en variable) que cambia la escena actual
     */
    previus = () => {
        this.#actual > 0 ? this.#actual-- : 0;
        this.#update()
    };
    /**
     * funcionles lambda (almacenado en variable) que cambia la escena actual
     */
    siguiente = () => {
        //en bucle

        if (this.#actual < (this.#scenes.length ))
            this.#actual++;
        else
            this.#actual = 0;
        this.#update()
    }
}