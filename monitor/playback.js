const time = document.querySelector('#trial-time');
const target = document.querySelector('#target');
const cursor = document.querySelector('#cursor');
const play = document.querySelector('#run');
const signal = document.querySelector('#signal');
let frame = 0;
let startedAt = 0;

function render() {
  const seconds = Number(time.value);
  const onGraph = seconds >= 2.5 && seconds <= 8;
  cursor.hidden = !onGraph;
  // All three panels have the same crop. The 2.5 and 7.5 s ticks
  // are at x = 40 and 290 within the 323-unit plot image.
  cursor.style.left = (40 + (seconds - 2.5) * 50) / 323 * 100 + '%';
  document.querySelector('#clock').textContent = seconds.toFixed(2) + ' s';
  let phase;
  if (seconds < 1.5) phase = 'Fixation. Participants focus on the cross.';
  else if (seconds < 2.5) phase = 'Cue. The screen identifies the target finger or group.';
  else if (seconds < 4.5) phase = 'Preparation. The shrinking circle cues when to begin.';
  else if (seconds < 7) phase = 'Flexion. Participants imagine the bend in MI and AMI. The glove moves in PM and AMI.';
  else phase = 'Rest. Participants relax. In PM and AMI the glove returns to its starting position.';
  document.querySelector('#phase-note').textContent = phase + (onGraph ? '' : ' Figure 2 has no waveform for this interval.');
  time.setAttribute('aria-valuetext', seconds.toFixed(2) + ' seconds. ' + phase);
}
function pause() {
  cancelAnimationFrame(frame);
  frame = 0;
  play.textContent = 'Play';
}
function tick(now) {
  time.value = Math.min(9, (now - startedAt) / 1000);
  render();
  if (Number(time.value) >= 9) pause();
  else frame = requestAnimationFrame(tick);
}
play.addEventListener('click', () => {
  if (frame) return pause();
  if (Number(time.value) >= 9) time.value = 0;
  startedAt = performance.now() - Number(time.value) * 1000;
  play.textContent = 'Pause';
  frame = requestAnimationFrame(tick);
});
time.addEventListener('input', () => { pause(); render(); });
target.addEventListener('change', () => {
  signal.src = 'monitor/' + target.value + '.png';
  signal.alt = target.selectedOptions[0].text + ' group-average C3 waveforms from Figure 2.';
});
render();
