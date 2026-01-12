const CellColor = {
    BLACK: 'back',
    WHITE: 'white',
}

class Tablero extends Escena {
    #board = null;
    _options = null
    #scoreplayer1 = null
    #scoreplayer2 = null
    #rows = 6
    #cols = 7
    #sound=null;
    //0 negras 1 blancas
    #turn = 0

    constructor(contenedor,siguiente){
        super(contenedor,siguiente)
        this._options = {
            player1:{
                name: "Player1"
            },
            player2:{
                name: "Player2"
            }
        }

        this.#sound=contenedor.querySelector(".song");
        this.#board = Array.from({length: this.#rows}, ()=> Array(this.#cols).fill(null));
        this._contenedor.querySelector("#resetBoard").addEventListener("click", ()=> {this.#reset()})
        this._contenedor.querySelector("#printBoard").addEventListener("click", ()=> {this.#print()})
        this._contenedor.querySelector("#evalBoard").addEventListener("click", () => {  this.#evalBoard()})
        this.#scoreplayer1 = this._contenedor.querySelector("#infoPlayer1 .scorePlayer")
        this.#scoreplayer2 = this._contenedor.querySelector("#infoPlayer2 .scorePlayer")
    }
    setOptions(options){
    this._options=options
    this._contenedor.querySelector("#infoPlayer1 .nombrePlayer").innerHTML = options.player1.name
    this._contenedor.querySelector("#infoPlayer1 .imagenPlayer img").src = options.player1.url
    this._contenedor.querySelector("#infoPlayer2 .nombrePlayer").innerHTML = options.player2.name
    this._contenedor.querySelector("#infoPlayer2 .imagenPlayer img").src = options.player2.url
    }
    #changeColor(row, column) {
        var nodo = this.#board[row][column].childNodes[0]
        if (nodo.classList.contains("circle_playerOne")) {
            nodo.style.backgroundImage = "url('" + this._options.player2.url + "')";
            nodo.classList.add("circle_playerTwo")
            nodo.classList.remove("circle_playerOne")
        } else {
            nodo.style.backgroundImage = "url('" + this._options.player1.url + "')";
            nodo.classList.add("circle_playerOne")
            nodo.classList.remove("circle_playerTwo")
        }
    }

    #createNode() {
        var nodo = document.createElement("div")
        nodo.classList.add("cell")
        nodo.addEventListener("click", (event) => {
            var node = event.target
            //evita que se coloque en una que ya tiene una ficha
            if (!node.classList.contains("circle")) {
                var circle = document.createElement("div")
                circle.classList.add("circle")
                if (this.getTurn()) {
                    circle.style.backgroundImage = "url('" + this._options.player1.url + "')";
                    circle.classList.add("circle_playerOne")
    
                } else {
                    circle.style.backgroundImage = "url('" + this._options.player2.url + "')";
                    circle.classList.add("circle_playerTwo")
                }
                //cambio de turno y añadir al elemento
                this.toggleTurn();
                node.appendChild(circle)
            }
    
        })
        return nodo
    }

    #print() {
        console.log("Estado del tablero: 0 vacia, 1 jugador 1, 2 jugador 2")
        for (var i = 0; i < this.#rows; i++) {
            var row = " FILA (" + (i < 10 ? " " : "") + i + ")";
            //se crean las columnas
            for (var j = 0; j < this.#cols; j++) {
                if (this.#board[i][j] == null || this.#board[i][j].childNodes.length == 0)
                    row += " 0";
                else if (this.#board[i][j].childNodes[0].classList.contains("circle_playerOne"))
                    row += " 1";
                else
                    row += " 2";
            }
            console.log(row)
            row = "";
        }
    }

    

    #clearCell(row, column) {
        var nodo = this.#board[row][column]
        nodo.removeChild(nodo.firstChild)
        /* if (nodo.classList.contains("circle_playerOne")) {
             nodo.style.backgroundImage = "url('" + this._options.player2.url + "')";
             nodo.classList.add("circle_playerTwo")
             nodo.classList.remove("circle_playerOne")
         } else {
             nodo.style.backgroundImage = "url('" + this._options.player1.url + "')";
             nodo.classList.add("circle_playerOne")
             nodo.classList.remove("circle_playerTwo")
         }*/
    }
    #evalBoard() {
        for (var i = 0; i < this.#rows; i++) {
            for (var j = 0; j < this.#cols; j++) {
                if (this.#board[i][j] != null && !this.#isEmpty(this.#board[i][j])) {
                    this.#evalCell(i, j)
                    
                    
                }

            }
        }
    }
    #evalCell(row, column) {
        var color = this.#getColor(this.#board[row][column])
        var one = 1;
        var two = 2;
        var three = 3;
        
        if(this.#isEmpty(this.#board[row][column + one]) == false && this.#getColor(this.#board[row][column + one])== color &&this.#isEmpty(this.#board[row][column + two]) == false  && this.#getColor(this.#board[row][column + two]) == color && this.#isEmpty(this.#board[row][column + three]) == false && this.#getColor(this.#board[row][column + three]) == color){
            this._siguiente()
        }

        if(this.#isEmpty(this.#board[row + one][column]) == false && this.#getColor(this.#board[row + one][column])==color && this.#isEmpty(this.#board[row + two][column]) == false && this.#getColor(this.#board[row + two][column])==color && this.#isEmpty(this.#board[row + three][column]) == false && this.#getColor(this.#board[row + three][column])==color){
            this._siguiente()
        }

       /* if(this.#isEmpty(this.#board[row + one][column + one]) == false && this.#isEmpty(this.#board[row + two][column + two]) == false && this.#isEmpty(this.#board[row + three][column + three]) == false && this.#getColor(this.#board[row + one][column + one])==color && this.#getColor(this.#board[row + two][column + two])==color && this.#getColor(this.#board[row + three][column + three])==color){
            this._siguiente()
        }
        if(this.#isEmpty(this.#board[row - one][column + one]) == false && this.#isEmpty(this.#board[row - two][column + two]) == false && this.#isEmpty(this.#board[row - three][column + three]) == false && this.#getColor(this.#board[row - one][column + one])==color && this.#getColor(this.#board[row - two][column + two])==color && this.#getColor(this.#board[row - three][column + three])==color){
            this._siguiente()
        }*/
    }


    #createBoard() {
        var nodo;
        //se crea la fina
        for (var i = 0; i < this.#rows; i++) {
            var row = document.createElement("div")
            row.classList.add("row")
            document.getElementById("board").appendChild(row)
            //se crean las columnas
            for (var j = 0; j < this.#cols; j++) {
                nodo = this.#createNode()
                //se almacena para ser evaluado
                this.#board[i][j] = nodo
                row.appendChild(nodo)
            }

        }
        //para probar


    }


    #isEmpty(cell) {
        if (cell != null && cell.childNodes.length == 0)
            return true
        else
            return false;
    }

    #getColor(cell) {

        if (cell.childNodes[0].classList.contains("circle_playerOne"))
            return CellColor.BLACK
        else
            return CellColor.WHITE
    }


    getTurn() {
        return this.#turn
    }

    toggleTurn() {
        this.#turn = !this.#turn
    }



    #reset = () => {
        this.#turn = false;
        for (var i = 0; i < this.#rows; i++) {
            for (var j = 0; j < this.#cols; j++) {

                if (this.#board[i][j] != null && this.#board[i][j].childNodes.length > 0) {
                    this.#board[i][j].removeChild(this.#board[i][j].firstChild)
                }
            }
        }
    }

    inicio() {
        this.#reset()
        this.#createBoard();
        if(this.#sound!=null){
            this.#sound.play();
        }
    }

    parar() {
        if(this.#sound!=null){
            this.#sound.pause();
        }
    }

    reiniciar() {
        this.#reset()
        this.#createBoard()
    }
}