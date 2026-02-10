import { Particle, ParticleParams } from "./particle";

export type ParticleGenerator = () => ParticleParams;

export class Emitter {
  constructor(rate: number, max: number, particleGenerator: ParticleGenerator) {
    this.rate = rate;
    this.maxCount = max;
    this.particleGenerator = particleGenerator;
    this.targetCount = 0;
    this.position = { x: 0, y: 0 };

    this.particles = new Array(max)
      .fill(null)
      .map(() => this.createParticle(false));
    this.freeParticleIndices = new Array(max).fill(null).map((_, i) => i);
  }

  private rate: number;
  private maxCount: number;
  private particleGenerator: ParticleGenerator;
  private targetCount: number;
  protected particles: Particle[];
  private freeParticleIndices: number[];
  protected position: { x: number; y: number };
  private debugMode = false;

  setPosition(x: number, y: number) {
    this.position.x = x;
    this.position.y = y;
  }

  update(delta: number) {
    // create new particles
    this.targetCount += this.rate * delta;
    this.targetCount = Math.min(this.targetCount, this.maxCount);

    for (let i = 0; i < Math.floor(this.targetCount); i++) {
      this.insertParticle(this.createParticle(true));
      this.targetCount -= 1;
    }

    // update particles
    for (let i = 0; i < this.particles.length; ++i) {
      const particle = this.particles[i];
      particle.life -= delta;

      if (particle.life <= 0) {
        particle.alive = false;
      }

      if (!particle.alive) {
        continue;
      }

      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= particle.drag;
      particle.vy *= particle.drag;
      particle.color;
    }

    this.updateFreeParticleIndices();
  }

  draw(ctx: CanvasRenderingContext2D) {
    let numDrawn = 0;
    const length = this.particles.length;
    for (let i = 0; i < length; ++i) {
      const particle = this.particles[i];
      if (particle.alive) {
        numDrawn++;
        ctx.fillStyle = particle.color;
        // reduce the opactity of the particle based on its life
        ctx.globalAlpha = particle.opacityEasing(
          particle.life / particle.lifespan
        );
        ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
      }
    }

    if (this.debugMode) {
      ctx.fillStyle = "black";
      ctx.globalAlpha = 1;
      ctx.font = "16px monospace";
      ctx.fillText(`Particles: ${numDrawn} / ${this.maxCount}`, 150, 20);
    }
  }

  toggleDebugMode() {
    this.debugMode = !this.debugMode;
  }

  private createParticle(alive: boolean): Particle {
    // call generator which has knows how to initialize a particle
    const particleParams = this.particleGenerator();
    return new Particle(
      particleParams,
      this.position.x,
      this.position.y,
      alive
    );
  }

  private insertParticle(particle: Particle) {
    const index = this.freeParticleIndices.pop();
    if (index !== undefined) {
      this.particles[index] = particle;
      //console.log("inserted particle with alive flag", index);
    }
  }

  private updateFreeParticleIndices() {
    this.freeParticleIndices.length = 0;
    for (let i = 0; i < this.particles.length; ++i) {
      if (!this.particles[i].alive) {
        this.freeParticleIndices.push(i);
      }
    }
  }
}
