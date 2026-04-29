// Interactive timeline for WWI Western Front 1914–1918
const TIMELINE_EVENTS = [
  {
    year: 'Aug. 1914',
    label: 'Kriegsbeginn',
    highlight: false,
    title: 'August 1914 – Beginn des Ersten Weltkriegs',
    description: 'Deutschland erklärt Russland den Krieg (1. Aug.), dann Frankreich (3. Aug.) und marschiert durch Belgien. Grossbritannien tritt am 4. August in den Krieg ein. Der Schlieffenplan scheitert an der Marne im September 1914.'
  },
  {
    year: 'Okt.–Nov. 1914',
    label: 'Erstarrung',
    highlight: false,
    title: 'Herbst 1914 – Wettlauf zum Meer und Erstarrung der Front',
    description: 'Nach der Marneschlacht beginnt der „Wettlauf zum Meer". Beide Seiten graben sich ein. Bis November 1914 ist eine durchgehende Frontlinie von der Nordsee bis zur Schweizer Grenze entstanden. Der Stellungskrieg beginnt.'
  },
  {
    year: 'Apr. 1915',
    label: 'Erster Gaseinsatz',
    highlight: false,
    title: 'April 1915 – Erster Gaseinsatz bei Ypern',
    description: 'Am 22. April 1915 setzen deutsche Truppen bei Ypern (Belgien) erstmals Chlorgas im Krieg ein. Der Angriff überrascht die Alliierten, doch ein strategischer Durchbruch gelingt nicht. Beide Seiten entwickeln rasch Gasmasken.'
  },
  {
    year: 'Feb.–Dez. 1916',
    label: 'Verdun',
    highlight: true,
    title: 'Feb.–Dez. 1916 – Die Schlacht um Verdun',
    description: 'Die längste und verlustreichste Einzelschlacht des Krieges. Deutschland beginnt am 21. Februar die Operation Gericht, mit dem Ziel, Frankreich „auszubluten". Nach 300 Tagen Kampf sind die Linien nahezu unverändert — aber ca. 700 000 Menschen sind tot oder verwundet. Verdun wird zum Symbol des sinnlosen Massenmordens.'
  },
  {
    year: 'Jul.–Nov. 1916',
    label: 'Somme',
    highlight: false,
    title: 'Juli–November 1916 – Die Sommeschlacht',
    description: 'Am 1. Juli 1916 — dem blutigsten Tag in der Geschichte der britischen Armee — stürmen britische und französische Truppen die deutschen Linien an der Somme. 57 470 britische Verluste an einem einzigen Tag. Nach fünf Monaten: 1,1 Millionen Opfer auf beiden Seiten, Raumgewinn von wenigen Kilometern.'
  },
  {
    year: 'Apr. 1917',
    label: 'USA treten bei',
    highlight: false,
    title: 'April 1917 – USA treten in den Krieg ein',
    description: 'Nach dem uneingeschränkten U-Boot-Krieg Deutschlands erklärt die USA Deutschland am 6. April 1917 den Krieg. Frische amerikanische Truppen (AEF) treffen ab 1918 in grosser Zahl in Frankreich ein und stärken die alliierten Kräfte entscheidend.'
  },
  {
    year: 'März–Jul. 1918',
    label: 'Frühjahrsoffensive',
    highlight: false,
    title: 'März–Juli 1918 – Deutsche Frühjahrsoffensiven',
    description: 'Nach dem Ausscheiden Russlands aus dem Krieg (Brester Frieden, März 1918) verlegt Deutschland Truppen nach Westen. Die Stosstrupp-Offensiven (Operation Michael usw.) durchbrechen die alliierten Linien — doch logistische Probleme und alliierte Gegenoffensiven stoppen den Vormarsch.'
  },
  {
    year: '11. Nov. 1918',
    label: 'Waffenstillstand',
    highlight: false,
    title: '11. November 1918 – Waffenstillstand',
    description: 'Um 11 Uhr des 11. Novembers 1918 tritt der Waffenstillstand in Kraft. Der Krieg ist vorbei. Die Westfront hat 4 Jahre lang kaum 50 km in die eine oder andere Richtung geschwankt. Die Gesamtverluste des Krieges: ca. 17–20 Millionen Tote.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const track = document.getElementById('timeline-track');
  const detail = document.getElementById('timeline-detail');
  if (!track) return;

  let activeIndex = null;
  let items = [];

  TIMELINE_EVENTS.forEach((event, i) => {
    const item = document.createElement('div');
    item.className = 'timeline-item' + (event.highlight ? ' highlight' : '');
    item.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-year">${event.year}</div>
      <div class="timeline-label">${event.label}</div>
    `;
    item.addEventListener('click', () => {
      if (activeIndex === i) {
        // Toggle off
        detail.classList.remove('open');
        item.classList.remove('highlight');
        activeIndex = null;
      } else {
        // Remove highlight from previously active item
        if (activeIndex !== null) {
          items[activeIndex].classList.remove('highlight');
        }
        detail.innerHTML = `<h4>${event.title}</h4><p>${event.description}</p>`;
        detail.classList.add('open');
        item.classList.add('highlight');
        activeIndex = i;
        // Scroll detail into view on mobile
        detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
    items.push(item);
    track.appendChild(item);
  });
});
