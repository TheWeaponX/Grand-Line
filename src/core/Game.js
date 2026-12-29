import * as THREE from 'three';
import { ISLANDS } from '../data/islands.js';
import { BOSSES } from '../data/bosses.js';
import { CHARACTERS } from '../data/characters.js';
import { BossSystem } from '../systems/BossSystem.js';
import { createCharacterRig, animateCharacterRig } from '../entities/CharacterRig.js';

const ISLAND_ORDER = Object.keys(ISLANDS);

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xa8d8f0);
    this.scene.fog = new THREE.Fog(0xa8d8f0, 90, 200);
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.1, 700);
    this.camera.position.set(0, 8, 18);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.clock = new THREE.Clock();
    this.keys = new Set();
    this.running = false;
    this.currentIslandId = null;
    this.islandGroup = null;
    this.player = null;
    this.playerRig = null;
    this.playerMotion = { mode: 'idle', speed: 0 };
    this.bosses = new BossSystem(BOSSES);
    this.character = CHARACTERS[0];
    this.onResize = () => this.resize();
    this.onKeyDown = event => {
      this.keys.add(event.code);
      if (/^Digit[1-5]$/.test(event.code)) {
        const index = Number(event.code.slice(-1)) - 1;
        this.loadIsland(ISLAND_ORDER[index]);
      }
    };
    this.onKeyUp = event => this.keys.delete(event.code);
  }

  init() {
    this.scene.add(new THREE.HemisphereLight(0xb8dfff, 0x8b6b4a, 1.2));
    const sun = new THREE.DirectionalLight(0xfff2d0, 2.4);
    sun.position.set(40, 60, 30);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    this.scene.add(sun);
    const rim = new THREE.DirectionalLight(0x66aaff, 0.9);
    rim.position.set(-30, 25, -45);
    this.scene.add(rim);

    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(900, 900, 40, 40),
      new THREE.MeshToonMaterial({ color: 0x2196f3 })
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -3;
    this.scene.add(ocean);
    this.ocean = ocean;

    this.createPlayer();
    this.loadIsland('cocoyashi');
    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    this.resize();
    this.render();
  }

  createPlayer() {
    this.playerRig = createCharacterRig(this.character);
    this.player = this.playerRig.root;
    this.player.position.set(0, 0, 9);
    this.player.rotation.y = Math.PI;
    this.scene.add(this.player);
  }

  buildIsland(config) {
    const group = new THREE.Group();
    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(34, 40, 6, 64),
      new THREE.MeshToonMaterial({ color: config.theme.ground })
    );
    ground.position.y = -1.5;
    ground.receiveShadow = true;
    group.add(ground);

    const shore = new THREE.Mesh(
      new THREE.CylinderGeometry(34, 34, 0.45, 64),
      new THREE.MeshToonMaterial({ color: config.theme.sand })
    );
    shore.position.y = 1.65;
    shore.receiveShadow = true;
    group.add(shore);

    const foliage = [0x3f8b57, 0x397d65, 0x547c88, 0x7d9852, 0x65a85d][ISLAND_ORDER.indexOf(this.currentIslandId)] || 0x3f8b57;
    for (let i = 0; i < 18; i++) {
      const angle = (i / 18) * Math.PI * 2;
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.3, 3, 7),
        new THREE.MeshToonMaterial({ color: 0x805735 })
      );
      trunk.position.y = 2;
      const crown = new THREE.Mesh(
        new THREE.SphereGeometry(1.35, 10, 8),
        new THREE.MeshToonMaterial({ color: foliage })
      );
      crown.position.y = 3.7;
      crown.castShadow = true;
      tree.add(trunk, crown);
      tree.position.set(Math.cos(angle) * 25, 0, Math.sin(angle) * 25);
      group.add(tree);
    }
    return group;
  }

  loadIsland(id) {
    const config = ISLANDS[id];
    if (!config || this.currentIslandId === id) return;
    if (this.islandGroup) {
      this.scene.remove(this.islandGroup);
      this.islandGroup.traverse(object => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          for (const material of Array.isArray(object.material) ? object.material : [object.material]) material.dispose();
        }
      });
    }
    this.currentIslandId = id;
    this.islandGroup = this.buildIsland(config);
    this.scene.add(this.islandGroup);
    this.scene.background.setHex(config.theme.sky);
    this.scene.fog.color.setHex(config.theme.fog);
    this.scene.fog.near = config.theme.fogNear;
    this.scene.fog.far = config.theme.fogFar;
    this.player.position.set(0, 0, config.spawnRadius);
    this.player.rotation.y = Math.PI;
    this.bosses.enterRegion(id);

    const label = document.querySelector('#island-name');
    if (label) label.textContent = config.emoji + ' ' + config.name;
    this.updateBossLabel();
    this.render();
  }

  updateBossLabel() {
    const label = document.querySelector('#boss-status');
    if (!label) return;
    const boss = this.bosses.activeBoss;
    label.textContent = boss ? `Chefe da região: ${boss.name} · ${boss.hp}/${boss.maxHp} HP` : 'Chefe desta região já derrotado';
  }

  async start() {
    if (this.running) return;
    this.running = true;
    this.clock.start();
    this.loop();
  }

  loop() {
    if (!this.running) return;
    requestAnimationFrame(() => this.loop());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const movingForward = this.keys.has('KeyW');
    const movingBackward = this.keys.has('KeyS');
    const movingLeft = this.keys.has('KeyA');
    const movingRight = this.keys.has('KeyD');
    const moving = movingForward || movingBackward || movingLeft || movingRight;
    const running = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    const speed = (running ? 15 : 9.5) * dt;
    const direction = new THREE.Vector3(
      Number(movingRight) - Number(movingLeft),
      0,
      Number(movingBackward) - Number(movingForward)
    );
    if (direction.lengthSq() > 0) {
      direction.normalize();
      this.player.position.addScaledVector(direction, speed);
      this.player.rotation.y = Math.atan2(direction.x, direction.z);
    }
    this.playerMotion.mode = moving ? (running ? 'run' : 'walk') : 'idle';
    this.playerMotion.speed = moving ? (running ? 15 : 9.5) : 0;
    animateCharacterRig(this.playerRig, this.clock.elapsedTime, dt, this.playerMotion);
    const target = new THREE.Vector3(this.player.position.x, 8, this.player.position.z + 13);
    this.camera.position.lerp(target, 1 - Math.exp(-5 * dt));
    this.camera.lookAt(this.player.position.x, 1, this.player.position.z);
    this.renderer.render(this.scene, this.camera);
  }

  render() { this.renderer.render(this.scene, this.camera); }

  resize() {
    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.render();
  }
}
