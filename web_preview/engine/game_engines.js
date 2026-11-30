/**
 * AEVUM SIMULATOR — MINI-JEUX (pauses de 5 à 15 secondes)
 * Quatre mécaniques : tableau noir, phalanges, posture, captcha.
 * Chaque écran ne montre qu'un jeu à la fois ; réussir débloque la fenêtre de grâce.
 */

const HAPPENING_MODES = {
  chalkboard: { index: 0, type: 'rapidTapping' },
  finger: { index: 10, type: 'fingerSculptor' },
  shrimp: { index: 20, type: 'arCamera' },
  captcha: { index: 30, type: 'captcha' }
};
const FINGER_ORDER = [1, 4, 2, 5, 3];
const CHALK_LINES = 5;

const byId = (id) => document.getElementById(id);
const audioSafe = (fn, ...args) => { try { window.audio?.[fn]?.(...args); } catch { /* son facultatif */ } };

function modeForHappening(h) {
  const hit = Object.entries(HAPPENING_MODES).find(([, m]) => m.type === h?.type);
  return hit ? hit[0] : 'chalkboard';
}

function launchHappening(happeningOrMode = 'chalkboard') {
  const catalog = window.HAPPENINGS_CATALOG || [];
  let happening;
  if (typeof happeningOrMode === 'string') {
    const mode = HAPPENING_MODES[happeningOrMode];
    happening = mode ? (catalog[mode.index] || catalog[0]) : (catalog.find(h => h.id === happeningOrMode) || catalog[0]);
  } else {
    happening = happeningOrMode;
  }
  happening = happening || { id: 'HAP-01', title: 'Le Tableau Noir', type: 'rapidTapping', duration: 6, anatomy: 'Mains et attention', benefit: "Sortir du scroll en pilote automatique", punchline: "Pardonné. Tu as prouvé que tes doigts savent encore faire autre chose que scroller." };

  const mode = typeof happeningOrMode === 'string' && HAPPENING_MODES[happeningOrMode] ? happeningOrMode : modeForHappening(happening);
  window.state.activeHappening = happening;
  window.state.activeHappeningMode = mode;

  if (byId('happening-top-title')) byId('happening-top-title').textContent = happening.title || 'Mini-jeu';
  if (byId('happening-timer-badge')) byId('happening-timer-badge').textContent = `${happening.duration || 5}s`;
  if (byId('happening-target')) byId('happening-target').textContent = [happening.anatomy, happening.benefit].filter(Boolean).join(' · ');

  document.querySelectorAll('.h-mode-btn').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-mode') === mode));
  document.querySelectorAll('.happening-game-stage').forEach(st => st.classList.toggle('hidden', st.id !== `game-${mode}-stage`));

  resetHappeningGameState();
  switchScreen('screen-happening-player');
  audioSafe('playChime', 500, 'sine', 0.2);
}

function resetHappeningGameState() {
  window.state.chalkCount = 1;
  window.state.fingerStep = 0;
  window.state.isShrimpFixed = false;
  window.state.happeningDone = false;
  byId('chalk-stamp')?.classList.add('hidden');
  byId('happening-finish-banner')?.classList.add('hidden');
  byId('captcha-feedback')?.classList.add('hidden');
  renderChalkboardLines();

  document.querySelectorAll('.finger-group').forEach(fg => fg.classList.remove('folded', 'wrong'));
  updateFingerProgress();

  const spine = byId('shrimp-spine-graphic');
  if (spine) spine.classList.remove('fixed');
  if (byId('shrimp-emoji')) byId('shrimp-emoji').textContent = '🦐';
  if (byId('shrimp-status-txt')) byId('shrimp-status-txt').textContent = 'POSTURE CREVETTE DÉTECTÉE';
  if (byId('shrimp-angle-val')) byId('shrimp-angle-val').innerHTML = 'Angle tête/épaules : <strong>-42°</strong> (Pression : +22kg sur C7)';

  document.querySelectorAll('.captcha-cell').forEach(c => c.classList.remove('selected'));
}

