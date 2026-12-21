// 3D solar system. Sizes, distances and speeds are adjusted so everything is visible.
(function () {
  if (!window.THREE) return;

  const section = document.createElement('section');
  section.dataset.name = 'Solar system';
  section.innerHTML =
    '<div><h2>Solar system</h2><p>Eight planets circle the Sun, and the Moon circles Earth. Sizes and distances are not to scale.</p></div>';
  const box = document.createElement('div');
  box.style.cssText = 'flex:1 1 100%;height:min(70vh,600px)';
  section.append(box);
  document.getElementById('trip').before(section);

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch (error) {
    section.remove();
    return;
  }
  box.append(renderer.domElement);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  scene.add(new THREE.PointLight(0xffffff, 1.4), new THREE.AmbientLight(0x8890bb, 0.45));

  const ball = (size, color, Material = THREE.MeshLambertMaterial) =>
    new THREE.Mesh(new THREE.SphereGeometry(size, 32, 24), new Material({ color }));

  function orbit(radius, parent) {
    const points = Array.from({ length: 129 }, (_, i) => {
      const a = (i / 128) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius);
    });
    const line = new THREE.LineBasicMaterial({ color: 0x8ea2ff, transparent: true, opacity: 0.25 });
    parent.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), line));
  }

  scene.add(ball(2.2, 0xffb347, THREE.MeshBasicMaterial));

  // name, distance, size, color, length of one orbit in Earth years
  const planets = [
    ['Mercury', 3.6, 0.3, 0xaaa4a0, 0.24],
    ['Venus', 5, 0.55, 0xe8c27a, 0.62],
    ['Earth', 7, 0.6, 0x3f86e0, 1],
    ['Mars', 9, 0.42, 0xd4633a, 1.88],
    ['Jupiter', 12, 1.3, 0xd9b08c, 11.86],
    ['Saturn', 15.5, 1.1, 0xe3cf9a, 29.45],
    ['Uranus', 18.5, 0.8, 0x8fd8e0, 84],
    ['Neptune', 21, 0.8, 0x4a6ee0, 164.8],
  ].map(([name, distance, size, color, years], i) => {
    orbit(distance, scene);
    const mesh = ball(size, color);
    scene.add(mesh);
    if (name === 'Saturn') {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(size * 1.4, size * 2.2, 48),
        new THREE.MeshBasicMaterial({ color: 0xcbb98a, side: THREE.DoubleSide })
      );
      ring.rotation.x = Math.PI / 2.3;
      mesh.add(ring);
    }
    return { name, mesh, distance, years, start: i * 2.4 };
  });

  const earth = planets[2].mesh;
  const moon = ball(0.2, 0xd5d5da);
  orbit(1.2, earth);
  earth.add(moon);

  const textureLoader = new THREE.TextureLoader();
  textureLoader.load('images/earth-enhanced.webp', (texture) => {
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    earth.material.map = texture;
    earth.material.needsUpdate = true;
  });
  textureLoader.load('images/moon-enhanced.webp', (texture) => {
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    moon.material.map = texture;
    moon.material.needsUpdate = true;
  });

  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // Pull the camera back on narrow screens so Neptune stays in view.
    const back = Math.max(1, 1.5 / camera.aspect);
    const tall = camera.aspect < 1; // view from higher up on phones
    camera.position.set(0, (tall ? 40 : 26) * back, (tall ? 24 : 38) * back);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  resize();

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let solarVisible = true;
  new IntersectionObserver(([entry]) => {
    solarVisible = entry.isIntersecting;
  }, { rootMargin: '150px' }).observe(section);

  function frame(time) {
    if (solarVisible) {
      const years = time / 12000; // one Earth year every 12 seconds
      planets.forEach((p) => {
        const a = p.start - (years / p.years) * Math.PI * 2;
        p.mesh.position.set(Math.cos(a) * p.distance, 0, Math.sin(a) * p.distance);
      });
      const m = -years * 13.4 * Math.PI * 2; // about 13 Moon orbits per year
      moon.position.set(Math.cos(m) * 1.2, 0, Math.sin(m) * 1.2);
      renderer.render(scene, camera);
    }
    if (!still) requestAnimationFrame(frame);
  }
  frame(0);

  new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      document.getElementById('where').textContent = 'Solar system';
      document.getElementById('dist').textContent = 'Overview';
    },
    { rootMargin: '-50% 0px -50% 0px' }
  ).observe(section);
})();
