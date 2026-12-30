const linkedStory = document.getElementById(location.hash.slice(1));
if (linkedStory?.matches('.case-studies details')) linkedStory.open = true;

// Closing the previous story can move the newly opened heading above the viewport.
for (const heading of document.querySelectorAll('.case-studies summary')) {
  heading.addEventListener('click', () => {
    requestAnimationFrame(() => heading.scrollIntoView({ block: 'nearest' }));
  });
}

const participants = document.querySelector('#participants');
const haircuts = [
  'M-14 3Q-19 -14 0 -16T14 4Q4 14 -14 3',
  'M-13 9Q-19 9 -16 -7Q-12 -19 3 -16Q21 -15 14 9L5 3Q-4 0 -13 9',
  'M-14 3C-22 -1 -16 -11 -12 -10Q-13 -19 -4 -16Q4 -22 9 -15Q19 -14 16 -6Q21 3 12 6Z',
  'M-14 0Q-16 -15 -3 -15Q-22 -22 -7 -28Q3 -29 1 -16Q18 -15 14 2Q-3 12 -14 0',
];

function drawParticipant(x, y, angle, index) {
  const isSpeaking = index === 1 || index === 6;
  const headTurn = isSpeaking ? -20 : [45, -35, 18, -50, 8][index % 5];
  const sleeve = isSpeaking ? 'var(--mgh-yellow)' : ['white', '#a8b7e5', 'var(--mgh-navy)'][index % 3];
  const arm = isSpeaking ? 'M17 3Q23 19 29 30L42 36' : 'M15 5Q25 23 14 29';
  return `<g transform="translate(${x} ${y}) rotate(${angle})">
    <g class="${isSpeaking ? 'speaker' : 'listener'}" style="--turn:${headTurn}deg;--delay:${(index % 7) * 80}ms">
      <rect x="-24" y="-19" width="48" height="36" rx="11" fill="#c6d0f0" stroke="none"/>
      <path d="M-16 4Q-28 25 -9 29 ${arm}" stroke-width="12" fill="none"/>
      <path d="M-16 4Q-28 25 -9 29 ${arm}" stroke="${sleeve}" stroke-width="7" fill="none"/>
      <path d="M-24 10Q-27 -12 -8 -12H8Q27 -12 24 10L11 17H-11Z" fill="${sleeve}"/>
      <g class="head">
        <path d="M-13 0Q-13 -14 0 -14T13 0Q13 11 3 14L0 18L-3 14Q-13 11 -13 0" fill="white"/>
        <path d="${haircuts[index % haircuts.length]}"/>
      </g>
    </g>
  </g>`;
}

const seats = [
  [132, 32, 0], [254, 32, 0], [402, 32, 0], [528, 32, 0],
  [615, 158, 90],
  [528, 287, 180], [402, 287, 180], [254, 287, 180], [132, 287, 180],
  [45, 158, -90],
];
participants.innerHTML = seats.map(([x, y, angle], index) => drawParticipant(x, y, angle, index)).join('');

const formation = [
  // Starting positions near the ball, then a 4-3-3.
  [505, 158,  76, 158],
  [444,  84, 180,  49],
  [438, 135, 198, 122],
  [438, 192, 176, 202],
  [444, 242, 192, 268],
  [507,  55, 321,  87],
  [507, 106, 386, 159],
  [507, 259, 328, 228],
  [571, 101, 492,  75],
  [567, 164, 536, 160],
  [571, 223, 489, 246],
];

document.querySelector('#players').innerHTML = formation.map(([x, y, targetX, targetY], index) =>
  `<g transform="translate(${x} ${y})">
    <g class="player" style="--dx:${targetX - x}px;--dy:${targetY - y}px">
      <use href="#shirt"/>
      <text y="12">${index + 1}</text>
    </g>
  </g>`
).join('');

const stage = document.querySelector('#stage');
const before = document.querySelector('#before');
const after = document.querySelector('#after');
const choices = document.querySelectorAll('.choice');
let scene = stage.querySelector('article');

function showOutcome(isShown) {
  stage.classList.toggle('resolved', isShown);
  before.setAttribute('aria-pressed', String(!isShown));
  after.setAttribute('aria-pressed', String(isShown));
}

before.addEventListener('click', () => showOutcome(false));
after.addEventListener('click', () => showOutcome(true));

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    if (choice.getAttribute('aria-pressed') === 'true') return;
    for (const option of choices) option.setAttribute('aria-pressed', String(option === choice));
    scene.hidden = true;
    scene = document.getElementById(choice.dataset.scene);
    scene.hidden = false;
    choice.after(stage);
    showOutcome(false);
  });
});

choices[0].after(stage);
