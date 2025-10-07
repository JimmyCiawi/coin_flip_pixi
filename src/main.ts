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
    // });
}

init();