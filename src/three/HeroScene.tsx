import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HERO_FALLBACK_IMG = '/src/assets/images/eswar_sculpture_hero_1798145247403.jpg';

const _targetPos = new THREE.Vector3();
const _dummy = new THREE.Object3D();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

function hasWebGlSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#8b8d92';
    ctx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y++) {
      const lum = 110 + Math.sin(y * 0.25) * 18 + (Math.random() - 0.5) * 32;
      ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
      ctx.fillRect(0, y, size, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

interface HeroSceneProps {
  className?: string;
}

export default function HeroScene({ className = '' }: HeroSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (!hasWebGlSupport()) {
      setWebglFailed(true);
      return;
    }

    const isSoftwareGl = detectSoftwareGl();
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    );
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    const handleContextRestored = () => {
      setWebglFailed(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x08090a);
    scene.fog = new THREE.FogExp2(0x08090a, 0.042);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.25, isMobile ? 10.6 : 8.4);

    // Procedural studio reflections via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Balanced 3-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xc9d2e0, 0x16171a, 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf6ede0, 2.2);
    keyLight.position.set(6, 7, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 25;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdce3ec, 1.55);
    rimLight.position.set(-7, -3, -5);
    scene.add(rimLight);

    const accentFill = new THREE.PointLight(0xefe6d8, 8, 18, 2);
    accentFill.position.set(2.5, -2.2, 4.0);
    scene.add(accentFill);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xf3f3f1, 3.0, 5.5, 1.6);
      softbox.position.set(-4.2, 3.8, 3.5);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Shared procedural textures & PBR materials
    const brushTex = createBrushedMetalTexture();
    brushTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

    const darkTitanium = new THREE.MeshPhysicalMaterial({
      color: 0x3b3e45,
      metalness: 0.96,
      roughness: 0.24,
      roughnessMap: brushTex,
      anisotropy: 0.75,
      clearcoat: 0.35,
      clearcoatRoughness: 0.22
    });

    const satinChampagne = new THREE.MeshPhysicalMaterial({
      color: 0xc2b9aa,
      metalness: 0.92,
      roughness: 0.28,
      roughnessMap: brushTex,
      anisotropy: 0.6
    });

    const matteObsidian = new THREE.MeshStandardMaterial({
      color: 0x16181c,
      metalness: 0.32,
      roughness: 0.68
    });

    const smokedGlass = new THREE.MeshPhysicalMaterial({
      color: 0x262930,
      metalness: 0.08,
      roughness: 0.08,
      transmission: isSoftwareGl ? 0 : 0.86,
      transparent: true,
      opacity: isSoftwareGl ? 0.52 : 1,
      ior: 1.56,
      thickness: 1.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      depthWrite: isSoftwareGl
    });

    const fineWireMat = new THREE.MeshBasicMaterial({
      color: 0xf3f3f1,
      wireframe: true,
      transparent: true,
      opacity: 0.14
    });

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const registerGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometriesToDispose.push(g);
      return g;
    };

    // Composite kinetic astrolabe sculpture assembly
    const sculpture = new THREE.Group();
    sculpture.position.set(isMobile ? 0 : 1.55, isMobile ? 0.15 : 0.08, 0);
    scene.add(sculpture);

    // 1. Outer architectural gimbal ring + beveled flange
    const outerGroup = new THREE.Group();
    sculpture.add(outerGroup);

    const outerTorusGeo = registerGeo(new THREE.TorusGeometry(2.35, 0.065, 24, 128));
    outerGroup.add(new THREE.Mesh(outerTorusGeo, darkTitanium));

    const outerHairlineGeo = registerGeo(new THREE.TorusGeometry(2.48, 0.012, 12, 128));
    outerGroup.add(new THREE.Mesh(outerHairlineGeo, satinChampagne));

    // Precision radial calibration ticks using InstancedMesh
    const tickCount = 72;
    const tickGeo = registerGeo(new THREE.BoxGeometry(0.014, 0.095, 0.025));
    const ticks = new THREE.InstancedMesh(tickGeo, satinChampagne, tickCount);
    for (let i = 0; i < tickCount; i++) {
      const angle = (i / tickCount) * Math.PI * 2;
      const major = i % 6 === 0;
      _dummy.position.set(Math.cos(angle) * 2.24, Math.sin(angle) * 2.24, 0);
      _dummy.rotation.set(0, 0, angle + Math.PI / 2);
      _dummy.scale.set(major ? 1.6 : 0.85, major ? 1.55 : 0.65, major ? 1.4 : 0.9);
      _dummy.updateMatrix();
      ticks.setMatrixAt(i, _dummy.matrix);
    }
    ticks.instanceMatrix.needsUpdate = true;
    ticks.computeBoundingSphere();
    outerGroup.add(ticks);

    // Cardinal trunnion collars
    const collarGeo = registerGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.28, 24));
    const collarPositions: [number, number, number][] = [
      [0, 2.35, 0],
      [0, -2.35, 0],
      [2.35, 0, 0],
      [-2.35, 0, 0]
    ];
    collarPositions.forEach(([x, y, z], idx) => {
      const collar = new THREE.Mesh(collarGeo, matteObsidian);
      collar.position.set(x, y, z);
      if (idx >= 2) collar.rotation.z = Math.PI / 2;
      outerGroup.add(collar);
    });

    // 2. Counter-angled middle gimbal frame
    const midGroup = new THREE.Group();
    midGroup.rotation.set(0.45, 0.35, 0.12);
    sculpture.add(midGroup);

    const midTorusGeo = registerGeo(new THREE.TorusGeometry(1.78, 0.052, 20, 112));
    midGroup.add(new THREE.Mesh(midTorusGeo, matteObsidian));

    const midTrimGeo = registerGeo(new THREE.TorusGeometry(1.72, 0.018, 12, 96));
    midGroup.add(new THREE.Mesh(midTrimGeo, satinChampagne));

    // Precision architectural curved meridian struts
    const arcCurve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.78, 0, 0),
      new THREE.Vector3(-1.1, 0.78, 0.55),
      new THREE.Vector3(0, 1.05, 0.72),
      new THREE.Vector3(1.1, 0.78, 0.55),
      new THREE.Vector3(1.78, 0, 0)
    ]);
    const strutGeo = registerGeo(new THREE.TubeGeometry(arcCurve1, 48, 0.018, 10, false));
    midGroup.add(new THREE.Mesh(strutGeo, darkTitanium));

    const arc2 = new THREE.Mesh(strutGeo, darkTitanium);
    arc2.rotation.x = Math.PI;
    midGroup.add(arc2);

    // 3. Inner machined prism array / sculptural vanes
    const innerRingGroup = new THREE.Group();
    innerRingGroup.rotation.set(-0.32, 0.6, 0.5);
    sculpture.add(innerRingGroup);

    const innerRingGeo = registerGeo(new THREE.TorusGeometry(1.22, 0.032, 16, 96));
    innerRingGroup.add(new THREE.Mesh(innerRingGeo, darkTitanium));

    const vaneShape = new THREE.Shape();
    vaneShape.moveTo(-0.08, 0);
    vaneShape.lineTo(0.08, 0);
    vaneShape.lineTo(0.04, 0.42);
    vaneShape.lineTo(-0.04, 0.42);
    vaneShape.closePath();

    const vaneGeo = registerGeo(
      new THREE.ExtrudeGeometry(vaneShape, {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelSize: 0.008,
        bevelSegments: 2
      })
    );
    vaneGeo.center();

    const vaneCount = 12;
    const vanes = new THREE.InstancedMesh(vaneGeo, satinChampagne, vaneCount);
    for (let i = 0; i < vaneCount; i++) {
      const a = (i / vaneCount) * Math.PI * 2;
      _dummy.position.set(Math.cos(a) * 1.22, Math.sin(a) * 1.22, 0);
      _dummy.rotation.set(0.35, 0, a + Math.PI / 2);
      _dummy.scale.set(1, i % 2 === 0 ? 1.12 : 0.78, 1);
      _dummy.updateMatrix();
      vanes.setMatrixAt(i, _dummy.matrix);
    }
    vanes.instanceMatrix.needsUpdate = true;
    vanes.computeBoundingSphere();
    innerRingGroup.add(vanes);

    // 4. Central smoked optical glass monolith core + inner metallic skeleton
    const coreGroup = new THREE.Group();
    sculpture.add(coreGroup);

    const glassCoreGeo = registerGeo(new THREE.OctahedronGeometry(0.76, 0));
    const glassCore = new THREE.Mesh(glassCoreGeo, smokedGlass);
    glassCore.renderOrder = 2;
    coreGroup.add(glassCore);

    const innerLatticeGeo = registerGeo(new THREE.IcosahedronGeometry(0.5, 1));
    coreGroup.add(new THREE.Mesh(innerLatticeGeo, fineWireMat));

    const nucleusGeo = registerGeo(new THREE.OctahedronGeometry(0.24, 0));
    coreGroup.add(new THREE.Mesh(nucleusGeo, satinChampagne));

    // Orbiting satellite needles
    const satelliteGeo = registerGeo(new THREE.CylinderGeometry(0.01, 0.01, 0.56, 8));
    const satellite1 = new THREE.Mesh(satelliteGeo, satinChampagne);
    satellite1.position.set(2.95, 0.85, -0.4);
    satellite1.rotation.z = 0.6;
    sculpture.add(satellite1);

    const satellite2 = new THREE.Mesh(satelliteGeo, darkTitanium);
    satellite2.position.set(-2.75, -0.95, 0.35);
    satellite2.rotation.z = -0.5;
    sculpture.add(satellite2);

    // Controlled dust particle field
    const particleCount = isMobile ? 160 : 340;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 3.2 + Math.random() * 8.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      pPositions[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    const particleGeo = registerGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xd9d8d3,
      size: 0.026,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Smooth pointer & scroll tracking
    let pointerX = 0;
    let pointerY = 0;
    let scrollProgress = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      const heroH = window.innerHeight || 900;
      scrollProgress = Math.min(Math.max(window.scrollY / (heroH * 1.4), 0), 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 6);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 6);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    };

    const renderFrame = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!reducedMotion) {
        elapsed += dt;
        outerGroup.rotation.y = elapsed * 0.11;
        outerGroup.rotation.x = Math.sin(elapsed * 0.18) * 0.12 + 0.18;

        midGroup.rotation.x = 0.45 + elapsed * 0.16;
        midGroup.rotation.z = 0.12 - elapsed * 0.09;

        innerRingGroup.rotation.y = 0.6 - elapsed * 0.24;
        innerRingGroup.rotation.z = 0.5 + Math.sin(elapsed * 0.28) * 0.18;

        coreGroup.rotation.y = elapsed * 0.28;
        coreGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.15;

        particles.rotation.y = elapsed * 0.015;
      }

      // Smooth damped pointer parallax & scroll-linked camera transition
      const mobileNow = window.innerWidth < 768;
      const baseX = mobileNow ? 0 : 1.55 - scrollProgress * 1.1;
      const baseY = (mobileNow ? 0.15 : 0.08) + scrollProgress * 0.65;
      sculpture.position.x = THREE.MathUtils.damp(sculpture.position.x, baseX, 3.2, dt);
      sculpture.position.y = THREE.MathUtils.damp(sculpture.position.y, baseY, 3.2, dt);

      const targetCamX = pointerX * 0.55;
      const targetCamY = 0.25 + pointerY * 0.35 - scrollProgress * 0.9;
      const targetCamZ = (mobileNow ? 10.6 : 8.4) - scrollProgress * 3.1;
      _targetPos.set(targetCamX, targetCamY, Math.max(4.6, targetCamZ));

      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 2.8, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 2.8, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 2.8, dt);
      camera.lookAt(
        THREE.MathUtils.damp(0, mobileNow ? 0 : 0.4 - scrollProgress * 0.4, 2.5, dt),
        0,
        0
      );

      renderer.render(scene, camera);

      if (reducedMotion) return;
      if (isSoftwareGl) {
        afterDraw(() => renderFrame(performance.now()));
      } else {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      geometriesToDispose.forEach((g) => g.dispose());
      darkTitanium.dispose();
      satinChampagne.dispose();
      matteObsidian.dispose();
      smokedGlass.dispose();
      fineWireMat.dispose();
      particleMat.dispose();
      brushTex.dispose();
      envTarget.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (webglFailed) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#08090A] ${className}`}>
        <img
          src={HERO_FALLBACK_IMG}
          alt="Sculptural titanium and smoked glass astrolabe centerpiece"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#08090A] via-[#08090A]/70 to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full overflow-hidden bg-[#08090A] ${className}`}
    />
  );
}
