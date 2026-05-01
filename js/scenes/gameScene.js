
//Logica


class GameScene extends Phaser.Scene {

    //Creador de la escena.
    constructor(){
        super("GameScene");
    }

    //Creacion de los elementos.
    create(){
        //Jugador
        this.player = this.add.circle(250,400,20,0xffffff);
        this.physics.add.existing(this.player);

        //Puntuacion 
        this.score = 0;
        this.scoreUI = this.add.text(20, 20, "Score:\n" + this.score ,{
            fontSize : "24px",
        });

        //Flechas
        this.keys = this.input.keyboard.createCursorKeys(); //KeyBoard solo coge las teclas de direccion.
        //Creo un objeto para meter las teclas personalizadas, de momento solo meto AWSD pero luego lo usare para hacer una pantalla de configuracion de teclas.
        this.customkeys = {
            right: this.input.keyboard.addKey('D'),
            left: this.input.keyboard.addKey('A'),
            up: this.input.keyboard.addKey('S'),
            down: this.input.keyboard.addKey('W')
        }
        this.dir = "";

        //Llamadas a funciones
        this.createWalls();
        this.createPoints();
    }

    update(){

        if (this.keys.left.isDown || this.customkeys.left.isDown){
            this.dir = "left";
        }

        if (this.keys.right.isDown || this.customkeys.right.isDown){
            this.dir = "right";
            //this.player.x ++;
        }

        if (this.keys.up.isDown || this.customkeys.down.isDown){
            this.dir = "down";
            //this.player.y --;
        }

        if (this.keys.down.isDown || this.customkeys.up.isDown){
            this.dir = "up";
            //this.player.y ++;
        }

        this.movement();
        //this.dir = ""; No reseteo el movimiento al acabar el frame.
    }

    //Movimiento.

    movement(){

        const vel = 200; //velocidad. Default lo dejo en 4

        //Reset de velocidad en los ejes cada frame para que no haga diagonales.
        this.player.body.setVelocityX(0);
        this.player.body.setVelocityY(0);

        if (this.dir === "left"){
            this.player.body.setVelocityX (- vel);
        }

        if (this.dir === "right"){
            this.player.body.setVelocityX (+ vel);
        }

        if(this.dir === "down"){
            this.player.body.setVelocityY (- vel);
        }

        if(this.dir === "up"){
            this.player.body.setVelocityY (+ vel);
        }
    }

    //Contador de puntos
    scorePoints(player, points){
        points.destroy();
        this.score += 10;
        this.scoreUI.setText("Score:\n" + this.score);
    }

    //Voy a encapsular la creacion de muros en una funcion

    createWalls(){
        this.walls = [
            //Arriba.
            this.add.rectangle(0, 0, 1150, 20, 0x000000),
            this.add.rectangle(1200, 0, 1150, 20, 0x000000),

            //Abajo
            this.add.rectangle(0, 800, 1150, 20, 0x000000),
            this.add.rectangle(1200, 800, 1150, 20, 0x000000),

            //Izquierda
            this.add.rectangle(0, 0, 20, 750, 0x000000),
            this.add.rectangle(0, 800, 20, 750, 0x000000),

            //Derecha
            this.add.rectangle(1200, 0, 20, 750, 0x000000),
            this.add.rectangle(1200, 800, 20, 750, 0x000000),

            //Bloque interior
            this.add.rectangle(600, 250, 500, 20, 0x000000), //arriba
            this.add.rectangle(460, 500, 220, 20, 0x000000),//abajo Izquierda
            this.add.rectangle(740, 500, 220, 20, 0x000000), //abajo derecha
            this.add.rectangle(360, 380, 20, 250, 0x000000),//ixquierda
            this.add.rectangle(840, 380, 20, 250, 0x000000),//derecha

        ];

        this.walls.forEach(wall =>{
            this.physics.add.existing(wall,true); //True = Fijo.
            this.physics.add.collider(this.player, wall) //Activamos las colisiones.
        });
    }

    //Detectamos paredes.

    wallDetector(x, y){
        //Buscamos en Walls con rectangulos que simulan los points, si el rectangulo toca pared, no se generarara punto.
        return this.walls.some( wall =>{
            //
            return Phaser.Geom.Intersects.RectangleToRectangle(wall.getBounds(), new Phaser.Geom.Rectangle(x, y , 10, 10));
        });
    }

    //Y lo mismo para los puntos
    createPoints(){
        this.points = this.physics.add.group();

        //Clasico For anidado para pintar los puntos.
        for(let x = 100; x < 1200; x += 50){
            for(let y = 100; y < 800; y += 50){

                if(this.wallDetector(x,y)) continue; //Si detecta pared, PASS

                let point = this.add.circle(x, y, 5, 0xffff00);
                this.physics.add.existing(point);
                this.points.add(point);
            }
        }

        this.physics.add.overlap(this.player, this.points, this.scorePoints, null, this);
    }
    
}