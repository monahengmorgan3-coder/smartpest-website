/* ============ Smart Pest Solutions — interactions & 3D ============ */

/* ---------- Three.js floating particle field ---------- */
(function init3D() {
  if (typeof THREE === 'undefined') return; // CDN failed — site still works

  const canvas = document.getElementById('bg3d');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 14;

  // particle cloud in brand colors (lighter on phones for battery & FPS)
  const isMobile = window.matchMedia('(max-width: 700px)').matches;
  const COUNT = isMobile ? 90 : 220;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const brand = [new THREE.Color('#f08a24'), new THREE.Color('#8dc63f'), new THREE.Color('#f5c389')];
  for (let i = 0; i < COUNT; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 36;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
    const c = brand[Math.floor(Math.random() * brand.length)];
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({
    size: 0.16, vertexColors: true, transparent: true, opacity: 0.65, depthWrite: false
  }));
  scene.add(points);

  // a few slowly tumbling translucent shapes for depth
  const shapes = [];
  const shapeGeos = [
    new THREE.IcosahedronGeometry(1.4, 0),
    new THREE.TorusGeometry(1.1, 0.34, 10, 28),
    new THREE.OctahedronGeometry(1.2, 0)
  ];
  const shapeCols = ['#f08a24', '#8dc63f', '#1ba8b5'];
  shapeGeos.forEach((g, i) => {
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
      color: shapeCols[i], wireframe: true, transparent: true, opacity: 0.16
    }));
    m.position.set([-9, 9, 0][i], [3, -2, -5][i], [-4, -6, -8][i]);
    scene.add(m);
    shapes.push(m);
  });

  let mouseX = 0, mouseY = 0;
  window.addEventListener('pointermove', e => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  (function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    points.rotation.y = t * 0.03;
    points.rotation.x = Math.sin(t * 0.12) * 0.08;
    shapes.forEach((s, i) => {
      s.rotation.x = t * (0.12 + i * 0.05);
      s.rotation.y = t * (0.09 + i * 0.04);
      s.position.y += Math.sin(t * 0.6 + i * 2) * 0.0035;
    });
    // gentle camera parallax following the mouse
    camera.position.x += (mouseX * 1.6 - camera.position.x) * 0.04;
    camera.position.y += (-mouseY * 1.0 - camera.position.y) * 0.04;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
  })();
})();

/* ---------- 3D tilt on cards (hover devices only — keeps touch scrolling smooth) ---------- */
(function tiltCards() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const max = 9; // degrees
  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform =
        `perspective(800px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = 'perspective(800px) rotateY(0) rotateX(0) translateY(0)';
    });
  });
})();

/* ---------- reveal on scroll ---------- */
(function revealOnScroll() {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();

/* ---------- navbar ---------- */
(function nav() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
  const links = document.getElementById('navLinks');
  document.getElementById('hamburger').addEventListener('click', () => links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
})();

/* ---------- quote form → WhatsApp ---------- */
(function quoteForm() {
  const form = document.getElementById('quoteForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('qName').value.trim();
    const phone = document.getElementById('qPhone').value.trim();
    const service = document.getElementById('qService').value;
    const msg = document.getElementById('qMsg').value.trim();
    const text =
      `Hello Smart Pest Solutions! I'd like a free quote.%0A` +
      `Name: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Service: ${encodeURIComponent(service)}%0A` +
      (msg ? `Details: ${encodeURIComponent(msg)}` : '');
    window.open(`https://wa.me/26663133336?text=${text}`, '_blank');
  });
})();

document.getElementById('year').textContent = new Date().getFullYear();
