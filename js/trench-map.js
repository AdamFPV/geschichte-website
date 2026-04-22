// Trench diagram interactive hotspots
const HOTSPOT_DATA = {
  parapet: {
    title: 'Parapet (Brustwehr)',
    body: 'Die vordere Schutzwand des Grabens, aufgebaut aus Sandsäcken und Erde. Sie bot den Soldaten Deckung gegen direktes Feuer vom Feind. Mindestens 60 cm höher als das Bodenniveau des Grabens.'
  },
  firestep: {
    title: 'Schiessstufe (Fire Step)',
    body: 'Eine Stufe an der Grabenwand, auf der Soldaten standen, um über das Parapet zu feuern oder das Niemandsland zu beobachten. Beim morgendlichen Stand-to war die Schiessstufe der gefährlichste Platz.'
  },
  duckboard: {
    title: 'Lattenrost (Duckboard)',
    body: 'Hölzerne Roste, die auf dem Grabenboden ausgelegt wurden. Sie verhinderten, dass die Soldaten im allgegenwärtigen Schlamm versanken. Bei starkem Regen konnte der Schlamm trotzdem kniehoch werden.'
  },
  dugout: {
    title: 'Bunker (Dugout)',
    body: 'In die Grabenböschung gegrabene Unterkunft, die Schutz vor Artilleriefeuer bot. Britische und französische Bunker waren meist einfach; deutsche Bunker (Unterstände) lagen oft mehrere Meter tief und boten erheblich mehr Schutz.'
  },
  parados: {
    title: 'Parados (Rückenwehr)',
    body: 'Die rückwärtige Schutzwand des Grabens, ebenfalls aus aufgestapelten Sandsäcken. Sie schützte die Soldaten vor Granatsplittern und indirektem Feuer, das hinter dem Graben einschlug.'
  },
  communication: {
    title: 'Verbindungsgraben',
    body: 'Senkrecht zur Front verlaufende Gräben, die die drei Linien miteinander verbanden. Sie ermöglichten den sicheren Transport von Truppen, Munition und Verpflegung ohne Exposition im offenen Gelände. Oft mehrere hundert Meter lang.'
  },
  wire: {
    title: 'Stacheldrahtverhaue',
    body: 'Vor dem Parapet, im Niemandsland, errichteten beide Seiten dichte Stacheldrahthindernisse. Sie sollten feindliche Angriffe verlangsamen und Angreifer unter Feuer zwingen. Artillerievorbereitung vor Offensiven sollte sie zerstören – was meist nur teilweise gelang.'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const tooltip = document.getElementById('trench-tooltip');
  const tipTitle = document.getElementById('tip-title');
  const tipBody = document.getElementById('tip-body');
  const wrap = document.getElementById('trench-wrap');

  document.querySelectorAll('.hotspot').forEach(hotspot => {
    hotspot.addEventListener('click', (e) => {
      const key = hotspot.dataset.key;
      const data = HOTSPOT_DATA[key];
      if (!data) return;

      tipTitle.textContent = data.title;
      tipBody.textContent = data.body;

      // Position tooltip near the click, clamped within wrapper
      const wrapRect = wrap.getBoundingClientRect();
      const svgEl = wrap.querySelector('svg');
      const svgRect = svgEl.getBoundingClientRect();

      // Find the circle element to position relative to it
      const circle = hotspot.querySelector('.hotspot-circle');
      const circleRect = circle.getBoundingClientRect();

      let left = circleRect.left - wrapRect.left + 15;
      let top = circleRect.top - wrapRect.top - 10;

      // Show first to get dimensions
      tooltip.style.display = 'block';
      tooltip.style.left = left + 'px';
      tooltip.style.top = top + 'px';

      // Clamp to not overflow right
      const tipRect = tooltip.getBoundingClientRect();
      if (tipRect.right > wrapRect.right - 10) {
        left = left - tipRect.width - 30;
        tooltip.style.left = left + 'px';
      }
      // Clamp to not overflow top
      if (top < 0) {
        tooltip.style.top = '5px';
      }

      e.stopPropagation();
    });
  });

  // Close tooltip when clicking elsewhere
  document.addEventListener('click', () => {
    tooltip.style.display = 'none';
  });

  tooltip.addEventListener('click', (e) => e.stopPropagation());
});
