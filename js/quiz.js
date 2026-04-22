// Quiz data — 10 questions covering all three content pages
const QUESTIONS = [
  {
    q: 'Aus wie vielen Hauptlinien bestand ein typisches alliiertes Grabensystem an der Westfront?',
    options: ['Zwei Linien', 'Drei Linien', 'Vier Linien', 'Einer einzigen Linie'],
    correct: 1,
    explanation: 'Das typische System bestand aus drei Linien: der vordersten Linie (Frontgraben), der Unterstützungslinie und der Reservelinie — verbunden durch Verbindungsgräben.',
    link: 'grabensystem.html'
  },
  {
    q: 'Was war das «Niemandsland» (No Man\'s Land)?',
    options: [
      'Ein neutrales Territorium zwischen Frankreich und Deutschland',
      'Das Gelände zwischen den feindlichen Frontgräben, das keine Seite kontrollierte',
      'Eine spezielle Ruhezone für verwundete Soldaten',
      'Der Bereich hinter der dritten Grabenlinie'
    ],
    correct: 1,
    explanation: 'Das Niemandsland war der Streifen zwischen den Frontgräben beider Seiten — durchsetzt mit Stacheldraht und Granattrichtern, bei Tageslicht praktisch unüberquerbar.',
    link: 'grabensystem.html'
  },
  {
    q: 'Warum wurden Gräben in einem Zickzack-Muster gebaut statt als gerade Linie?',
    options: [
      'Um mehr Soldaten unterbringen zu können',
      'Um die Wirkung von Einschlägen und feindlichen Durchbrüchen zu begrenzen',
      'Um den Soldaten mehr Sicht auf das Niemandsland zu geben',
      'Weil das Gelände keine geraden Linien zuliess'
    ],
    correct: 1,
    explanation: 'Die Zickzack-Bauweise (traverses) verhinderte, dass ein Feind, der in den Graben eindrang, die gesamte Linie entlangfeuern konnte. Sie begrenzte auch die Splitterwirkung von Granaten.',
    link: 'grabensystem.html'
  },
  {
    q: 'Was war der wichtigste militärische Grund, warum keine Seite den Stellungskrieg durchbrechen konnte?',
    options: [
      'Beide Seiten hatten kein Interesse an einem Sieg',
      'Die überlegene Feuerkraft der Verteidigung (Maschinengewehre + Artillerie) und das Eisenbahnnetz der Verteidiger',
      'Es fehlte beiden Seiten an genügend Soldaten',
      'Die diplomatische Lage verhinderte Offensiven'
    ],
    correct: 1,
    explanation: 'Maschinengewehre machten Angriffe über offenes Gelände verheerend verlustreich. Das Eisenbahnnetz erlaubte den Verteidigern ausserdem, Reserven viel schneller an bedrohte Stellen zu bringen als Angreifer vorstossen konnten.',
    link: 'taktik.html'
  },
  {
    q: 'Was war Falkenhayns strategisches Ziel bei der Planung der Verdun-Offensive 1916?',
    options: [
      'Die Einnahme der Festungsstadt Verdun als strategisch wichtiges Zentrum',
      'Den Rhein zu überqueren und Paris zu bedrohen',
      'Frankreich durch maximale Verluste «auszubluten», unabhängig von Geländegewinnen',
      'Die Versorgungslinien der britischen Armee zu durchtrennen'
    ],
    correct: 2,
    explanation: 'Falkenhayn wollte Verdun nicht unbedingt einnehmen. Sein Ziel war es, Frankreich in eine Abnutzungsschlacht zu zwingen, die seine Reserven aufbrauchte — der Zermürbungskrieg als bewusste Strategie.',
    link: 'taktik.html'
  },
  {
    q: 'An welchem einzelnen Tag erlitt die britische Armee die schwersten Verluste ihrer Geschichte?',
    options: [
      '21. Februar 1916 — Beginn der Verdun-Offensive',
      '1. Juli 1916 — Erster Tag der Sommeschlacht',
      '22. April 1915 — Erster Gaseinsatz bei Ypern',
      '11. November 1918 — Waffenstillstand'
    ],
    correct: 1,
    explanation: 'Am 1. Juli 1916, dem ersten Tag der Sommeschlacht, erlitten die Briten 57 470 Verluste (Tote, Verwundete, Gefangene) — den schlimmsten Tag in der Geschichte der britischen Armee.',
    link: 'taktik.html'
  },
  {
    q: 'Was war der «Stand-to» im Alltag der Frontgrabensoldaten?',
    options: [
      'Eine Strafmassnahme für ungehorsame Soldaten',
      'Der Alarm bei Morgen- und Abenddämmerung, bei dem alle Soldaten die Schiessstufe besetzten',
      'Die Ablösung der Wachmänner nach 6 Stunden Dienst',
      'Ein Signal für die tägliche Essensausgabe'
    ],
    correct: 1,
    explanation: 'Stand-to war der tägliche Bereitschaftsalarm bei Morgen- und Abenddämmerung. Diese Stunden galten als gefährlichster Moment für feindliche Angriffe, daher mussten alle Soldaten die Waffe im Anschlag auf der Schiessstufe stehen.',
    link: 'alltag.html'
  },
  {
    q: 'Was versteht man unter «Trench Foot» (Grabenfuss)?',
    options: [
      'Eine Technik, um leise im Schlamm zu marschieren',
      'Eine schwere Gewebserkrankung durch langes Stehen in kaltem, verschmutztem Wasser im Graben',
      'Einen militärischen Ausdruck für eine Patrouille ins Niemandsland',
      'Eine Verletzung durch Stacheldraht im Niemandsland'
    ],
    correct: 1,
    explanation: 'Trench Foot entstand durch tagelangen Aufenthalt in kaltem, feuchtem Schlamm. Es schädigte das Gewebe der Füsse schwer, oft bis zur Amputation. Zehntausende von Soldaten litten im ersten Kriegswinter daran.',
    link: 'alltag.html'
  },
  {
    q: 'Warum wurde die Chanson de Craonne von der französischen Regierung verboten?',
    options: [
      'Weil sie obszöne Sprache enthielt',
      'Weil sie von einem deutschen Komponisten stammte',
      'Weil sie die Hoffnungslosigkeit des Krieges und den Klassengegensatz thematisierte und die Moral untergrab',
      'Weil sie militärische Geheimnisse enthüllte'
    ],
    correct: 2,
    explanation: 'Die Chanson de Craonne sprach offen aus, was viele Soldaten dachten: dass sie «Geopferte» seien, während die Bourgeoisie sicher zuhause sass. Das war politisch gefährlich — das Lied blieb bis 1974 in Frankreich verboten.',
    link: 'alltag.html'
  },
  {
    q: 'Wie funktionierte das Etappensystem an der Westfront?',
    options: [
      'Soldaten blieben bis zum Ende des Krieges an derselben Frontstellung',
      'Truppen rotierten regelmässig zwischen Frontgraben, Unterstützungslinie, Reserve und weiter rückwärtigen Ruhezonen',
      'Nur verwundete Soldaten wurden regelmässig abgelöst',
      'Offiziere rotierten, einfache Soldaten blieben dauerhaft im Frontgraben'
    ],
    correct: 1,
    explanation: 'Das Rotationssystem erlaubte es Soldaten, sich zu erholen. Ein britisches Bataillon verbrachte typischerweise 4–6 Tage im Frontgraben, dann einige Tage in der Unterstützungs- und Reservelinie, danach mehrere Tage in weiter rückwärtigen Etappen.',
    link: 'alltag.html'
  }
];

