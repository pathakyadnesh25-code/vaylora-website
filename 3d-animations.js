
/* ============================================================
   VAYLORA — PREMIUM 3D ANIMATION ENGINE
   Version: 1.0
   File: 3d-animations.js

   FEATURES:
   1. Procedural 3D T-shirt model
   2. Floating clothing animation
   3. Metallic gold rings
   4. Interactive mouse / touch rotation
   5. Scroll-controlled movement
   6. Responsive WebGL rendering
   7. Dynamic Three.js loading
   8. Reduced-motion support

   TARGETS:
   #hero3D
   #product3D
   [data-vaylora-3d="hero"]
   [data-vaylora-3d="product"]
   [data-vaylora-3d="showcase"]

   IMPORTANT:
   Procedural clothing is a stylized 3D model.
   Photorealistic apparel requires actual GLB/GLTF assets.
============================================================ */

"use strict";

(function () {

  if (window.VAYLORA3D) return;

  const CONFIG = {
    threeURL:
      "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",

    gold: 0xc6a675,
    cream: 0xe9dfcf,
    black: 0x191817,

    pixelRatio: 1.7,
    rotationSpeed: 0.003,
    floatSpeed: 0.0015,

    enableScroll: true,
    enableInteraction: true
  };

  const STATE = {
    THREE: null,
    scenes: [],
    ready: false,
    failed: false,
    animationStarted: false,
    scrollProgress: 0,
    pointerX: 0,
    pointerY: 0
  };

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* =========================================================
     LOAD THREE.JS
  ========================================================= */

  function loadThree() {

    return new Promise((resolve, reject) => {

      if (window.THREE) {
        resolve(window.THREE);
        return;
      }

      const existing = document.querySelector(
        'script[data-vaylora-three]'
      );

      if (existing) {

        existing.addEventListener("load", () => {
          if (window.THREE) resolve(window.THREE);
          else reject(new Error("Three.js unavailable"));
        }, { once: true });

        existing.addEventListener("error", reject, { once: true });

        return;
      }

      const script = document.createElement("script");

      script.src = CONFIG.threeURL;
      script.async = true;
      script.dataset.vayloraThree = "true";

      script.onload = () => {
        if (window.THREE) resolve(window.THREE);
        else reject(new Error("Three.js failed to initialize"));
      };

      script.onerror = () => {
        reject(new Error("Unable to load Three.js"));
      };

      document.head.appendChild(script);

    });
  }

  /* =========================================================
     INJECT ENGINE STYLES
  ========================================================= */

  function injectStyles() {

    if (document.getElementById("vaylora3dStyles")) return;

    const style = document.createElement("style");

    style.id = "vaylora3dStyles";

    style.textContent = `
      .vaylora-3d-container {
        position: relative;
        overflow: hidden;
        isolation: isolate;
        width: 100%;
        min-height: 320px;
        background: transparent;
      }

      .vaylora-3d-container canvas {
        display: block;
        width: 100%;
        height: 100%;
        outline: none;
        touch-action: pan-y;
      }

      .vaylora-3d-container.vaylora-3d-active {
        perspective: 1000px;
      }

      .vaylora-3d-fallback {
        display: grid;
        place-items: center;
        min-height: 240px;
        color: #b99a65;
        font-family: sans-serif;
        text-align: center;
        padding: 20px;
      }

      @media (max-width: 600px) {
        .vaylora-3d-container {
          min-height: 260px;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .vaylora-3d-container canvas {
          animation: none !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* =========================================================
     MATERIALS
  ========================================================= */

  function createMaterial(THREE, color) {

    return new THREE.MeshStandardMaterial({
      color: color,
      metalness: 0.28,
      roughness: 0.48,
      side: THREE.DoubleSide
    });

  }

  /* =========================================================
     PROCEDURAL 3D T-SHIRT MODEL
  ========================================================= */

  function createTShirt(THREE, color) {

    const group = new THREE.Group();

    const shape = new THREE.Shape();

    // Neck
    shape.moveTo(-0.35, 1.15);

    // Left shoulder and sleeve
    shape.lineTo(-0.78, 1.48);
    shape.lineTo(-1.48, 0.85);
    shape.lineTo(-1.05, 0.35);
    shape.lineTo(-0.82, 0.53);

    // Body left
    shape.lineTo(-0.82, -1.35);

    // Bottom
    shape.quadraticCurveTo(0, -1.48, 0.82, -1.35);

    // Body right
    shape.lineTo(0.82, 0.53);

    // Right sleeve
    shape.lineTo(1.05, 0.35);
    shape.lineTo(1.48, 0.85);
    shape.lineTo(0.78, 1.48);

    // Right shoulder
    shape.lineTo(0.35, 1.15);

    // Neckline
    shape.quadraticCurveTo(0, 0.63, -0.35, 1.15);

    shape.closePath();

    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.13,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.045,
      bevelThickness: 0.045,
      curveSegments: 16
    });

    geometry.computeVertexNormals();

    const shirt = new THREE.Mesh(
      geometry,
      createMaterial(THREE, color || CONFIG.cream)
    );

    shirt.position.z = -0.065;

    group.add(shirt);

    // Neck opening
    const neckGeometry = new THREE.TorusGeometry(
      0.30,
      0.055,
      12,
      48,
      Math.PI
    );

    const neck = new THREE.Mesh(
      neckGeometry,
      new THREE.MeshStandardMaterial({
        color: CONFIG.gold,
        metalness: 0.65,
        roughness: 0.35
      })
    );

    neck.rotation.z = Math.PI;
    neck.position.set(0, 1.12, 0.15);

    group.add(neck);

    // Minimal premium chest emblem
    const emblemGeometry = new THREE.CircleGeometry(0.085, 32);

    const emblem = new THREE.Mesh(
      emblemGeometry,
      new THREE.MeshStandardMaterial({
        color: CONFIG.gold,
        metalness: 0.8,
        roughness: 0.3
      })
    );

    emblem.position.set(0.35, 0.45, 0.19);

    group.add(emblem);

    // Decorative seam lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: CONFIG.gold,
      transparent: true,
      opacity: 0.55
    });

    const seamPoints = [
      new THREE.Vector3(-0.78, -1.20, 0.18),
      new THREE.Vector3(0, -1.27, 0.18),
      new THREE.Vector3(0.78, -1.20, 0.18)
    ];

    const seamGeometry = new THREE.BufferGeometry()
      .setFromPoints(seamPoints);

    const seam = new THREE.Line(seamGeometry, lineMaterial);

    group.add(seam);

    return group;
  }

  /* =========================================================
     GOLD ORBIT RINGS
  ========================================================= */

  function createRings(THREE) {

    const group = new THREE.Group();

    const ringMaterial = new THREE.MeshStandardMaterial({
      color: CONFIG.gold,
      metalness: 0.95,
      roughness: 0.2,
      transparent: true,
      opacity: 0.65
    });

    for (let i = 0; i < 3; i++) {

      const geometry = new THREE.TorusGeometry(
        2.05 + i * 0.12,
        0.009,
        8,
        120
      );

      const ring = new THREE.Mesh(geometry, ringMaterial);

      ring.rotation.x = 0.6 + i * 0.55;
      ring.rotation.y = i * 0.45;

      group.add(ring);
    }

    return group;
  }

  /* =========================================================
     PARTICLE FIELD
  ========================================================= */

  function createParticles(THREE) {

    const count = 90;

    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {

      positions[i * 3] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;

    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
      color: CONFIG.gold,
      size: 0.025,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true
    });

    return new THREE.Points(geometry, material);
  }

  /* =========================================================
     LIGHTING
  ========================================================= */

  function addLighting(THREE, scene) {

    scene.add(
      new THREE.AmbientLight(0xffffff, 1.15)
    );

    const mainLight = new THREE.DirectionalLight(
      0xffe0b2,
      2.5
    );

    mainLight.position.set(4, 5, 6);

    scene.add(mainLight);

    const fillLight = new THREE.PointLight(
      0xc6a675,
      2.5,
      15
    );

    fillLight.position.set(-4, 1, 4);

    scene.add(fillLight);

    const backLight = new THREE.PointLight(
      0xffffff,
      1.5,
      12
    );

    backLight.position.set(0, -3, -3);

    scene.add(backLight);
  }

  /* =========================================================
     CREATE 3D SCENE
  ========================================================= */

  function createScene(container, type) {

    const THREE = STATE.THREE;

    if (!container || container.dataset.vaylora3dInitialized) {
      return null;
    }

    container.dataset.vaylora3dInitialized = "true";

    container.classList.add("vaylora-3d-container");

    let renderer;

    try {

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });

    } catch (error) {

      showFallback(container);
      return null;

    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, CONFIG.pixelRatio)
    );

    renderer.setClearColor(0x000000, 0);

    if ("outputEncoding" in renderer) {
      renderer.outputEncoding = THREE.sRGBEncoding;
    }

    container.appendChild(renderer.domElement);

    renderer.domElement.setAttribute(
      "aria-label",
      "Interactive VAYLORA 3D clothing presentation"
    );

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      1,
      0.1,
      100
    );

    camera.position.set(0, 0, 7);

    const mainGroup = new THREE.Group();

    scene.add(mainGroup);

    const color =
      container.dataset.color
        ? Number(container.dataset.color.replace("#", "0x"))
        : type === "product"
          ? CONFIG.black
          : CONFIG.cream;

    const shirt = createTShirt(THREE, color);

    mainGroup.add(shirt);

    const rings = createRings(THREE);

    mainGroup.add(rings);

    const particles = createParticles(THREE);

    scene.add(particles);

    addLighting(THREE, scene);

    const state = {
      container,
      type,
      renderer,
      scene,
      camera,
      mainGroup,
      shirt,
      rings,
      particles,
      frame: Math.random() * 100,
      targetX: 0,
      targetY: 0,
      currentX: 0,
      currentY: 0,
      scroll: 0,
      visible: true,
      dragging: false,
      lastPointerX: 0,
      lastPointerY: 0,
      observer: null
    };

    STATE.scenes.push(state);

    resizeScene(state);

    setupSceneInteraction(state);
    setupSceneVisibility(state);

    container.classList.add("vaylora-3d-active");

    return state;
  }

  /* =========================================================
     RESPONSIVE RESIZING
  ========================================================= */

  function resizeScene(state) {

    const width = state.container.clientWidth || 400;
    const height = state.container.clientHeight || 400;

    state.renderer.setSize(width, height, false);

    state.camera.aspect = width / height;

    state.camera.updateProjectionMatrix();

  }

  /* =========================================================
     MOUSE AND TOUCH INTERACTION
  ========================================================= */

  function setupSceneInteraction(state) {

    if (!CONFIG.enableInteraction) return;

    const canvas = state.renderer.domElement;

    canvas.addEventListener("pointerdown", event => {

      state.dragging = true;

      state.lastPointerX = event.clientX;
      state.lastPointerY = event.clientY;

      canvas.setPointerCapture?.(event.pointerId);

    });

    canvas.addEventListener("pointermove", event => {

      if (!state.dragging) return;

      const dx = event.clientX - state.lastPointerX;
      const dy = event.clientY - state.lastPointerY;

      state.targetY += dx * 0.008;
      state.targetX += dy * 0.008;

      state.lastPointerX = event.clientX;
      state.lastPointerY = event.clientY;

    });

    const stopDragging = () => {
      state.dragging = false;
    };

    canvas.addEventListener("pointerup", stopDragging);
    canvas.addEventListener("pointercancel", stopDragging);
    canvas.addEventListener("lostpointercapture", stopDragging);

    canvas.addEventListener("pointerleave", () => {
      if (eventPointerIsTouch(canvas)) return;
      stopDragging();
    });

  }

  function eventPointerIsTouch(canvas) {
    return false;
  }

  /* =========================================================
     VISIBILITY OPTIMIZATION
  ========================================================= */

  function setupSceneVisibility(state) {

    if (!("IntersectionObserver" in window)) return;

    state.observer = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        state.visible = entry.isIntersecting;

      });

    }, {
      rootMargin: "150px"
    });

    state.observer.observe(state.container);

  }

  /* =========================================================
     SCROLL PROGRESS
  ========================================================= */

  function updateScroll() {

    if (!CONFIG.enableScroll) return;

    const viewportHeight = window.innerHeight || 1;

    STATE.scenes.forEach(state => {

      const rect = state.container.getBoundingClientRect();

      const progress = (
        viewportHeight - rect.top
      ) / (
        viewportHeight + rect.height
      );

      state.scroll = Math.max(
        0,
        Math.min(1, progress)
      );

    });

  }

  /* =========================================================
     ANIMATION LOOP
  ========================================================= */

  function animate() {

    requestAnimationFrame(animate);

    if (!STATE.ready || document.hidden) return;

    STATE.scenes.forEach(state => {

      if (!state.visible) return;

      const {
        mainGroup,
        shirt,
        rings,
        particles,
        renderer,
        scene,
        camera
      } = state;

      state.frame += 1;

      if (!reducedMotion && !state.dragging) {

        state.targetY += CONFIG.rotationSpeed;

      }

      // Smooth mouse / touch rotation
      state.currentX += (
        state.targetX - state.currentX
      ) * 0.055;

      state.currentY += (
        state.targetY - state.currentY
      ) * 0.055;

      // Scroll-controlled movement
      const scrollRotation = state.scroll * Math.PI * 0.55;

      mainGroup.rotation.y =
        state.currentY + scrollRotation;

      mainGroup.rotation.x =
        state.currentX;

      if (!reducedMotion) {

        // Floating effect
        mainGroup.position.y =
          Math.sin(state.frame * CONFIG.floatSpeed) * 0.12;

        // Clothing tilt
        shirt.rotation.z =
          Math.sin(state.frame * 0.002) * 0.035;

        // Ring animation
        rings.rotation.y += 0.0018;
        rings.rotation.x += 0.0007;

        // Subtle particles
        particles.rotation.y += 0.0005;

      }

      // Scroll camera movement
      camera.position.y =
        -state.scroll * 0.3;

      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);

    });

  }

  /* =========================================================
     FIND ANIMATION CONTAINERS
  ========================================================= */

  function findContainers() {

    const selectors = [
      "#hero3D",
      "#product3D",
      '[data-vaylora-3d="hero"]',
      '[data-vaylora-3d="product"]',
      '[data-vaylora-3d="showcase"]'
    ];

    const unique = new Set();

    selectors.forEach(selector => {

      document.querySelectorAll(selector).forEach(element => {
        unique.add(element);
      });

    });

    return [...unique];

  }

  /* =========================================================
     FALLBACK
  ========================================================= */

  function showFallback(container) {

    container.classList.add("vaylora-3d-container");

    const fallback = document.createElement("div");

    fallback.className = "vaylora-3d-fallback";

    fallback.textContent =
      "VAYLORA — WEAR YOUR WORLD.";

    container.appendChild(fallback);

  }

  /* =========================================================
     RESIZE OBSERVER
  ========================================================= */

  function setupResize() {

    if ("ResizeObserver" in window) {

      const observer = new ResizeObserver(() => {

        STATE.scenes.forEach(resizeScene);

      });

      STATE.scenes.forEach(state => {
        observer.observe(state.container);
      });

    } else {

      window.addEventListener("resize", () => {

        STATE.scenes.forEach(resizeScene);

      });

    }

  }

  /* =========================================================
     INITIALIZE ENGINE
  ========================================================= */

  async function init() {

    if (STATE.ready || STATE.failed) return;

    injectStyles();

    try {

      STATE.THREE = await loadThree();

      const containers = findContainers();

      if (!containers.length) {

        console.info(
          "VAYLORA 3D: No animation containers found. Add #hero3D or data-vaylora-3d."
        );

        return;

      }

      containers.forEach(container => {

        const type =
          container.dataset.vaylora3d ||
          (container.id === "product3D" ? "product" : "hero");

        createScene(container, type);

      });

      STATE.ready = true;

      setupResize();
      updateScroll();

      if (!STATE.animationStarted) {

        STATE.animationStarted = true;

        animate();

      }

      console.info(
        "VAYLORA 3D Engine initialized:",
        STATE.scenes.length,
        "scene(s)"
      );

    } catch (error) {

      STATE.failed = true;

      console.error("VAYLORA 3D Engine error:", error);

      findContainers().forEach(showFallback);

    }

  }

  /* =========================================================
     PUBLIC API
  ========================================================= */

  window.VAYLORA3D = {

    init,

    refresh() {

      STATE.scenes.forEach(state => {
        state.observer?.disconnect();
        state.renderer.dispose();
        state.container.dataset.vaylora3dInitialized = "";
        state.container.innerHTML = "";
      });

      STATE.scenes = [];
      STATE.ready = false;
      STATE.failed = false;

      init();

    },

    getStatus() {

      return {
        ready: STATE.ready,
        scenes: STATE.scenes.length,
        threeLoaded: Boolean(STATE.THREE)
      };

    }

  };

  /* =========================================================
     GLOBAL EVENTS
  ========================================================= */

  window.addEventListener("scroll", updateScroll, {
    passive: true
  });

  document.addEventListener("visibilitychange", () => {

    if (!document.hidden) updateScroll();

  });

  /* =========================================================
     START
  ========================================================= */

  if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", init, {
      once: true
    });

  } else {

    init();

  }

})();
