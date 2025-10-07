// src/CombinedGradientBackground.ts
import { Container, Sprite, Texture } from 'pixi.js';

// Tipe untuk GlobalCompositeOperation agar lebih aman
type CompositeMode = GlobalCompositeOperation;

export class CombinedGradientBackground extends Container {
    private sprite: Sprite;

    // Properti untuk Linear Gradient
    private linearColorTop: string;
    private linearColorBottom: string;

    // Properti untuk Radial Gradient
    private radialColorCenter: string;
    private radialColorOuter: string;
    private radialCenter: { x: number; y: number };
    private radialRadius: number;

    // --- PERUBAHAN DI SINI ---
    // Ganti nama properti dari 'blendMode' menjadi 'compositeMode'
    // dan tipenya dari 'BlendMode' menjadi 'CompositeMode'
    private compositeMode: CompositeMode;

    constructor(
        width: number,
        height: number,
        linearColorTop: string = '#1A1E2E',
        linearColorBottom: string = '#000000',
        radialColorCenter: string = '#C831FF',
        radialColorOuter: string = '#000000',
        radialCenter: { x: number; y: number } = { x: width / 2, y: height / 2 },
        radialRadius: number = Math.max(width, height) * 0.5,
        // --- PERUBAHAN DI SINI ---
        compositeMode: CompositeMode = 'source-over'
    ) {
        super();

        this.width = width;
        this.height = height;
        this.linearColorTop = linearColorTop;
        this.linearColorBottom = linearColorBottom;
        this.radialColorCenter = radialColorCenter;
        this.radialColorOuter = radialColorOuter;
        this.radialCenter = radialCenter;
        this.radialRadius = radialRadius;
        // --- PERUBAHAN DI SINI ---
        this.compositeMode = compositeMode;

        this.sprite = this.createCombinedSprite();
        this.addChild(this.sprite);
    }

    private createCombinedSprite(): Sprite {
        const canvas = document.createElement('canvas');
        canvas.width = this.width;
        canvas.height = this.height;
        const context = canvas.getContext('2d')!;

        // LANGKAH 1: GAMBAR GRADIEN LINEAR
        const linearGradient = context.createLinearGradient(0, 0, 0, this.height);
        linearGradient.addColorStop(0, this.linearColorTop);
        linearGradient.addColorStop(1, this.linearColorBottom);
        context.fillStyle = linearGradient;
        context.fillRect(0, 0, this.width, this.height);

        // LANGKAH 2: GAMBAR GRADIEN RADIAL
        // --- PERUBAHAN DI SINI ---
        // Gunakan properti 'compositeMode' yang baru
        context.globalCompositeOperation = this.compositeMode;

        const radialGradient = context.createRadialGradient(
            this.radialCenter.x, this.radialCenter.y, 0,
            this.radialCenter.x, this.radialCenter.y, this.radialRadius
        );
        radialGradient.addColorStop(0, this.radialColorCenter);
        radialGradient.addColorStop(1, this.radialColorOuter);
        context.fillStyle = radialGradient;
        context.fillRect(0, 0, this.width, this.height);

        return new Sprite(Texture.from(canvas));
    }

    public resize(newWidth: number, newHeight: number): void {
        this.width = newWidth;
        this.height = newHeight;
        this.radialRadius = Math.max(newWidth, newHeight) * 0.5;

        this.sprite.destroy();
        this.sprite = this.createCombinedSprite();
        this.addChild(this.sprite);
    }
}