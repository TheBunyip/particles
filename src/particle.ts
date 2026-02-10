import { EasingFunction, EasingType, getEasingFunction } from "./curves";

export class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  lifespan: number;
  color: string;
  size: number;
  drag: number;
  alive: boolean;
  opacityEasing: EasingFunction;

  constructor(params: ParticleParams, x: number, y: number, alive: boolean) {
    this.x = Math.round(x + (params.x || 0));
    this.y = Math.round(y + (params.y || 0));
    this.vx = params.vx || 0;
    this.vy = params.vy || 0;
    this.color = params.color;
    this.size = params.size || 1;
    this.drag = params.drag;
    this.lifespan = params.lifespan;
    this.life = this.lifespan;
    this.alive = alive;
    this.opacityEasing = getEasingFunction(
      params.opacityEasing || EasingType.NoEasing
    );
  }
}

export type ParticleParams = {
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  lifespan: number;
  color: string;
  size?: number;
  drag: number;
  opacityEasing?: EasingType;
};