let currentIndex = 0;
let score = 0;
let answered = false;

function startQuiz() {
  currentIndex = 0;
  score = 0;
  answered = false;

  document.getElementById('quiz-result').classList.remove('show');
  document.getElementById('quiz-area').style.display = 'block';

  renderQuestion();
}

function renderQuestion() {
  const q = QUESTIONS[currentIndex];
  answered = false;

  // Progress
  document.getElementById('quiz-progress-text').textContent =
    `Frage ${currentIndex + 1} von ${QUESTIONS.length}`;
  document.getElementById('quiz-progress-fill').style.width =
    `${(currentIndex / QUESTIONS.length) * 100}%`;

  // Question
  document.getElementById('quiz-question').textContent = q.q;

  // Options
  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => handleAnswer(i));
    optionsEl.appendChild(btn);
  });

  // Reset explanation and next button
  const expEl = document.getElementById('quiz-explanation');
  expEl.className = 'quiz-explanation';
  expEl.innerHTML = '';

  const nextBtn = document.getElementById('quiz-next');
  nextBtn.className = 'quiz-next-btn';
  nextBtn.textContent = currentIndex < QUESTIONS.length - 1
    ? 'Nächste Frage →'
    : 'Ergebnis anzeigen';
}

function handleAnswer(selectedIndex) {
  if (answered) return;
  answered = true;

  const q = QUESTIONS[currentIndex];
  const buttons = document.querySelectorAll('.quiz-btn');

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    if (i === selectedIndex && selectedIndex !== q.correct) btn.classList.add('incorrect');
  });

  if (selectedIndex === q.correct) score++;

  // Show explanation
  const expEl = document.getElementById('quiz-explanation');
  expEl.innerHTML = selectedIndex === q.correct
    ? `<strong>Richtig!</strong> ${q.explanation}`
    : `<strong>Leider falsch.</strong> ${q.explanation} → <a href="${q.link}">Mehr dazu hier</a>`;
  expEl.classList.add('show');

  // Show next button
  document.getElementById('quiz-next').classList.add('show');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('quiz-next').addEventListener('click', () => {
    currentIndex++;
    if (currentIndex < QUESTIONS.length) {
      renderQuestion();
    } else {
      showResult();
    }
  });

  startQuiz();
});

function showResult() {
  document.getElementById('quiz-area').style.display = 'none';

  const resultEl = document.getElementById('quiz-result');
  resultEl.classList.add('show');

  document.getElementById('result-score').textContent = score;

  let verdict;
  if (score === 10) {
    verdict = 'Ausgezeichnet! Du hast alle Fragen richtig beantwortet. Perfektes Wissen über den Grabenkrieg!';
  } else if (score >= 8) {
    verdict = 'Sehr gut! Du hast ein solides Verständnis des Themas.';
  } else if (score >= 6) {
    verdict = 'Gut! Einige Details sind dir noch nicht ganz vertraut — ein Blick in die Unterseiten lohnt sich.';
  } else if (score >= 4) {
    verdict = 'Nicht schlecht, aber es gibt noch Lücken. Lies die Seiten zu Grabensystem, Taktik und Alltag nochmals durch.';
  } else {
    verdict = 'Beginne am besten noch einmal von vorne — die Seiten zu Grabensystem, Taktik und Alltag enthalten alle Antworten.';
  }

  document.getElementById('result-verdict').textContent = verdict;

  // Update progress to 100%
  document.getElementById('quiz-progress-fill').style.width = '100%';
}
