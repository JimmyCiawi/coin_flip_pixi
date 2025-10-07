import { Container } from "pixi.js";

export default class GameScene extends Container {
    constructor() {
        super();
    }
    create() {
        // Add your game scene setup code here
    }
    update(time: number, delta: number) {
        // Add your game scene update logic here
    }
    destroy() {
        super.destroy();
    }
}