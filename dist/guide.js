// Planet guide: one globe, key facts, and landmarks by latitude and longitude.
(function () {
  if (!window.THREE) return;

  // name: [color, diameter (km), day, year, moons, description, landmarks [name, lat, lon east]]
  const guide = {
    Mercury: ['#aaa4a0', '4,879', '176 Earth days (sunrise to sunrise)', '88 days', '0', 'The smallest planet. It has almost no air, so days are scorching and nights are freezing.', [['Caloris Basin', 31.5, 162.7]]],
    Venus: ['#e8c27a', '12,104', '117 Earth days (sunrise to sunrise)', '225 days', '0', 'Thick clouds trap heat, making it the hottest planet, at about 465 °C.', [['Maxwell Montes', 65.2, 3.3]]],
    Earth: ['#3f86e0', '12,756', '24 hours', '365.25 days', '1', 'The only world known to have life. Oceans cover about 71% of the surface.', [['Mount Everest', 27.99, 86.93], ['Great Barrier Reef', -18.3, 147.7]]],
    Moon: ['#bbbbc0', '3,475', '29.5 Earth days', '27.3 days around Earth', '–', 'Earth’s companion. The same side always faces us.', [['Apollo 11 landing site', 0.67, 23.47], ['Tycho crater', -43.3, -11.4]]],
    Mars: ['#d4633a', '6,792', '24 hours 40 minutes', '687 days', '2', 'A cold, dusty desert with giant volcanoes and dry river valleys.', [['Olympus Mons', 18.65, -133.8], ['Jezero crater', 18.4, 77.5]]],
    Jupiter: ['#d9b08c', '142,984', 'About 10 hours', '11.9 years', 'More than 90', 'The largest planet, a ball of mostly hydrogen and helium. The Great Red Spot drifts, so it has no fixed longitude.', [['Great Red Spot (longitude varies)', -22, 0]]],
    Saturn: ['#e3cf9a', '120,536', 'About 10.5 hours', '29.4 years', 'More than 270', 'Known for bright rings of ice and rock. A six-sided jet stream surrounds its north pole.', [['Polar hexagon (all longitudes)', 78, 0]]],
    Uranus: ['#8fd8e0', '51,118', 'About 17 hours', '84 years', 'More than 25', 'An ice giant tipped on its side. It has no solid surface or lasting landmarks.', []],
    Neptune: ['#4a6ee0', '49,528', 'About 16 hours', '165 years', '16', 'The farthest planet, with extremely fast winds. Its storms appear and fade.', []],
  };

  const section = document.createElement('section');
  section.className = 'guide-section';
  section.innerHTML =
    '<div><h2>Planet guide</h2><label>Choose a world<select></select></label><p class="about"></p><dl></dl><div class="marks"></div><p class="coords" aria-live="polite"></p></div><div class="orb"></div>';
  document.getElementById('trip').before(section);
  const find = (q) => section.querySelector(q);
  const box = find('.orb');

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  } catch (error) {
    section.remove();
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setSize(400, 400, false);
  renderer.domElement.style.cssText = 'width:100%;height:100%;cursor:grab;touch-action:pan-y';
  box.style.cssText = 'background:none;box-shadow:none';
  box.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 10);
  camera.position.z = 3.9;
  const material = new THREE.MeshLambertMaterial();
  const globe = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 72), material);
  const pin = new THREE.Mesh(
    new THREE.SphereGeometry(0.035, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xff3355 })
  );
  globe.add(pin);
  const sun = new THREE.DirectionalLight(0xffffff, 0.8);
  sun.position.set(-2, 1, 3);
  scene.add(globe, sun, new THREE.AmbientLight(0xffffff, 0.45));

  const loader = new THREE.TextureLoader();
  const sources = window.PLANET_IMAGES || { Earth: 'images/earth-enhanced.webp', Moon: 'images/moon-enhanced.webp' };
  const maps = {};
  for (const name in sources) {
    maps[name] = loader.load(sources[name], (texture) => {
      texture.encoding = THREE.sRGBEncoding;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      texture.needsUpdate = true;
    });
  }

  // Simple banded or mottled surface for worlds without a photo map.
  function painted(name, color) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const x = c.getContext('2d');
    x.fillStyle = color;
    x.fillRect(0, 0, 512, 256);
    const banded = ['Jupiter', 'Saturn', 'Uranus', 'Neptune'].includes(name);
    for (let i = 0; i < (banded ? 40 : 700); i++) {
      x.fillStyle = i % 2 ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.12)';
      if (banded) x.fillRect(0, Math.random() * 256, 512, 2 + Math.random() * 14);
      else {
        x.beginPath();
        x.arc(Math.random() * 512, Math.random() * 256, Math.random() * 9, 0, 7);
        x.fill();
      }
    }
    return new THREE.CanvasTexture(c);
  }

  let spinning = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canSpin = spinning;

  function show([label, lat, lon]) {
    const a = THREE.MathUtils.degToRad(lat), o = THREE.MathUtils.degToRad(lon);
    pin.position.set(Math.cos(a) * Math.cos(o), Math.sin(a), -Math.cos(a) * Math.sin(o));
    pin.visible = true;
    globe.rotation.set(a, -Math.PI / 2 - o, 0);
    spinning = false;
    const ns = `${Math.abs(lat)}° ${lat < 0 ? 'S' : 'N'}`;
    const ew = /varies|all long/.test(label) ? '' : `, ${Math.abs(lon)}° ${lon < 0 ? 'W' : 'E'}`;
    find('.coords').textContent = `${label}: ${ns}${ew}`;
  }

  function choose(name) {
    const [color, size, day, year, moons, about, marks] = guide[name];
    material.map = maps[name] || (maps[name] = painted(name, color));
    material.needsUpdate = true;
    pin.visible = false;
    globe.rotation.set(0.2, 0, 0);
    spinning = canSpin;
    find('.about').textContent = about;
    find('dl').innerHTML = [['Diameter', `${size} km`], ['Day', day], ['Year', year], ['Moons', moons]]
      .map(([k, v]) => `<div style="display:flex;justify-content:space-between;gap:12px"><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
    find('.coords').textContent = marks.length ? 'Tap a landmark to find it.' : '';
    find('.marks').replaceChildren(
      ...marks.map((mark) => {
        const button = document.createElement('button');
        button.textContent = mark[0];
        button.onclick = () => show(mark);
        return button;
      })
    );
  }

  const select = find('select');
  select.append(...Object.keys(guide).map((name) => new Option(name)));
  select.value = 'Earth';
  select.onchange = () => choose(select.value);
  choose('Earth');

  let lastX = null;
  const canvas = renderer.domElement;
  canvas.onpointerdown = (e) => {
    lastX = e.clientX;
    spinning = false;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (lastX === null) return;
    globe.rotation.y += (e.clientX - lastX) * 0.01;
    lastX = e.clientX;
  };
  canvas.onpointerup = canvas.onpointercancel = () => (lastX = null);

  (function frame() {
    if (spinning) globe.rotation.y += 0.003;
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  })();
})();
