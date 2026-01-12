class Opciones extends Escena{
    #fieldName1 = null
    #fieldName2 = null
    #buttonNext = null
    #buttonReset = null
    #imageURL1 = null
    #imageURL2 = null
    #imageList1 = null
    #imageList2 = null
    #sound = null


    constructor(contenedor,siguiente){
        super(contenedor,siguiente)
        this.#fieldName1 = contenedor.querySelector("#fieldname1")
        this.#fieldName1.addEventListener("keyup", this.#enableNext)
        this.#fieldName2 = contenedor.querySelector("#fieldName2")
        this.#fieldName2.addEventListener("keyup", this.#enableNext)
        this.#imageList1 = contenedor.querySelector("#imageList1")
        this.#imageList2 = contenedor.querySelector("#imageList2")
        this.#buttonNext = contenedor.querySelector("#buttonAceptarConfiguracion")
        this.#sound = contenedor.querySelector(".song");
        this.#buttonNext.addEventListener("click",()=>{
            var options={
                player1: {
                    name: this.#fieldName1.value,
                    url: this.#imageURL1.src,
                },
                player2: {
                    name: this.#fieldName2.value,
                    url: this.#imageURL2.src,
                },
            }
            this._siguiente(options)
        });
        this.#buttonNext.disabled = true;
        this.#buttonReset = contenedor.querySelector("#buttonResetConfiguracion")
        this.#buttonReset.addEventListener("click", this.#reset)
        this.#createList()
    }
    #createList(){
        fetch("https://digi-api.com/api/v1/digimon?page=0&limit=5")
            .then((response) => response.json())
            .then((data) => {
                for (var i = 0; i < 5; i++) {
                    var img1 = document.createElement("img");
                    img1.src = data.content[i].image;
                    img1.addEventListener("click", this.#selectImg1)
                    imageList1.appendChild(img1);
                    var img2 = document.createElement("img");
                    img2.src = data.content[i].image;
                    imageList2.appendChild(img2);
                    img2.addEventListener("click", this.#selectImg2)
                }
            });
    }
    #selectImg1 = () => {
        if (this.#imageURL1 != null) {

            this.#imageURL1.style.border = ""
        }
        this.#imageURL1 = this.#imageList1.querySelector("img:hover")
        this.#imageList1.querySelector("img:hover").style.border = "solid 2px red"
        this.#enableNext()
    }
    #selectImg2 = () => {
        if (this.#imageURL2 != null) {

            this.#imageURL2.style.border = "";
        }
        this.#imageURL2 = this.#imageList2.querySelector("img:hover")
        this.#imageList2.querySelector("img:hover").style.border = "solid 2px red"
        this.#enableNext()
    }
    #reset = () => {
        this.#fieldName1.value = ""
        this.#fieldName2.value = ""
        if (this.#imageURL1 != null) {
            this.#imageURL1.style.border = "none";
        }

        if (this.#imageURL2 != null) {
            this.#imageURL2.style.border = "none";
        }
        this.#imageURL1 = null
        this.#imageURL2 = null
        this.#enableNext()

    }
    #enableNext = () => {
        if (this.#fieldName1.value != "" && this.#fieldName2.value != "" &&
            this.#imageURL1 != null && this.#imageURL2 != null)
            this.#buttonNext.disabled = false
        else
            this.#buttonNext.disabled = true
    }
    inicio(){
        if(this.#sound!=null){
            this.#sound.play();
        }
    }
    parar(){
        if(this.#sound!=null){
            this.#sound.pause();
        }
    }
    reinicar(){
    }
}