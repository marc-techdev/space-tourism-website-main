/**
 * Generates all remaining HTML pages using the shared layout patterns.
 * Run: node generate-pages.js
 */
const fs = require('fs');

/* -----------------------------------------------------------------------
   SHARED PARTIALS
   ----------------------------------------------------------------------- */

/**
 * Returns the shared <head> opening + inline BG style for a given page.
 * @param {string} title - Page title
 * @param {string} bg - Background folder name e.g. 'destination', 'crew', 'technology'
 */
function head(title, bg) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <link rel="icon" type="image/png" sizes="32x32" href="./assets/favicon-32x32.png" />
  <link rel="stylesheet" href="./assets/css/style.css" />
  <title>${title}</title>
  <style>
    body {
      background-image: url('./assets/${bg}/background-${bg}-mobile.jpg');
    }
    @media (min-width: 768px) {
      body { background-image: url('./assets/${bg}/background-${bg}-tablet.jpg'); }
    }
    @media (min-width: 1024px) {
      body { background-image: url('./assets/${bg}/background-${bg}-desktop.jpg'); }
    }
  </style>
</head>`;
}

/**
 * Returns the shared header + mobile drawer HTML.
 * @param {'home'|'destination'|'crew'|'technology'} active - Active nav item
 */
function nav(active) {
  const items = [
    { key: 'home',        label: 'Home',        num: '00', href: 'index.html' },
    { key: 'destination', label: 'Destination', num: '01', href: 'destination-moon.html' },
    { key: 'crew',        label: 'Crew',         num: '02', href: 'crew-commander.html' },
    { key: 'technology',  label: 'Technology',  num: '03', href: 'technology-vehicle.html' },
  ];

  const desktopLinks = items.map(i => {
    const cls = i.key === active ? ' class="active" aria-current="page"' : '';
    return `        <li><a href="${i.href}"${cls}><span>${i.num}</span> ${i.label}</a></li>`;
  }).join('\n');

  const mobileLinks = items.map(i => {
    const cls = i.key === active ? ' class="active"' : '';
    return `    <a href="${i.href}"${cls}><span>${i.num}</span> ${i.label}</a>`;
  }).join('\n');

  return `
<body>
  <header class="primary-header" style="padding-block:0;">
    <a href="index.html" class="logo-link" style="flex-shrink:0; padding-block: clamp(1.5rem,3vw,2rem);">
      <img src="./assets/shared/logo.svg" alt="Space Tourism" width="48" height="48" />
    </a>
    <div class="header-rule"></div>
    <button class="mobile-toggle" id="open-nav" aria-expanded="false">
      <img src="./assets/shared/icon-hamburger.svg" alt="Open menu" width="24" height="21" />
    </button>
    <nav>
      <ul class="primary-nav" role="list">
${desktopLinks}
      </ul>
    </nav>
  </header>
  <div class="mobile-drawer" id="mobile-drawer">
    <button class="mobile-drawer-close" id="close-nav">
      <img src="./assets/shared/icon-close.svg" alt="Close menu" width="20" height="21" />
    </button>
${mobileLinks}
  </div>`;
}

/** Mobile nav JS snippet */
const mobileJS = `  <script>
    (function(){
      var open=document.getElementById('open-nav');
      var close=document.getElementById('close-nav');
      var drawer=document.getElementById('mobile-drawer');
      open.addEventListener('click',function(){drawer.classList.add('open');open.setAttribute('aria-expanded','true');});
      close.addEventListener('click',function(){drawer.classList.remove('open');open.setAttribute('aria-expanded','false');});
    })();
  <\/script>
</body>
</html>`;

/* -----------------------------------------------------------------------
   DESTINATION TEMPLATE
   ----------------------------------------------------------------------- */

/**
 * Builds a destination page.
 * @param {{ name, img, desc, distance, travel, file }} dest
 * @param {{ name, href }[]} allDests - all four destinations for tab nav
 */
function destPage(dest, allDests) {
  const tabs = allDests.map(d => {
    const cls = d.name === dest.name ? ' class="tab active" role="tab" aria-selected="true"' : ' class="tab" role="tab"';
    return `          <li><a href="${d.href}"${cls}>${d.name}</a></li>`;
  }).join('\n');

  return `${head(`Frontend Mentor | Space Tourism — ${dest.name}`, 'destination')}