function stepChalkboardGame() {
  if (window.state.happeningDone) return;
  audioSafe('playChalkScreech');
  window.state.chalkCount = Math.min(CHALK_LINES, window.state.chalkCount + 1);
  renderChalkboardLines();
  if (window.state.chalkCount >= CHALK_LINES) {
    byId('chalk-stamp')?.classList.remove('hidden');
    setTimeout(completeHappeningSuccess, 400);
  }
}

function renderChalkboardLines() {
  const container = byId('chalk-lines-list');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 1; i <= window.state.chalkCount; i++) {
    const p = document.createElement('p');
    p.className = 'chalk-line written';
    p.textContent = `${i}. Je ne vais plus m'affaler comme un mollusque.`;
    container.appendChild(p);
  }
  if (byId('chalk-tap-count')) byId('chalk-tap-count').textContent = window.state.chalkCount;
}

function toggleFingerGame(fingerIndex) {
  if (window.state.happeningDone) return;
  const group = document.querySelector(`.finger-group[data-finger="${fingerIndex}"]`);
  if (fingerIndex === FINGER_ORDER[window.state.fingerStep]) {
    group?.classList.add('folded');
    window.state.fingerStep += 1;
    audioSafe('playChime', 200 + fingerIndex * 40, 'triangle', 0.1);
  } else {
    // Mauvais doigt : la séquence repart de zéro.
    window.state.fingerStep = 0;
    document.querySelectorAll('.finger-group').forEach(fg => fg.classList.remove('folded'));
    group?.classList.add('wrong');
    setTimeout(() => group?.classList.remove('wrong'), 300);
    audioSafe('playChime', 150, 'sawtooth', 0.15);
  }
  updateFingerProgress();
  if (window.state.fingerStep === FINGER_ORDER.length) setTimeout(completeHappeningSuccess, 400);
}

function updateFingerProgress() {
  if (byId('finger-progress')) byId('finger-progress').textContent = window.state.fingerStep || 0;
}

function fixShrimpPostureGame() {
  if (window.state.happeningDone) return;
  window.state.isShrimpFixed = true;
  byId('shrimp-spine-graphic')?.classList.add('fixed');
  if (byId('shrimp-emoji')) byId('shrimp-emoji').textContent = '🧍';
  if (byId('shrimp-status-txt')) byId('shrimp-status-txt').textContent = 'POSTURE RÉTABLIE';
  if (byId('shrimp-angle-val')) byId('shrimp-angle-val').innerHTML = 'Angle tête/épaules : <strong>0°</strong> (charge cervicale normale)';
  setTimeout(completeHappeningSuccess, 600);
}

function toggleCaptchaCell(cellElement) {
  cellElement.classList.toggle('selected');
  byId('captcha-feedback')?.classList.add('hidden');
  audioSafe('playChime', 450, 'sine', 0.1);
}

function verifyCaptchaGame() {
  const cells = [...document.querySelectorAll('.captcha-cell')];
  const ok = cells.length > 0 && cells.every(c => c.classList.contains('selected') === (c.getAttribute('data-correct') === 'true'));
  if (ok) {
    completeHappeningSuccess();
  } else {
    byId('captcha-feedback')?.classList.remove('hidden');
    audioSafe('playChime', 150, 'sawtooth', 0.2);
  }
}

function completeHappeningSuccess() {
  if (window.state.happeningDone) return;
  window.state.happeningDone = true;
  audioSafe('playSuccess');
  const h = window.state.activeHappening;
  if (byId('happening-finish-txt')) byId('happening-finish-txt').textContent = h?.punchline ? `« ${h.punchline} »` : 'Pause réussie';
  byId('happening-finish-banner')?.classList.remove('hidden');

  if (h && !window.state.vault.find(v => v.happeningId === h.id)) {
    window.state.vault.unshift({
      id: `v_${Date.now()}`,
      happeningId: h.id,
      title: h.title,
      category: h.category,
      punchline: h.punchline,
      date: "Aujourd'hui"
    });
  }
}
