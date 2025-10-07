import { Application, Assets, Graphics, Container, Text, TextStyle } from 'pixi.js';
import { manifest } from './scripts/global/Manifest';
import { Background } from './scripts/component/Background';
import { Coin } from './scripts/component/coin/Coin';

const WIDTH = 720;
const HEIGHT = 1280;
async function init() {
    const app = new Application();
    await app.init({
        width: WIDTH,
        height: HEIGHT,
        backgroundColor: 0x1099bb,
        // resolution: window.devicePixelRatio || 1, //kalau mau gambar tajam
        resolution: window.devicePixelRatio || 1,
        autoDensity: true,
    });

    document.body.appendChild(app.canvas);

    function resize() {
        const vpw = window.innerWidth;
        const vph = window.innerHeight;
        const scale = Math.min(vpw / WIDTH, vph / HEIGHT);

        const newWidth = Math.round(WIDTH * scale);
        const newHeight = Math.round(HEIGHT * scale);

        app.canvas.style.width = `${newWidth}px`;
        app.canvas.style.height = `${newHeight}px`;

        app.canvas.style.position = 'absolute';
        app.canvas.style.left = `${(vpw - newWidth) / 2}px`;
        app.canvas.style.top = `${(vph - newHeight) / 2}px`;
    }

    // CSS background hitam untuk area di luar canvas
    document.body.style.backgroundColor = 'black';
    document.documentElement.style.backgroundColor = 'black';

    window.addEventListener('resize', resize);
    resize();


    await Assets.init({ manifest });
    //Add game object here


    const background = new Background(app.screen.width, app.screen.height);

    // 3. Tambahkan background ke stage
    app.stage.addChild(background);

    // Create status text
    const statusStyle = new TextStyle({
        fontFamily: 'Arial',
        fontSize: 36,
        fill: 0xFFFFFF,
        align: 'center',
        fontWeight: 'bold'
    });
    const statusText = new Text({
        text: 'Ready',
        style: statusStyle
    });
    statusText.anchor.set(0.5);
    statusText.x = app.screen.width / 2;
    statusText.y = 100;
    app.stage.addChild(statusText);

    // Create and setup coin
    const coin = await Coin.create();
    coin.x = app.screen.width / 2;
    coin.y = app.screen.height / 2;
    app.stage.addChild(coin);
    coin.setFlipCount(1);
    coin.setAnimationSpeed(0.3);

    // Set up state change handler
    coin.setStateChangeCallback((state) => {
        switch (state) {
            case 'ready':
                statusText.text = 'Ready';
                break;
            case 'playing':
                statusText.text = 'Sedang bermain';
                break;
            case 'result':
                statusText.text = 'Hasil';
                break;
        }
    });

    // Create buttons container
    const buttonContainer = new Container();
    buttonContainer.x = app.screen.width / 2;
    buttonContainer.y = app.screen.height - 150; // Position at bottom with some padding
    app.stage.addChild(buttonContainer);

    // Helper function to create a button
    function createButton(text: string, x: number): Container {
        const button = new Container();

        // Create button graphics
        const buttonGraphics = new Graphics();
        buttonGraphics.beginFill(0x4CAF50);
        buttonGraphics.lineStyle(4, 0x2E7D32);
        buttonGraphics.drawRoundedRect(-75, -30, 150, 60, 15);
        buttonGraphics.endFill();

        // Create text
        const style = new TextStyle({
            fontFamily: 'Arial',
            fontSize: 24,
            fill: 0xFFFFFF,
            align: 'center'
        });
        const buttonText = new Text({ text, style });
        buttonText.anchor.set(0.5);

        button.addChild(buttonGraphics);
        button.addChild(buttonText);

        // Make button interactive
        button.eventMode = 'static';
        button.cursor = 'pointer';

        // Position button
        button.x = x;

        // Add hover effect
        button.on('pointerover', () => {
            buttonGraphics.tint = 0x66BB6A;
        });
        button.on('pointerout', () => {
            buttonGraphics.tint = 0xFFFFFF;
        });

        return button;
    }

    // Create Flip A and Flip B buttons
    const buttonA = createButton('Flip A', -100);
    const buttonB = createButton('Flip B', 100);

    // Add click handlers
    buttonA.on('pointerdown', () => {
        if (!coin.isFlipping()) {
            coin.flip('A');
        }
    });

    buttonB.on('pointerdown', () => {
        if (!coin.isFlipping()) {
            coin.flip('B');
        }
    });

    // Add buttons to container
    buttonContainer.addChild(buttonA);
    buttonContainer.addChild(buttonB);

    // window.addEventListener('resize', () => {
    //     // Ubah ukuran renderer PIXI
    //     app.renderer.resize(window.innerWidth, window.innerHeight);

    //     // Panggil metode resize() pada instance background kita
    //     background.resize(app.screen.width, app.screen.height);
    // });
}

init();