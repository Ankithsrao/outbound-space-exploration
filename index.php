<?php
require __DIR__ . '/destinations.php';

// Escape text before printing it into the page.
function e($v) { return htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8'); }
?>
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Outbound: a journey from Earth</title>
<meta name="claude:search" content="Outbound is an interactive space exploration website. Scroll from the International Space Station out to Proxima Centauri, send a light-speed signal to each destination, and check what you would weigh on other worlds. Dark, with a moving starfield and drawn planets.">
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300;12..96,500;12..96,800&display=swap" rel="stylesheet">
<link rel="preconnect" href="https://cdnjs.cloudflare.com" crossorigin>
<link rel="preload" as="image" href="images/earth-enhanced.webp" type="image/webp">
<link rel="stylesheet" href="style.css">
</head>
<body>
<canvas id="sky" aria-hidden="true"></canvas>
<div class="noise" aria-hidden="true"></div>
<div class="cursor-glow" aria-hidden="true"></div>
<header class="topbar">
  <a class="brand" href="#earth" aria-label="Outbound home"><span></span> OUTBOUND</a>
  <nav aria-label="Main navigation">
    <a href="#trip">Journey</a>
    <a href="#archive">Archive</a>
    <a href="#targets">Targets</a>
    <a href="#future">Future</a>
    <a href="#hubble-gallery">Hubble</a>
    <a href="#scale">Weight lab</a>
  </nav>
  <span class="status"><i></i> LIVE FLIGHT</span>
</header>
<div class="progress" aria-hidden="true"><i></i></div>
<main>
<section id="earth" class="hero" data-name="Earth" data-km="0" data-bg="#0d1a4a">
<div class="hero-copy">
  <p class="eyebrow"><span>MISSION 01</span> EARTH DEPARTURE</p>
  <h1>Out<span>bound</span></h1>
  <p class="lede">Leave everything familiar behind. Travel from Earth to the edge of our stellar neighborhood—one light signal at a time.</p>
  <div class="hero-actions"><a class="go" href="#trip">Begin the journey <b>→</b></a><span class="scroll-cue">SCROLL TO EXPLORE</span></div>
</div>
<div class="hero-orbit" aria-label="Interactive 360 degree view of Earth"><div class="orbit-ring"></div><div class="orbit-dot"></div><span class="view-hint">DRAG TO ROTATE · 360°</span><div class="mission-card"><span>MISSION STATUS</span><strong>READY</strong><small>40.25 trillion km</small></div></div>
</section>
<div id="trip">
<?php $stopIndex = 1; foreach ($stops as $s): ?>
<section class="destination" data-name="<?= e($s['name']) ?>" data-km="<?= e($s['km']) ?>" data-bg="<?= e($s['bg']) ?>" data-sec="<?= e($s['sec']) ?>" data-label="<?= e($s['label']) ?>">
<div class="destination-copy"><p class="eyebrow"><span>STOP <?= str_pad((string) $stopIndex++, 2, '0', STR_PAD_LEFT) ?></span> DEEP SPACE LOG</p><h2><?= e($s['name']) ?></h2><p><?= e($s['text']) ?></p><button class="signal-button"><span>Send a signal</span><b>↗</b></button><div class="track"><i></i></div><output aria-live="polite">One-way light time: <?= e($s['label']) ?></output></div>
<div class="orb <?= e($s['cls']) ?>" style="<?= $s['color'] ? '--c:' . e($s['color']) . ';' : '' ?>--g:<?= $s['name'] === 'Proxima Centauri' ? '#ff6a3d99' : '#8ea2ff33' ?>" aria-hidden="true"></div>
</section>
<?php endforeach; ?>
</div>
<section id="archive" class="archive-section" data-name="History" data-km="80000000000" data-bg="#080e29">
  <div class="section-heading">
    <p class="eyebrow"><span>CHAPTER 01</span> HISTORY OF EXPLORATION</p>
    <h2>How humanity reached space</h2>
    <p>Observation began with the naked eye and early telescopes. Rockets in the twentieth century turned observation into physical exploration.</p>
  </div>
  <div class="timeline">
    <article><time>1608</time><div><h3>First telescopes</h3><p>Hans Lipperhey was among the first eyeglass makers associated with the invention of a telescope; Galileo recorded its astronomical use in 1609. Newton built a reflecting telescope in 1668.</p></div></article>
    <article><time>1944</time><div><h3>Leaving the atmosphere</h3><p>The German V-2 MW 18014 reached an apogee of 176 km, beyond the Karman line. The 1949 Bumper-WAC reached 393 km.</p></div></article>
    <article><time>1957</time><div><h3>Sputnik 1</h3><p>The Soviet Union launched the first successful artificial satellite. Its radio beeps helped scientists study the ionosphere.</p></div></article>
    <article><time>1961</time><div><h3>First human flight</h3><p>Yuri Gagarin completed one orbit aboard Vostok 1 in 1 hour 48 minutes, opening the era of human spaceflight.</p></div></article>
    <article><time>1965–1971</time><div><h3>New firsts</h3><p>Alexei Leonov performed the first spacewalk, Luna 9 achieved the first soft Moon landing, and Salyut 1 became the first space station.</p></div></article>
    <article><time>1969–1972</time><div><h3>Apollo on the Moon</h3><p>Apollo 11 was the first crewed lunar landing. Six Apollo spacecraft eventually landed crews on the Moon.</p></div></article>
    <article><time>1977</time><div><h3>The Voyager missions</h3><p>Voyager 1 and Voyager 2 began a grand tour of the outer planets and continue to return information from far beyond Earth.</p></div></article>
    <article><time>1998–2020s</time><div><h3>Cooperation and new programs</h3><p>The ISS was assembled and continuously inhabited from 2000. China, India, the EU, Japan and private companies expanded space capabilities.</p></div></article>
  </div>
</section>
<section id="motivation" class="content-section" data-name="Why explore" data-km="100000000" data-bg="#0b102d">
  <div class="section-heading">
    <p class="eyebrow"><span>CHAPTER 02</span> PURPOSE</p>
    <h2>Why we leave Earth</h2>
  </div>
  <div class="card-grid">
    <article class="info-card"><span>01</span><h3>Scientific discovery</h3><p>Space research studies matter, life, planets, stars and the universe. Experiments in microgravity reveal effects that cannot be reproduced on Earth.</p></article>
    <article class="info-card"><span>02</span><h3>Human survival</h3><p>Supporters argue that preparing to live beyond Earth could protect humanity from extinction risks, including natural disasters and planetary-scale emergencies.</p></article>
    <article class="info-card"><span>03</span><h3>Technology</h3><p>Space missions drive advances in computing, communications, materials, navigation, medicine, robotics and reusable launch systems.</p></article>
    <article class="info-card"><span>04</span><h3>Economic opportunity</h3><p>NASA spin-offs, satellite services and possible asteroid or lunar resources can return practical and commercial value.</p></article>
    <article class="info-card"><span>05</span><h3>International unity</h3><p>Complex missions can unite national governments and scientific organizations behind shared goals.</p></article>
    <article class="info-card"><span>06</span><h3>Inspiration</h3><p>Exploration encourages students to study science, technology, engineering and mathematics and gives humanity a larger view of its place in the cosmos.</p></article>
  </div>
</section>
<section id="targets" class="targets-section" data-name="Targets" data-km="40000000000000" data-bg="#12091f">
  <div class="section-heading">
    <p class="eyebrow"><span>CHAPTER 03</span> TARGETS OF EXPLORATION</p>
    <h2>Across the Solar System</h2>
  </div>
  <div class="target-grid">
    <article><b>SUN</b><h3>Solar weather</h3><p>Studying the Sun provides access to the solar wind, ultraviolet and infrared radiation and space weather that can affect satellites and power grids.</p></article>
    <article><b>MERCURY</b><h3>Least explored terrestrial planet</h3><p>Mariner 10 and MESSENGER made major observations. MESSENGER entered orbit in 2011; BepiColombo is studying Mercury with complementary data.</p></article>
    <article><b>VENUS</b><h3>Hostile but influential</h3><p>Venus was the first interplanetary flyby and lander target. Its extreme heat and pressure make it one of the most challenging worlds to explore.</p></article>
    <article><b>MOON</b><h3>The nearest frontier</h3><p>Six Apollo missions landed crews. Artemis aims to create a sustained human program and build the Artemis Base Camp.</p></article>
    <article><b>MARS</b><h3>Surface science</h3><p>Orbiters, landers and rovers study geology, climate and the possibility of ancient life. Mars 3 made the first soft landing in 1971.</p></article>
    <article><b>GAS GIANTS</b><h3>Jupiter and Saturn</h3><p>Pioneer 10 first flew past Jupiter in 1973 and Pioneer 11 flew past Saturn in 1979. Both planets provide insight into giant-world systems.</p></article>
    <article><b>ICE GIANTS</b><h3>Uranus and Neptune</h3><p>Voyager 2 flew past Uranus in 1986 and Neptune in 1989, supplying nearly all close-up spacecraft observations of the two worlds.</p></article>
    <article><b>SMALL WORLDS</b><h3>Asteroids, comets and dwarf planets</h3><p>Missions have visited Ceres and Pluto. Asteroids and comets preserve clues about the Solar System's formation and may contain usable resources.</p></article>
  </div>
</section>
<section id="technology" class="content-section" data-name="Technology" data-km="300000" data-bg="#09162d">
  <div class="section-heading">
    <p class="eyebrow"><span>CHAPTER 04</span> TECHNOLOGY</p>
    <h2>How exploration works</h2>
  </div>
  <div class="card-grid">
    <article class="info-card"><span>Rockets</span><h3>Reaching space</h3><p>Most missions require staged rockets or reusable launch vehicles to overcome Earth's gravity and attain orbital velocity.</p></article>
    <article class="info-card"><span>Satellites</span><h3>Tools in orbit</h3><p>Satellites provide navigation, weather forecasting, communications, radio, television, Earth observation and scientific research.</p></article>
    <article class="info-card"><span>Probes</span><h3>Autonomous exploration</h3><p>Robotic spacecraft fly by, orbit or land on distant worlds, sending measurements and images back across vast distances.</p></article>
    <article class="info-card"><span>Stations</span><h3>Living in orbit</h3><p>Salyut 1 was the first space station. The ISS is the largest and oldest continuously occupied station; Tiangong is China’s fully crewed station.</p></article>
  </div>
</section>
<section id="future" class="future-section" data-name="Future" data-km="40000000000000" data-bg="#1a091e">
  <div class="section-heading">
    <p class="eyebrow"><span>CHAPTER 05</span> THE NEXT FRONTIER</p>
    <h2>From the Moon to the stars</h2>
  </div>
  <div class="future-grid">
    <article><p>01 / Moon</p><h3>Artemis</h3><span>The United States-led program plans lunar exploration and an Artemis Base Camp with international partners.</span></article>
    <article><p>02 / Moon</p><h3>International Lunar Research Station</h3><span>A Chinese-led program is developing a coordinated multinational research base on the Moon.</span></article>
    <article><p>03 / Commercial</p><h3>Reusable transport</h3><span>Private companies, including SpaceX and Blue Origin, are reshaping launch costs, spacecraft development and space tourism.</span></article>
    <article><p>04 / Interstellar</p><h3>Voyager 1</h3><span>Voyager 1 crossed the heliopause on 25 August 2012 and became the first human-made object known to enter interstellar space.</span></article>
  </div>
</section>
<section id="cosmos" class="cosmos-section" data-name="Cosmos" data-km="515000000000000000" data-bg="#050819">
  <div class="section-heading">
    <p class="eyebrow"><span>CHAPTER 06</span> COSMIC SCALE</p>
    <h2>The observable universe</h2>
  </div>
  <div class="cosmos-stats">
    <article><strong>100–400B</strong><span>estimated stars in the Milky Way</span></article>
    <article><strong>100B+</strong><span>estimated planets in the Milky Way</span></article>
    <article><strong>5,284+</strong><span>confirmed exoplanets as of 1 December 2022</span></article>
    <article><strong>2T+</strong><span>galaxies in the observable universe</span></article>
  </div>
  <p class="cosmos-note">Astrobiology investigates the origin, distribution and evolution of life throughout the universe. A major goal is to determine whether life exists beyond Earth and how frequently habitable environments occur.</p>
</section>
<section id="hubble-gallery" class="hubble-section" data-name="Hubble Gallery" data-km="100000000000" data-bg="#060915">
  <div class="section-heading">
    <p class="eyebrow"><span>IMAGE ARCHIVE</span> HUBBLE SPACE TELESCOPE</p>
    <h2>Real views of the universe</h2>
    <p>Selected images from Hubble’s Top 100, presented with the original NASA and ESA/Hubble credits.</p>
  </div>
  <div class="hubble-grid">
    <figure class="hubble-feature">
      <img src="images/hubble-pillars.webp" alt="The Eagle Nebula's Pillars of Creation in visible light" loading="lazy" decoding="async" fetchpriority="low">
      <figcaption><span>01</span><div><strong>Pillars of Creation</strong><small>Eagle Nebula · NASA, ESA/Hubble · Hubble Heritage Team</small></div></figcaption>
    </figure>
    <figure>
      <img src="images/hubble-antennae.webp" alt="The Antennae Galaxies in a violent collision" loading="lazy" decoding="async" fetchpriority="low">
      <figcaption><span>02</span><div><strong>Antennae Galaxies</strong><small>NGC 4038 and NGC 4039 · ESA/Hubble &amp; NASA</small></div></figcaption>
    </figure>
    <figure>
      <img src="images/hubble-deep-field.webp" alt="Thousands of galaxies in the Hubble Ultra Deep Field" loading="lazy" decoding="async" fetchpriority="low">
      <figcaption><span>03</span><div><strong>Hubble Ultra Deep Field</strong><small>Nearly 10,000 galaxies · NASA/ESA · Hubble Heritage Team</small></div></figcaption>
    </figure>
  </div>
  <p class="image-source">Source: <a href="https://www.rocketstem.org/2015/04/23/the-top-100-images-of-the-universe-captured-by-the-hubble-space-telescope/" target="_blank" rel="noopener noreferrer">RocketSTEM — Hubble's Top 100 images</a></p>
</section>
<section id="scale" data-name="Your weight" data-km="40000000000000" data-bg="#12081f">
<div><h2>Bring yourself along</h2><p>Your mass stays the same. What a scale reads depends on the world beneath it.</p>
<label>Your weight on Earth (kg)<input id="kg" type="number" value="70" min="1"></label>
<label>Stand on<select id="world"><option value="0.165">The Moon</option><option value="0.38">Mars</option><option value="0.91">Venus</option><option value="2.53">Jupiter’s cloud tops</option><option value="0.063">Pluto</option></select></label></div>
<div><div id="big" aria-live="polite"></div><p>on the scale there</p></div>
</section>
</main>
<footer><span id="where">Earth</span><span id="dist">0 km from home</span></footer>
<script src="script.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="planets.js"></script>
<script src="solar.js"></script>
<script src="guide.js"></script>
</body>
</html>
