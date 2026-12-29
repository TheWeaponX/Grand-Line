/** Um encontro de chefe por região; sem geração de ondas. */
export class BossSystem {
  constructor(definitions = []) {
    this.definitions = new Map(definitions.map(boss => [boss.id, boss]));
    this.activeBoss = null;
    this.defeated = new Set();
  }
  enterRegion(regionId) {
    const boss = [...this.definitions.values()].find(item => item.regionId === regionId);
    if (!boss || this.defeated.has(boss.id)) { this.activeBoss = null; return null; }
    this.activeBoss = { ...boss, hp: boss.maxHp, state: 'idle' };
    return this.activeBoss;
  }
  damage(amount) {
    if (!this.activeBoss || this.activeBoss.hp <= 0) return null;
    this.activeBoss.hp = Math.max(0, this.activeBoss.hp - amount);
    if (this.activeBoss.hp === 0) {
      this.defeated.add(this.activeBoss.id);
      this.activeBoss.state = 'defeated';
    }
    return this.activeBoss;
  }
}