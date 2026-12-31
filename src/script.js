const CHOICES = ['rock', 'paper', 'scissors'];
const INITIAL_SCORE = 12;

const BEATS = {
    rock:  'scissors',
    paper: 'rock',
    scissors: 'paper'
};

const CHOICE_META = {
    paper: {icon: '/assets/images/icon-paper.svg', label: 'Paper'},
    scissors: {icon: '/assets/images/icon-scissors.svg', label: "Scissors"},
    rock: {icon: '/assets/images/icon-rock.svg', label: "Rock"}
};

const dom = {
  appMain: document.querySelector('#app-main'),
  pickView: document.querySelector('#pick-view'),
  battleView: document.querySelector('#battle-view'),
  playerSlot: document.querySelector('#player-slot'),
  houseSlot: document.querySelector('#house-slot'),
  resultPanel: document.querySelector('#result-panel'),
  resultText: document.querySelector('#result-text'),
  scoreValue: document.querySelector('#score-value'),
  playAgainBtn: document.querySelector('#play-again-btn'),
  openRulesBtn: document.querySelector('#open-rules-btn'),
  rulesDialog: document.querySelector('#rules-dialog'),
  closeRulesDesktop: document.querySelector('#close-rules-desktop'),
  closeRulesMobile: document.querySelector('#close-rules-mobile'),
  choiceButtons: document.querySelectorAll('[data-choice]'),
};

const SCORE_KEY = 'fm_rps_score_v1';

function loadScore() {
  try {
    const raw = localStorage.getItem(SCORE_KEY);
    if (raw === null) return INITIAL_SCORE;
    const saved = Number(raw);
    return Number.isFinite(saved) ? Math.max(0, saved) : INITIAL_SCORE;
  } catch {
    return INITIAL_SCORE;
  }
}

function saveScore(score) {
    try{
        localStorage.setItem(SCORE_KEY, String(score));
    } catch {

    }
}

function getHouseChoice () {
    const index = Math.floor(Math.random() * CHOICES.length);
    return CHOICES[index];
}

function getOutcome (playerChoice, houseChoice) {
    if (playerChoice === houseChoice) return 'draw';
    return BEATS[playerChoice] === houseChoice ? 'win' : 'lose';
}

function calcScoreDelta(outcome) {
    if (outcome === 'win') return 1;
    if (outcome === 'lose') return -1;
    return 0;
}

function createChoiceDisc(choice, sizeClass = 'h-full w-full') {
  const meta = CHOICE_META[choice];
  const disc = document.createElement('div');
  disc.className = `choice-disc relative grid place-items-center rounded-full ${sizeClass}`;
  disc.dataset.choice = choice;

  const inner = document.createElement('span');
  inner.className = 'choice-inner';

  const img = document.createElement('img');
  img.src = meta.icon;
  img.alt = meta.label;
  img.className = 'h-[40%] w-[40%] object-contain';

  inner.append(img);
  disc.append(inner);
  return disc;
}


let score = loadScore();
let isAnimating = false;
const roundTimers = [];

const OUTCOME_LABELS = {
  win: 'YOU WIN',
  lose: 'YOU LOSE',
  draw: 'DRAW',
};

function clearRoundTimers() {
  while (roundTimers.length > 0) {
    clearTimeout(roundTimers.pop());
  }
}

function renderScore() {
  dom.scoreValue.textContent = String(score);
}

function renderHousePlaceholder() {
  const placeholder = document.createElement('div');
  placeholder.className =
    'h-[110px] w-[110px] rounded-full bg-black/25 sm:h-[180px] sm:w-[180px] md:h-[226px] md:w-[226px]';
  dom.houseSlot.replaceChildren(placeholder);
}

function setWinnerHalo(outcome) {
  dom.playerSlot.classList.remove('winner-halo');
  dom.houseSlot.classList.remove('winner-halo');

  if (outcome === 'win') dom.playerSlot.classList.add('winner-halo');
  if (outcome === 'lose') dom.houseSlot.classList.add('winner-halo');
}

function startRound(playerChoice) {
  if (isAnimating) return;
  isAnimating = true;
  clearRoundTimers();

  const houseChoice = getHouseChoice();
  const outcome = getOutcome(playerChoice, houseChoice);

  // Show battle view with pending house slot
  dom.pickView.hidden = true;
  dom.battleView.hidden = false;
  dom.resultPanel.hidden = true;
  setWinnerHalo('draw');
  dom.playerSlot.replaceChildren(createChoiceDisc(playerChoice));
  renderHousePlaceholder();

  // Reveal house choice
  roundTimers.push(
    setTimeout(() => {
      dom.houseSlot.replaceChildren(createChoiceDisc(houseChoice));
    }, 650)
  );

  // Show result & update persisted score
  roundTimers.push(
    setTimeout(() => {
    //   score += calcScoreDelta(outcome);
      score = Math.max(0, score + calcScoreDelta(outcome));
      saveScore(score);
      renderScore();

      dom.resultText.textContent = OUTCOME_LABELS[outcome];
      setWinnerHalo(outcome);
      dom.resultPanel.hidden = false;
      isAnimating = false;
    }, 1250)
  );
}

function resetRound() {
  clearRoundTimers();
  isAnimating = false;
  setWinnerHalo('draw');
  dom.resultPanel.hidden = true;
  dom.battleView.hidden = true;
  dom.pickView.hidden = false;
}

function openRulesDialog() {
  if (!dom.rulesDialog) return;
  if (dom.appMain) dom.appMain.inert = true;
  dom.rulesDialog.showModal();
}

function closeRulesDialog() {
  if (!dom.rulesDialog) return;
  dom.rulesDialog.close();
}

function handleDialogClose() {
  if (dom.appMain) dom.appMain.inert = false;
}

function bindEvents() {
  dom.choiceButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const choice = btn.dataset.choice;
      if (!CHOICES.includes(choice)) return;
      startRound(choice);
    });
  });

  dom.playAgainBtn?.addEventListener('click', resetRound);

  dom.openRulesBtn?.addEventListener('click', openRulesDialog);
  dom.closeRulesDesktop?.addEventListener('click', closeRulesDialog);
  dom.closeRulesMobile?.addEventListener('click', closeRulesDialog);

  dom.rulesDialog?.addEventListener('click', (event) => {
    if (event.target === dom.rulesDialog) closeRulesDialog();
  });

  dom.rulesDialog?.addEventListener('close', handleDialogClose);
}

function init() {
  renderScore();
  bindEvents();
}

init();