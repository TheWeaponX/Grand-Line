/** Encontros regionais persistentes na sessão. Não há geração de ondas. */
export class BossSystem {
  constructor(definitions = []) {
    this.definitions = new Map(definitions.map(boss => [boss.id, boss]));
    this.progress = new Map();
    this.activeBoss = null;
  }

  enterRegion(regionId) {
    const definition = [...this.definitions.values()].find(boss => boss.regionId === regionId);
    if (!definition) { this.activeBoss = null; return null; }
    const saved = this.progress.get(definition.id);
    if (saved?.defeated) { this.activeBoss = null; return null; }
    this.activeBoss = {
      ...definition,
      hp: saved?.hp ?? definition.maxHp,
      state: saved?.state ?? 'idle'
    };
    return this.activeBoss;
  }

  damage(amount) {
    if (!this.activeBoss || this.activeBoss.hp <= 0 || !Number.isFinite(amount) || amount <= 0) return null;
    this.activeBoss.hp = Math.max(0, this.activeBoss.hp - amount);
    if (this.activeBoss.hp === 0) this.activeBoss.state = 'defeated';
    this.progress.set(this.activeBoss.id, {
      hp: this.activeBoss.hp,
      state: this.activeBoss.state,
      defeated: this.activeBoss.hp === 0
    });
    return this.activeBoss;
  }

  getProgress(bossId) {
    return this.progress.get(bossId) ?? null;
  }
}