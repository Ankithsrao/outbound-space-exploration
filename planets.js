// Rotating 3D planets, drawn with three.js. Surfaces are generated in code.
(function () {
  if (!window.THREE) return; // keep the flat planets if the library fails

  const hero = document.querySelector('section[data-name="Earth"]');
  const orb = hero.querySelector('.hero-orbit') || document.createElement('div');
  if (!orb.classList.contains('hero-orbit')) {
    orb.className = 'orb';
    hero.append(orb);
  }

  // Smooth 3D noise, so textures wrap around the sphere without a seam.
  const hash = (x, y, z) => {
    const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const mix = (a, b, t) => a + (b - a) * t;
  function noise(x, y, z) {
    const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
    const [u, v, w] = [x - X, y - Y, z - Z].map((t) => t * t * (3 - 2 * t));
    const at = (i, j, k) => hash(X + i, Y + j, Z + k);
    const face = (k) =>
      mix(mix(at(0, 0, k), at(1, 0, k), u), mix(at(0, 1, k), at(1, 1, k), u), v);
    return mix(face(0), face(1), w);
  }
  const fractal = (x, y, z) =>
    [1, 2, 4, 8, 16].reduce((sum, f) => sum + noise(x * f, y * f, z * f) / f, 0) / 1.94;

  // Each function returns [red, green, blue] for a point on the unit sphere.
  const shade = (rgb, k) => rgb.map((c) => c * k);
  const surfaces = {
    Earth: (x, y, z, n) => {
      if (Math.abs(y) > 0.9) return [235, 240, 250];
      if (fractal(x * 4 + 9, y * 4, z * 4) > 0.62) return [240, 244, 255];
      return n > 0.53 ? shade([80, 140, 70], n * 1.6) : shade([30, 90, 180], 0.6 + n);
    },
    'The Moon': (x, y, z, n) => shade([190, 190, 195], 0.35 + n * n * 2),
    Mars: (x, y, z, n) =>
      Math.abs(y) > 0.93 ? [245, 235, 230] : shade([215, 105, 60], 0.3 + n * 1.35),
    Jupiter: (x, y, z, n) => {
      const band = Math.sin(y * 22 + n * 5) * 0.5 + 0.5;
      const spot = Math.hypot((x - 0.35) / 2, y + 0.35) < 0.1 && z > 0;
      return spot ? [180, 75, 50] : [mix(175, 240, band), mix(115, 220, band), mix(80, 190, band)];
    },
    'Proxima Centauri': (x, y, z, n) => [255, 40 + n * n * 250, n * 60],
  };

  function texture(paint) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(512, 256);
    for (let j = 0; j < 256; j++) {
      const lat = (j / 256) * Math.PI;
      for (let i = 0; i < 512; i++) {
        const lon = (i / 512) * Math.PI * 2;
        const x = -Math.cos(lon) * Math.sin(lat);
        const y = Math.cos(lat);
        const z = Math.sin(lon) * Math.sin(lat);
        const rgb = paint(x, y, z, fractal(x * 3, y * 3, z * 3));
        image.data.set([...rgb, 255], (j * 512 + i) * 4);
      }
    }
    ctx.putImageData(image, 0, 0);
    return new THREE.CanvasTexture(canvas);
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const textureLoader = new THREE.TextureLoader();
  const photoMaps = {
    Earth: 'images/earth-enhanced.webp',
    'The Moon': 'images/moon-enhanced.webp',
  };
  const photos = {};
  Object.entries(photoMaps).forEach(([name, source]) => {
    photos[name] = textureLoader.load(source, (texture) => {
      texture.encoding = THREE.sRGBEncoding;
      texture.anisotropy = 8;
      texture.needsUpdate = true;
    });
  });

  // High-detail, draggable 360 degree Earth in the hero.
  if (orb.classList.contains('hero-orbit')) {
    let heroRenderer;
    try {
      heroRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch (error) {
      heroRenderer = null;
    }
    if (heroRenderer) {
      heroRenderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      heroRenderer.outputEncoding = THREE.sRGBEncoding;
      heroRenderer.toneMapping = THREE.ACESFilmicToneMapping;
      heroRenderer.toneMappingExposure = 1.12;
      heroRenderer.setSize(600, 600, false);
      heroRenderer.domElement.setAttribute('aria-label', '360 degree Earth globe. Drag to rotate.');
      heroRenderer.domElement.setAttribute('role', 'img');
      heroRenderer.domElement.style.opacity = '0';
      heroRenderer.domElement.style.transition = 'opacity .8s ease';
      orb.append(heroRenderer.domElement);

      const heroScene = new THREE.Scene();
      const heroCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 10);
      heroCamera.position.z = 3.75;
      const earth = new THREE.Mesh(
        new THREE.SphereGeometry(1, 128, 96),
        new THREE.MeshLambertMaterial({ map: photos.Earth })
      );
      earth.rotation.set(-0.12, -0.5, 0);
      const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.035, 128, 96),
        new THREE.MeshBasicMaterial({
          color: 0x70aaff,
          transparent: true,
          opacity: 0.12,
          side: THREE.BackSide,
        })
      );
      const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
      keyLight.position.set(-3, 2, 4);
      heroScene.add(
        earth,
        atmosphere,
        keyLight,
        new THREE.AmbientLight(0x6f82b4, 0.48)
      );

      photos.Earth.addEventListener('load', () => {
        photos.Earth.anisotropy = heroRenderer.capabilities.getMaxAnisotropy();
        heroRenderer.domElement.style.opacity = '1';
      });

      let dragging = false;
      let previousX = 0;
      let previousY = 0;
      const canvas = heroRenderer.domElement;
      canvas.onpointerdown = (event) => {
        dragging = true;
        previousX = event.clientX;
        previousY = event.clientY;
        canvas.setPointerCapture(event.pointerId);
      };
      canvas.onpointermove = (event) => {
        if (!dragging) return;
        earth.rotation.y += (event.clientX - previousX) * 0.008;
        earth.rotation.x = THREE.MathUtils.clamp(
          earth.rotation.x + (event.clientY - previousY) * 0.006,
          -1.1,
          1.1
        );
        previousX = event.clientX;
        previousY = event.clientY;
      };
      canvas.onpointerup = canvas.onpointercancel = () => (dragging = false);

      const heroStill = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let heroVisible = true;
      new IntersectionObserver(([entry]) => {
        heroVisible = entry.isIntersecting;
      }, { rootMargin: '100px' }).observe(orb);
      function renderHero() {
        if (heroVisible) {
          if (!dragging && !heroStill) earth.rotation.y += 0.0022;
          heroRenderer.render(heroScene, heroCamera);
        }
        if (!heroStill) requestAnimationFrame(renderHero);
      }
      renderHero();
    }
  }

  Object.entries(surfaces).forEach(([name, paint]) => {
    const box = document.querySelector(`section[data-name="${name}"] .orb`);
    if (!box) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch (error) {
      return;
    }
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 10);
    camera.position.z = 3.9;
    const isStar = name === 'Proxima Centauri';
    const Material = isStar ? THREE.MeshBasicMaterial : THREE.MeshLambertMaterial;
    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(1, 96, 72),
      new Material({ map: photos[name] || texture(paint) })
    );
    const sun = new THREE.DirectionalLight(0xffffff, 1.2);
    sun.position.set(-3, 1, 2);
    scene.add(planet, sun, new THREE.AmbientLight(0x8890bb, 0.3));

    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(300, 300, false);
    renderer.domElement.style.cssText = 'width:100%;height:100%;cursor:grab;touch-action:pan-y';
    box.style.cssText = 'background:none;box-shadow:none';
    box.append(renderer.domElement);

    let lastX = null;
    const canvas = renderer.domElement;
    canvas.onpointerdown = (e) => {
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    canvas.onpointermove = (e) => {
      if (lastX === null) return;
      planet.rotation.y += (e.clientX - lastX) * 0.01;
      lastX = e.clientX;
      renderer.render(scene, camera);
    };
    canvas.onpointerup = canvas.onpointercancel = () => (lastX = null);

    let planetVisible = true;
    new IntersectionObserver(([entry]) => {
      planetVisible = entry.isIntersecting;
    }, { rootMargin: '150px' }).observe(box);
    (function spin() {
      if (planetVisible) {
        if (!still && lastX === null) planet.rotation.y += 0.003;
        renderer.render(scene, camera);
      }
      if (!still) requestAnimationFrame(spin);
    })();
  });
})();
