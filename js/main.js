
//Archivo de configuracion.
const config = {
    type: Phaser.AUTO, //WebGL o CANVAS
    width: 1200,
    height: 800,
    parent: "game-cont", //DIV donde se va a mostrar
    backgroundColor: "#1E0991",
    scene: [GameScene],
    physics: {
        default: "arcade"
    }
};

//Starteamos el juego.

const game = new Phaser.Game(config);

