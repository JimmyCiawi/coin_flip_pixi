import { Container, Sprite, Texture, Assets } from "pixi.js";

export type CoinSide = 'A' | 'B';

export class Coin extends Container {
    private framesAtoB: Texture[] = []; // Frames for A to B animation
    private framesBtoA: Texture[] = []; // Frames for B to A animation
    private currentSprite: Sprite;
    private isAnimating: boolean = false;
    private currentFrame: number = 0;
    private animationSpeed: number = 0.5; // Adjust this to control animation speed
    private flipCount: number = 0;
    private targetSide: CoinSide = 'A';
    private currentSide: CoinSide = 'A'; // Track current side
    private hasFlipped: boolean = false; // Track if coin has ever been flipped
    private totalFlips: number = 3; // Number of complete flips before showing result
    private onStateChange: (state: 'ready' | 'playing' | 'result') => void = () => { };

    constructor() {
        super();
        this.currentSprite = new Sprite();
        this.currentSprite.anchor.set(0.5);
        this.addChild(this.currentSprite);
    }

    public static async create() {
        let instance = new Coin();
        await instance.init();
        return instance;
    }

    public async init() {
        // Load all frames
        await this.loadFrames();
        // Set initial frame
        this.currentSprite.texture = this.framesAtoB[0];
    }

    private async loadFrames() {
        const coinsAsset = await Assets.loadBundle('coins-flip');

        // Load A to B frames (1-9 sequence)
        for (let i = 1; i <= 9; i++) {
            const texture = coinsAsset[`coin_${i}`];
            this.framesAtoB.push(texture);
        }

        // Create B to A frames (9-1 sequence)
        // We'll use the same textures in reverse order
        for (let i = 9; i >= 1; i--) {
            const texture = coinsAsset[`coin_${i}`];
            this.framesBtoA.push(texture);
        }
    }

    private getFramesForFlip(fromSide: CoinSide, toSide: CoinSide): Texture[] {
        if (fromSide === 'A' && toSide === 'B') {
            return [...this.framesAtoB];
        } else if (fromSide === 'B' && toSide === 'A') {
            return [...this.framesBtoA];
        }
        return [...this.framesAtoB];
    }

    public flip(targetSide: CoinSide) {
        if (this.isAnimating) return;

        this.isAnimating = true;
        this.currentFrame = 0;
        this.flipCount = 0;
        this.targetSide = targetSide;

        // Calculate number of flips needed
        // If current side equals target side, we need odd number of flips
        // If current side is different from target side, we need even number of flips
        const baseFlips = 3; // Minimum number of flips
        this.totalFlips = baseFlips;

        // Add extra flip if needed to ensure we end on correct side
        if (this.currentSide === targetSide) {
            this.totalFlips = baseFlips * 2 + 1; // Ensure odd number of flips
        } else {
            this.totalFlips = baseFlips * 2; // Ensure even number of flips
        }

        this.onStateChange('playing');
        this.animate();
    }

    private animate() {
        if (!this.isAnimating) return;

        // Determine direction of flip based on current state and target
        const startSide = this.currentSide;
        let isFlippingToB: boolean;

        if (this.flipCount === 0) {
            // For first flip, if we're on side A and target is A, we need to go to B first
            // If we're on side A and target is B, we go to B
            // If we're on side B and target is A, we go to A
            // If we're on side B and target is B, we need to go to A first
            isFlippingToB = (startSide === 'A');
        } else {
            // After first flip, just alternate
            isFlippingToB = this.flipCount % 2 === 0;
        }

        // Calculate frame index based on direction
        const frameIndex = isFlippingToB ?
            this.currentFrame : // A to B sequence
            (this.framesAtoB.length - 1) - this.currentFrame; // B to A sequence        // Update texture
        this.currentSprite.texture = this.framesAtoB[frameIndex];
        console.log(`Frame Index: ${frameIndex}, Flip Count: ${this.flipCount}, Is Flipping To B: ${isFlippingToB}`);

        // Handle scaling - only flip for B->A middle frames
        const shouldFlipScale = !isFlippingToB &&
            frameIndex > 0 && frameIndex < this.framesAtoB.length - 1;
        this.currentSprite.scale.x = shouldFlipScale ? -1 : 1;

        // Move to next frame
        this.currentFrame++;

        // Check if we've completed a full flip sequence
        if (this.currentFrame >= this.framesAtoB.length) {
            this.flipCount++;
            this.currentFrame = 0;

            // Check if we've completed all flips
            if (this.flipCount >= this.totalFlips) {
                this.isAnimating = false;
                this.onStateChange('result');

                // Set final texture and scale
                const finalFrameIndex = this.targetSide === 'A' ? 0 : this.framesAtoB.length - 1;
                this.currentSprite.texture = this.framesAtoB[finalFrameIndex];
                this.currentSprite.scale.x = 1;

                // Update state
                this.currentSide = this.targetSide;
                this.hasFlipped = true;
                this.resetToDefaultAfterDelay();
                return;
            }
        }

        // Schedule next frame
        setTimeout(() => this.animate(), 1000 * this.animationSpeed);
    }    // Optional: Add methods to control animation properties
    public setAnimationSpeed(speed: number) {
        this.animationSpeed = speed;
    }

    public setFlipCount(count: number) {
        this.totalFlips = count;
    }

    // Helper method to check if coin is currently flipping
    public isFlipping(): boolean {
        return this.isAnimating;
    }

    public setStateChangeCallback(callback: (state: 'ready' | 'playing' | 'result') => void) {
        this.onStateChange = callback;
    }

    public reset() {
        if (this.isAnimating) return;

        // Maintain current side unless it's the first time
        if (!this.hasFlipped) {
            this.currentSide = 'A';
        }

        // Set the correct texture for current side
        this.currentSprite.texture = this.currentSide === 'A' ?
            this.framesAtoB[0] : this.framesAtoB[8];

        // Always reset to normal scale
        this.currentSprite.scale.x = 1;
        this.currentFrame = 0;
        this.flipCount = 0;
        this.onStateChange('ready');
    }

    private resetToDefaultAfterDelay() {
        setTimeout(() => {
            this.reset();
        }, 2000); // 2 seconds delay
    }
}