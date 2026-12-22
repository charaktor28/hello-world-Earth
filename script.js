const earthButton = document.querySelector('#earthButton');
const helloButton = document.querySelector('#helloButton');
const message = document.querySelector('#message');

// Нажатие на Землю показывает поздравление.
earthButton.addEventListener('click', () => {
  message.textContent = 'Happy New Year!';
});

// Нажатие на заголовок запускает короткую мелодию средствами JavaScript.
// Отдельный mp3-файл для этого не нужен.
let audioContext;
let melodyIsPlaying = false;

helloButton.addEventListener('click', async () => {
  if (melodyIsPlaying) return;

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    message.textContent = 'Твой браузер не поддерживает воспроизведение звука.';
    return;
  }

  audioContext ??= new AudioContextClass();
  if (audioContext.state === 'suspended') await audioContext.resume();

  melodyIsPlaying = true;
  const notes = [523.25, 659.25, 783.99, 659.25, 698.46, 880, 783.99];
  const start = audioContext.currentTime;

  notes.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const noteStart = start + index * 0.24;

    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, noteStart);
    gain.gain.exponentialRampToValueAtTime(0.13, noteStart + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.21);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(noteStart);
    oscillator.stop(noteStart + 0.22);
  });

  window.setTimeout(() => { melodyIsPlaying = false; }, notes.length * 240);
});
