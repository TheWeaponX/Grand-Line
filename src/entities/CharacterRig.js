import * as THREE from 'three';

function toon(color) {
  return new THREE.MeshToonMaterial({ color });
}

function outline(mesh, scale = 1.06) {
  const edge = new THREE.Mesh(
    mesh.geometry.clone(),
    new THREE.MeshBasicMaterial({ color: 0x101018, side: THREE.BackSide })
  );
  edge.scale.setScalar(scale);
  edge.raycast = () => {};
  mesh.add(edge);
}

export function createCharacterRig(character) {
  const root = new THREE.Group();
  const colors = character.color;
  const mats = {
    skin: toon(colors.skin),
    shirt: toon(colors.shirt),
    pants: toon(colors.pants),
    hair: toon(colors.hair ?? 0x171717),
    hat: colors.hat ? toon(colors.hat) : null,
    band: colors.band ? toon(colors.band) : null
  };

  const pelvis = new THREE.Group();
  pelvis.position.y = 1.05;
  root.add(pelvis);
  const pelvisMesh = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.28, 0.3), mats.pants);
  pelvisMesh.castShadow = true;
  outline(pelvisMesh, 1.05);
  pelvis.add(pelvisMesh);

  const spine = new THREE.Group();
  spine.position.y = 0.28;
  pelvis.add(spine);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.5, 6, 14), mats.shirt);
  torso.position.y = 0.28;
  torso.castShadow = true;
  outline(torso);
  spine.add(torso);

  const chest = new THREE.Group();
  chest.position.y = 0.6;
  spine.add(chest);
  const neck = new THREE.Group();
  neck.position.y = 0.12;
  chest.add(neck);
  const head = new THREE.Group();
  head.position.y = 0.22;
  neck.add(head);

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.25, 20, 16), mats.skin);
  headMesh.castShadow = true;
  outline(headMesh);
  head.add(headMesh);

  const eyeWhite = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  eyeWhite.position.set(-0.09, 0.04, 0.21);
  eyeWhite.scale.set(1, 1.3, 0.4);
  head.add(eyeWhite);
  const eyeWhiteR = eyeWhite.clone();
  eyeWhiteR.position.x = 0.09;
  head.add(eyeWhiteR);

  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0x080808 }));
  pupil.position.set(-0.09, 0.04, 0.235);
  head.add(pupil);
  const pupilR = pupil.clone();
  pupilR.position.x = 0.09;
  head.add(pupilR);

  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.015, 0.02), new THREE.MeshBasicMaterial({ color: 0x080808 }));
  mouth.position.set(0, -0.09, 0.225);
  head.add(mouth);

  if (character.style === 'hat' && mats.hat) {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.045, 24), mats.hat);
    brim.position.y = 0.2;
    outline(brim, 1.04);
    head.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.22, 16), mats.hat);
    crown.position.y = 0.32;
    outline(crown, 1.05);
    head.add(crown);
    if (mats.band) {
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.06, 16), mats.band);
      band.position.y = 0.22;
      head.add(band);
    }
  } else {
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
      mats.hair
    );
    hair.position.y = -0.02;
    outline(hair, 1.05);
    head.add(hair);
  }

  if (character.style === 'swords') {
    for (let i = 0; i < 3; i++) {
      const sword = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6),
        toon(i === 0 ? 0xffffff : 0x222222)
      );
      sword.position.set(-0.15 + i * 0.15, 0.5, -0.3);
      sword.rotation.set(0.4, 0, 0.15);
      sword.castShadow = true;
      spine.add(sword);
    }
  }

  const buildArm = sign => {
    const shoulder = new THREE.Group();
    shoulder.position.set(sign * 0.34, 0.5, 0);
    chest.add(shoulder);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.3, 4, 8), mats.shirt);
    upper.position.y = -0.2;
    outline(upper, 1.08);
    shoulder.add(upper);
    const elbow = new THREE.Group();
    elbow.position.y = -0.38;
    shoulder.add(elbow);
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.28, 4, 8), mats.skin);
    forearm.position.y = -0.18;
    outline(forearm, 1.08);
    elbow.add(forearm);
    const hand = new THREE.Group();
    hand.position.y = -0.34;
    elbow.add(hand);
    const handMesh = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), mats.skin);
    outline(handMesh, 1.08);
    hand.add(handMesh);
    return { shoulder, elbow, hand };
  };

  const buildLeg = sign => {
    const hip = new THREE.Group();
    hip.position.set(sign * 0.15, -0.1, 0);
    pelvis.add(hip);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.35, 4, 8), mats.pants);
    upper.position.y = -0.24;
    outline(upper, 1.08);
    hip.add(upper);
    const knee = new THREE.Group();
    knee.position.y = -0.46;
    hip.add(knee);
    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.32, 4, 8), mats.skin);
    lower.position.y = -0.2;
    outline(lower, 1.08);
    knee.add(lower);
    const foot = new THREE.Group();
    foot.position.y = -0.38;
    knee.add(foot);
    const footMesh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.28), mats.pants);
    footMesh.position.z = 0.07;
    outline(footMesh);
    foot.add(footMesh);
    return { hip, knee, foot };
  };

  const armL = buildArm(-1);
  const armR = buildArm(1);
  const legL = buildLeg(-1);
  const legR = buildLeg(1);
  armL.shoulder.rotation.z = -0.15;
  armR.shoulder.rotation.z = 0.15;

  return { root, pelvis, spine, chest, neck, head, armL, armR, legL, legR };
}

