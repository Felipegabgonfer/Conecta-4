class Intro extends Escena {
    #sound = null

    constructor(contenedor, siguiente){
        super (contenedor,siguiente)
        var portada = contenedor.querySelector("#portada");
        var boton_scene1_toscene2 = contenedor.querySelector("#boton_scene1_toscene2");
        boton_scene1_toscene2.addEventListener("click", ()=>{
            this._siguiente();
        });
        this.#sound = contenedor.querySelector(".song");
    }

    inicio(){
        if(this.#sound != null){
            this.#sound.play();
        }
    }
    parar(){
        if(this.#sound != null){
            this.#sound.pause();
        }
    }
    reinicar(){
        
    }
}