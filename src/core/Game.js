import * as THREE from 'three';
import { ISLANDS } from '../data/islands.js';
import { BossSystem } from '../systems/BossSystem.js';

export class Game {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x8dc7df);
    this.scene.fog = new THREE.Fog(0x8dc7df, 65, 230);
    this.camera = new THREE.PerspectiveCamera(60, 1, 0.1, 600);
    this.camera.position.set(0, 9, 16);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.clock = new THREE.Clock();
    this.keys = new Set();
    this.running = false;
    this.bosses = new BossSystem([
      { id: 'arlong', name: 'Arlong', regionId: 'cocoyashi', maxHp: 900 },
      { id: 'krieg', name: 'Don Krieg', regionId: 'baratie', maxHp: 1400 },
      { id: 'crocodile', name: 'Crocodile', regionId: 'alabasta', maxHp: 2400 },
      { id: 'guardian', name: 'Guardião da Grand Line', regionId: 'grand-line', maxHp: 3200 }
    ]);
    this.onResize = () => this.resize();
    this.onKeyDown = event => this.keys.add(event.code);
    this.onKeyUp = event => this.keys.delete(event.code);
  }

  init() {
    this.scene.add(new THREE.HemisphereLight(0xd8efff, 0x66533c, 2));
    const sun = new THREE.DirectionalLight(0xffedc2, 2.5);
    sun.position.set(-35, 55, 25);
    sun.castShadow = true;
    this.scene.add(sun);

    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(600, 600),
      new THREE.MeshStandardMaterial({ color: 0x167eaa, roughness: 0.7 })
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -1.2;
    this.scene.add(ocean);

    this.buildIsland(ISLANDS[0]);
    this.player = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.55, 1.1, 5, 10),
      new THREE.MeshToonMaterial({ color: 0xd94c3d })
    );
    body.position.y = 1.05;
    body.castShadow = true;
    this.player.add(body);
    this.player.position.set(0, 0, 13);
    this.scene.add(this.player);

    window.addEventListener('resize', this.onResize);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    this.resize();
    this.render();
  }

  buildIsland(config) {
    const island = new THREE.Group();
    const land = new THREE.Mesh(
      new THREE.CylinderGeometry(config.radius, config.radius + 5, 5, 64),
      new THREE.MeshToonMaterial({ color: config.ground })
    );
    land.position.y = -1.7;
    land.receiveShadow = true;
    island.add(land);

    const grass = new THREE.Mesh(
      new THREE.CylinderGeometry(config.radius - 1, config.radius - 1, 0.7, 64),
      new THREE.MeshToonMaterial({ color: 0x65a85d })
    );
    grass.position.y = 0.7;
    grass.receiveShadow = true;
    island.add(grass);

    for (let i = 0; i < 18; i++) {
      const angle = i / 18 * Math.PI * 2;
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.3, 3, 7),
        new THREE.MeshToonMaterial({ color: 0x805735 })
      );
      trunk.position.y = 2;
      const crown = new THREE.Mesh(
        new THREE.SphereGeometry(1.35, 10, 8),
        new THREE.MeshToonMaterial({ color: config.foliage })
      );
      crown.position.y = 3.7;
      tree.add(trunk, crown);
      tree.position.set(Math.cos(angle) * config.radius * 0.72, 0, Math.sin(angle) * config.radius * 0.72);
      island.add(tree);
    }
    this.scene.add(island);
    this.activeIsland = config;
    this.bosses.enterRegion(config.boss);
    const label = document.querySelector('#island-name');
    if (label) label.textContent = config.name;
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
    const speed = 10 * dt;
    if (this.keys.has('KeyW')) this.player.position.z -= speed;
    if (this.keys.has('KeyS')) this.player.position.z += speed;
    if (this.keys.has('KeyA')) this.player.position.x -= speed;
    if (this.keys.has('KeyD')) this.player.position.x += speed;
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