export function animateCharacterRig(rig, time, delta, state = {}) {
  if (!rig) return;
  const smooth = (current, target, rate = 14) =>
    current + (target - current) * (1 - Math.exp(-rate * delta));
  const target = {
    pelvisY: 1.05, spineX: 0, spineY: 0, chestX: 0,
    armLx: 0, armLz: -0.15, armLe: 0,
    armRx: 0, armRz: 0.15, armRe: 0,
    legLx: 0, legLk: 0, legRx: 0, legRk: 0
  };

  if (state.mode === 'walk' || state.mode === 'run') {
    const running = state.mode === 'run';
    const phase = time * (running ? 11 : 7);
    const amplitude = running ? 0.85 : 0.5;
    const left = Math.sin(phase);
    const right = Math.sin(phase + Math.PI);
    target.legLx = left * amplitude;
    target.legRx = right * amplitude;
    target.legLk = Math.max(0, -left * 0.9);
    target.legRk = Math.max(0, -right * 0.9);
    target.armLx = right * amplitude * 0.7;
    target.armRx = left * amplitude * 0.7;
    target.armLe = -0.2 - Math.max(0, right) * 0.5;
    target.armRe = -0.2 - Math.max(0, left) * 0.5;
    target.pelvisY = 1.05 + Math.abs(left) * 0.05;
    target.spineY = left * 0.12;
    target.spineX = running ? 0.18 : 0.08;
  } else if (state.mode === 'jump') {
    target.legLx = -0.5; target.legRx = 0.3;
    target.legLk = 1; target.legRk = 0.4;
    target.armLx = -0.9; target.armRx = -0.9;
    target.armLz = -0.35; target.armRz = 0.35;
  } else {
    target.pelvisY = 1.05 + Math.sin(time * 2) * 0.015;
    target.armLx = Math.sin(time * 1.5) * 0.05;
    target.armRx = Math.sin(time * 1.5 + 0.4) * 0.05;
  }

  rig.pelvis.position.y = smooth(rig.pelvis.position.y, target.pelvisY);
  rig.spine.rotation.x = smooth(rig.spine.rotation.x, target.spineX);
  rig.spine.rotation.y = smooth(rig.spine.rotation.y, target.spineY);
  rig.chest.rotation.x = smooth(rig.chest.rotation.x, target.chestX);
  rig.armL.shoulder.rotation.x = smooth(rig.armL.shoulder.rotation.x, target.armLx);
  rig.armL.shoulder.rotation.z = smooth(rig.armL.shoulder.rotation.z, target.armLz);
  rig.armR.shoulder.rotation.x = smooth(rig.armR.shoulder.rotation.x, target.armRx);
  rig.armR.shoulder.rotation.z = smooth(rig.armR.shoulder.rotation.z, target.armRz);
  rig.armL.elbow.rotation.x = smooth(rig.armL.elbow.rotation.x, target.armLe);
  rig.armR.elbow.rotation.x = smooth(rig.armR.elbow.rotation.x, target.armRe);
  rig.legL.hip.rotation.x = smooth(rig.legL.hip.rotation.x, target.legLx);
  rig.legR.hip.rotation.x = smooth(rig.legR.hip.rotation.x, target.legRx);
  rig.legL.knee.rotation.x = smooth(rig.legL.knee.rotation.x, target.legLk);
  rig.legR.knee.rotation.x = smooth(rig.legR.knee.rotation.x, target.legRk);
}
