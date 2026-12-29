export class FruitSystem {
  constructor() { this.fruitId = null; }
  hasFruit() { return this.fruitId !== null; }
  consume(fruitId) {
    if (this.hasFruit()) return { ok:false, reason:'A regra do mundo permite apenas uma Akuma no Mi.' };
    this.fruitId = fruitId;
    return { ok:true, fruitId };
  }
  attemptSecondFruit(fruitId) {
    if (!this.hasFruit()) return this.consume(fruitId);
    return { ok:false, consequence:'death', reason:'Consumir uma segunda fruta é fatal neste universo.' };
  }
  reset() { this.fruitId = null; }
}