import { TEX } from '@/core/textures';
import { Enemy } from '@/entities/Enemy';
import type { GameScene } from '@/scenes/GameScene';

type SentryMode = 'patrol' | 'charge' | 'dash' | 'cooldown';

/**
 * A signal sentry: it patrols until the player enters its sensor range, flashes
 * a clear warning, then commits to a fast horizontal dash. Its wind-up gives
 * players a readable dodge-or-stomp window instead of an instant hit.
 */
export class Sentry extends Enemy {
  private direction = -1;
  private mode: SentryMode = 'patrol';
  private modeTime = 0;

  constructor(scene: GameScene, x: number, y: number) {
    super(scene, x, y, TEX.walker, 0);
    this.body.setSize(24, 26);
    this.body.setOffset(4, 6);
    this.points = 250;
    this.speed = 42;
    this.setTint(0x64e7e2);
    this.setScale(1.08);
    scene.groups.enemies.add(this);
  }

  protected tick(_time: number, delta: number): void {
    const scene = this.scene as GameScene;
    const player = scene.player;
    this.modeTime += delta;

    if (this.body.blocked.left) this.direction = 1;
    if (this.body.blocked.right) this.direction = -1;

    if (this.mode === 'patrol') {
      const close = Math.abs(player.x - this.x) < 210 && Math.abs(player.y - this.y) < 76;
      if (close) {
        this.direction = player.x >= this.x ? 1 : -1;
        this.mode = 'charge';
        this.modeTime = 0;
        this.setVelocityX(0);
      } else {
        const aheadX = this.x + this.direction * (this.body.halfWidth + 5);
        if (!scene.level.isSolidAt(aheadX, this.body.bottom + 4)) this.direction *= -1;
        this.setVelocityX(this.direction * this.speed);
      }
    } else if (this.mode === 'charge') {
      this.setVelocityX(0);
      this.setTint(Math.floor(this.modeTime / 90) % 2 ? 0xfff18a : 0xff795e);
      if (this.modeTime >= 560) {
        this.mode = 'dash';
        this.modeTime = 0;
        this.setTint(0xff795e);
      }
    } else if (this.mode === 'dash') {
      this.setVelocityX(this.direction * 205);
      if (this.modeTime >= 470 || this.body.blocked.left || this.body.blocked.right) {
        this.mode = 'cooldown';
        this.modeTime = 0;
        this.setVelocityX(0);
        this.setTint(0x64e7e2);
      }
    } else {
      this.setVelocityX(0);
      if (this.modeTime >= 850) {
        this.mode = 'patrol';
        this.modeTime = 0;
      }
    }

    this.setFlipX(this.direction > 0);
  }
}
