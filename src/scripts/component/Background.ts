// src/Background.ts
import { Container, Sprite, Texture } from 'pixi.js';

export class Background extends Container {
    private sprite: Sprite;
    private colorTop: string;
    private colorBottom: string;

    constructor(width: number, height: number, colorTop: string = '#1A1E2E', colorBottom: string = '#000000') {
        super();

        this.colorTop = colorTop;
        this.colorBottom = colorBottom;

        // Buat sprite dari canvas gradien
        this.sprite = this.createGradientSprite(width, height);
        this.addChild(this.sprite);
    }

    private createGradientSprite(width: number, height: number): Sprite {
        // 1. Buat canvas di memori
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d')!;

        // 2. Gambar gradien dengan Canvas API
        const gradient = context.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, this.colorTop);
        gradient.addColorStop(1, this.colorBottom);
        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);

        // 3. Buat Sprite dari canvas
        const texture = Texture.from(canvas);
        return new Sprite(texture);
    }

    public resize(newWidth: number, newHeight: number): void {
        // Hancurkan sprite dan texture lama untuk mencegah memory leak
        this.sprite.destroy();

        // Buat sprite baru dengan ukuran yang benar
        this.sprite = this.createGradientSprite(newWidth, newHeight);
        this.addChild(this.sprite);
    }
}