${nav('destination')}

  <!-- Inline destination styles -->
  <style>
    .dest-main {
      flex: 1; display: flex; flex-direction: column;
      padding-inline: clamp(1.5rem, 8vw, 10rem);
      padding-bottom: clamp(2rem, 5vw, 4rem);
    }
    .dest-grid {
      flex: 1; display: flex; flex-direction: column;
      align-items: center; gap: 2rem;
    }
    @media (min-width: 1024px) {
      .dest-grid { flex-direction: row; align-items: center; justify-content: space-between; gap: 5rem; }
    }
    .planet { width: clamp(10.625rem, 25vw, 27.8125rem); height: clamp(10.625rem, 25vw, 27.8125rem);
      object-fit: contain; flex-shrink: 0; animation: rot 60s linear infinite; }
    @keyframes rot { to { transform: rotate(360deg); } }
    .dest-info { max-width: 30rem; width: 100%; text-align: center; }
    @media (min-width: 1024px) { .dest-info { text-align: left; } }
    .dest-tabs { display: flex; gap: 2rem; list-style: none; margin-bottom: 2rem; justify-content: center; }
    @media (min-width: 1024px) { .dest-tabs { justify-content: flex-start; } }
    .dest-h1 { font-family: 'Bellefair', serif; font-size: clamp(3.5rem, 9vw, 6.25rem);
      text-transform: uppercase; color: white; line-height: 1; margin-bottom: 0.75rem; }
    .dest-p { font-size: clamp(0.9375rem, 1.4vw, 1.125rem); line-height: 1.78; color: #D0D6F9; padding-bottom: 1.5rem; }
  </style>

  <main class="dest-main">
    <p class="section-title" style="padding-top: clamp(1.5rem,4vw,5rem); margin-bottom: clamp(1.5rem,4vw,4rem);">
      <span class="n">01</span> Pick your destination
    </p>
    <div class="dest-grid">
      <img src="./assets/destination/image-${dest.img}.png" alt="${dest.name}" class="planet" />
      <div class="dest-info">
        <ul class="dest-tabs" role="tablist">
${tabs}
        </ul>
        <h1 class="dest-h1">${dest.name}</h1>
        <p class="dest-p">${dest.desc}</p>
        <div class="stat-row">
          <div>
            <p class="stat-label">Avg. distance</p>
            <p class="stat-value">${dest.distance}</p>
          </div>
          <div>
            <p class="stat-label">Est. travel time</p>
            <p class="stat-value">${dest.travel}</p>
          </div>
        </div>
      </div>
    </div>
  </main>

${mobileJS}`;
}

/* -----------------------------------------------------------------------
   CREW TEMPLATE
   ----------------------------------------------------------------------- */

/**
 * Builds a crew page.
 * @param {{ role, name, bio, img, file }} member
 * @param {number} activeIdx - dot index (0-based)
 */
function crewPage(member, activeIdx) {
  const members = [
    { href: 'crew-commander.html', label: 'Douglas Hurley' },
    { href: 'crew-specialist.html', label: 'Mark Shuttleworth' },
    { href: 'crew-pilot.html', label: 'Victor Glover' },
    { href: 'crew-engineer.html', label: 'Anousheh Ansari' },
  ];

  const dots = members.map((m, i) => {
    const cls = i === activeIdx ? ' dot-btn active' : ' dot-btn';
    return `          <a href="${m.href}" class="${cls.trim()}" aria-label="${m.label}"></a>`;
  }).join('\n');

  return `${head(`Frontend Mentor | Space Tourism — Crew: ${member.name}`, 'crew')}
${nav('crew')}

  <style>
    .crew-main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
    .crew-grid {
      flex: 1; display: flex; flex-direction: column-reverse;
      align-items: center;
    }
    @media (min-width: 1024px) {
      .crew-grid { flex-direction: row; align-items: flex-end; }
    }
    .crew-text {
      text-align: center;
      padding-inline: clamp(1.5rem, 8vw, 10rem);
      padding-bottom: clamp(2rem, 5vw, 7.5rem);
      width: 100%;
    }
    @media (min-width: 1024px) {
      .crew-text { text-align: left; max-width: 55%; flex-shrink: 0; }
    }
    .crew-photo {
      width: 100%;
      display: flex; align-items: flex-end; justify-content: center;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      height: clamp(13rem, 35vw, 44.5rem);
    }
    @media (min-width: 1024px) {
      .crew-photo { border-bottom: none; flex: 1; justify-content: flex-end; height: auto; min-height: 0; align-self: stretch; }
    }
    .crew-photo img { height: 100%; object-fit: contain; object-position: bottom center; max-height: 712px; }
    @media (min-width: 1024px) { .crew-photo img { max-height: none; } }
    .crew-role { font-family: 'Bellefair', serif; font-size: clamp(1rem, 2.5vw, 2rem);
      text-transform: uppercase; color: rgba(255,255,255,0.5); margin-bottom: 0.5rem; }
    .crew-name { font-family: 'Bellefair', serif; font-size: clamp(1.5rem, 4vw, 3.5rem);
      text-transform: uppercase; color: white; line-height: 1.1; margin-bottom: 1rem; }
    .crew-bio { font-size: clamp(0.9375rem, 1.4vw, 1.125rem); line-height: 1.78; color: #D0D6F9;
      max-width: 27.75rem; margin-inline: auto; margin-bottom: clamp(2rem, 4vw, 6rem); }
    @media (min-width: 1024px) { .crew-bio { margin-inline: 0; } }
    .dot-nav { display: flex; gap: 1rem; justify-content: center; }
    @media (min-width: 1024px) { .dot-nav { justify-content: flex-start; } }
  </style>

  <main class="crew-main">
    <p class="section-title" style="
      padding-inline: clamp(1.5rem, 8vw, 10rem);
      padding-top: clamp(1.5rem, 4vw, 5rem);
      margin-bottom: 0;
    ">
      <span class="n">02</span> Meet your crew
    </p>

    <div class="crew-grid">
      <!-- Text + dots -->
      <div class="crew-text">
        <p class="crew-role">${member.role}</p>
        <h1 class="crew-name">${member.name}</h1>
        <p class="crew-bio">${member.bio}</p>
        <div class="dot-nav">
${dots}
        </div>
      </div>

      <!-- Photo -->
      <div class="crew-photo">
        <img src="./assets/crew/image-${member.img}.png" alt="${member.name}" />
      </div>
    </div>
  </main>

${mobileJS}`;
}

/* -----------------------------------------------------------------------
   TECHNOLOGY TEMPLATE
   ----------------------------------------------------------------------- */

/**
 * Builds a technology page.
 * @param {{ name, desc, landscape, portrait, file }} tech
 * @param {number} activeIdx - number button index (0-based)
 */
function techPage(tech, activeIdx) {
  const techs = [
    { href: 'technology-vehicle.html',   label: '1' },
    { href: 'technology-spaceport.html', label: '2' },
    { href: 'technology-capsule.html',   label: '3' },
  ];

  const nums = techs.map((t, i) => {
    const cls = i === activeIdx ? ' num-btn active' : ' num-btn';
    return `            <a href="${t.href}" class="${cls.trim()}" aria-current="${i === activeIdx ? 'true' : 'false'}">${t.label}</a>`;
  }).join('\n');

  return `${head(`Frontend Mentor | Space Tourism — Technology: ${tech.name}`, 'technology')}
${nav('technology')}

  <style>
    .tech-main { flex: 1; display: flex; flex-direction: column; }
    /* Landscape image (mobile + tablet) */
    .tech-landscape {
      width: 100%;
      height: clamp(10.625rem, 24vw, 19.375rem);
      object-fit: cover;
      flex-shrink: 0;
      display: block;
    }
    @media (min-width: 1024px) { .tech-landscape { display: none; } }

    .tech-grid {
      flex: 1; display: flex; flex-direction: column;
      align-items: center;
      padding-inline: clamp(1.5rem, 5vw, 5rem);
      padding-block: clamp(2rem, 5vw, 5rem);
      gap: 2rem;
    }
    @media (min-width: 1024px) {
      .tech-grid {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        padding-right: 0;
        padding-left: clamp(3rem, 8vw, 10.25rem);
        gap: clamp(2rem, 5vw, 5rem);
      }
    }

    /* Numbers + info (together) */
    .tech-left {
      display: flex; flex-direction: column; align-items: center; gap: 2.5rem;
      text-align: center;
    }
    @media (min-width: 1024px) {
      .tech-left { flex-direction: row; align-items: center; gap: 5rem; text-align: left; flex: 1; }
    }

    /* Portrait image (desktop) */
    .tech-portrait {
      display: none;
      flex-shrink: 0;
      align-self: stretch;
    }
    @media (min-width: 1024px) {
      .tech-portrait {
        display: block;
        width: clamp(20rem, 35vw, 32.25rem);
      }
    }
    .tech-portrait img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .tech-label { font-family: 'Barlow Condensed', sans-serif; font-size: 0.875rem;
      letter-spacing: 2.35px; text-transform: uppercase; color: #D0D6F9; margin-bottom: 1rem; }
    .tech-name { font-family: 'Bellefair', serif; font-size: clamp(1.5rem, 3.5vw, 3.5rem);
      text-transform: uppercase; color: white; line-height: 1.1; margin-bottom: 1rem; }
    .tech-desc { font-size: clamp(0.9375rem, 1.4vw, 1.125rem); line-height: 1.78; color: #D0D6F9;
      max-width: 27.75rem; }
  </style>

  <main class="tech-main">
    <p class="section-title" style="
      padding-inline: clamp(1.5rem, 8vw, 10rem);
      padding-top: clamp(1.5rem, 4vw, 5rem);
      margin-bottom: clamp(1.5rem, 4vw, 3.5rem);
    ">
      <span class="n">03</span> Space launch 101
    </p>

    <!-- Landscape image (mobile/tablet only) -->
    <img src="${tech.landscape}" alt="${tech.name}" class="tech-landscape" />

    <div class="tech-grid">
      <div class="tech-left">
        <!-- Number buttons -->
        <div class="num-nav">
${nums}
        </div>

        <!-- Text info -->
        <div>
          <p class="tech-label">The terminology…</p>
          <h1 class="tech-name">${tech.name}</h1>
          <p class="tech-desc">${tech.desc}</p>
        </div>
      </div>

      <!-- Portrait image (desktop only) -->
      <div class="tech-portrait">
        <img src="${tech.portrait}" alt="${tech.name}" />
      </div>
    </div>
  </main>

${mobileJS}`;
}

/* -----------------------------------------------------------------------
   DATA
   ----------------------------------------------------------------------- */

const destinations = [
  {
    name: 'Moon', img: 'moon', file: 'destination-moon.html',
    desc: "See our planet as you've never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you're there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: '384,400 km', travel: '3 days',
  },
  {
    name: 'Mars', img: 'mars', file: 'destination-mars.html',
    desc: "Don't forget to pack your hiking boots. You'll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It's two and a half times the size of Everest!",
    distance: '225 mil. km', travel: '9 months',
  },
  {
    name: 'Europa', img: 'europa', file: 'destination-europa.html',
    desc: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover's dream. With an icy surface, it's perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: '628 mil. km', travel: '3 years',
  },
  {
    name: 'Titan', img: 'titan', file: 'destination-titan.html',
    desc: "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
    distance: '1.6 bil. km', travel: '7 years',
  },
];

const crew = [
  {
    role: 'Commander', name: 'Douglas Hurley', img: 'douglas-hurley', file: 'crew-commander.html',
    bio: 'Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.',
  },
  {
    role: 'Mission Specialist', name: 'Mark Shuttleworth', img: 'mark-shuttleworth', file: 'crew-specialist.html',
    bio: 'Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.',
  },
  {
    role: 'Pilot', name: 'Victor Glover', img: 'victor-glover', file: 'crew-pilot.html',
    bio: 'Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18. He was a crew member of Expedition 64, and served as a station systems flight engineer.',
  },
  {
    role: 'Flight Engineer', name: 'Anousheh Ansari', img: 'anousheh-ansari', file: 'crew-engineer.html',
    bio: 'Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.',
  },
];

const technology = [
  {
    name: 'Launch vehicle', file: 'technology-vehicle.html',
    portrait:  './assets/technology/image-launch-vehicle-portrait.jpg',
    landscape: './assets/technology/image-launch-vehicle-landscape.jpg',
    desc: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
  },
  {
    name: 'Spaceport', file: 'technology-spaceport.html',
    portrait:  './assets/technology/image-spaceport-portrait.jpg',
    landscape: './assets/technology/image-spaceport-landscape.jpg',
    desc: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth's rotation for launch.",
  },
  {
    name: 'Space capsule', file: 'technology-capsule.html',
    portrait:  './assets/technology/image-space-capsule-portrait.jpg',
    landscape: './assets/technology/image-space-capsule-landscape.jpg',
    desc: "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
  },
];

/* -----------------------------------------------------------------------
   GENERATE ALL PAGES
   ----------------------------------------------------------------------- */

// Destination href map for tab nav
const destLinks = destinations.map(d => ({ name: d.name, href: d.file }));

// Write destination pages (skip Moon — already written by hand)
destinations.slice(1).forEach(d => {
  fs.writeFileSync(d.file, destPage(d, destLinks));
  console.log('Wrote', d.file);
});

// Write crew pages
crew.forEach((m, i) => {
  fs.writeFileSync(m.file, crewPage(m, i));
  console.log('Wrote', m.file);
});

// Write technology pages
technology.forEach((t, i) => {
  fs.writeFileSync(t.file, techPage(t, i));
  console.log('Wrote', t.file);
});

console.log('Done!');
