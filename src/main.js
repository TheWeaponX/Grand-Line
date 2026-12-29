import './styles.js';
import { Game } from './core/Game.js';

const game = new Game(document.querySelector('#game-canvas'));
game.init();

document.querySelector('#start-game').addEventListener('click', async () => {
  document.querySelector('#menu').classList.add('is-hidden');
  document.querySelector('#hud').hidden = false;
  await game.start();
});
