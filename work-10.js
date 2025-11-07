// ===== Завдання 1 =====
const start1 = document.getElementById('start1');
const output1 = document.getElementById('output1');

start1.addEventListener('click', () => {
  output1.textContent = '';
  let count = 0;
  const interval = setInterval(() => {
    count++;
    output1.innerHTML += `Повідомлення ${count}<br>`;
    if (count === 5) {
      clearInterval(interval);
      output1.innerHTML += 'Інтервал зупинено';
    }
  }, 1000);
});

// ===== Завдання 2 =====
const box = document.getElementById('box');
const start2 = document.getElementById('start2');
const stop2 = document.getElementById('stop2');
let move = 0;
let animInterval;

start2.addEventListener('click', () => {
  clearInterval(animInterval);
  move = 0;
  animInterval = setInterval(() => {
    move += 5;
    box.style.transform = `translateX(${move}px)`;
    if (move >= 300) move = 0;
  }, 50);
});

stop2.addEventListener('click', () => {
  clearInterval(animInterval);
});

// ===== Завдання 3 =====
const start3 = document.getElementById('start3');
const gameArea = document.getElementById('gameArea');
const scoreEl = document.getElementById('score');
let score = 0;
let gameInterval, circleInterval;

start3.addEventListener('click', () => {
  score = 0;
  scoreEl.textContent = '0';
  gameArea.innerHTML = '';
  clearInterval(gameInterval);
  clearInterval(circleInterval);

  circleInterval = setInterval(createCircle, 800);

  gameInterval = setTimeout(() => {
    clearInterval(circleInterval);
    alert(`Гру завершено! Твої очки: ${score}`);
  }, 10000);
});

function createCircle() {
  const circle = document.createElement('div');
  circle.classList.add('circle');
  circle.style.left = Math.random() * 350 + 'px';
  circle.style.top = Math.random() * 200 + 'px';
  gameArea.appendChild(circle);

  circle.addEventListener('click', () => {
    score++;
    scoreEl.textContent = score;
    circle.remove();
  });

  setTimeout(() => circle.remove(), 800);
}

// ===== Завдання 4 =====
const secondsInput = document.getElementById('seconds');
const start4 = document.getElementById('start4');
const output4 = document.getElementById('output4');

start4.addEventListener('click', () => {
  const sec = Number(secondsInput.value);
  output4.textContent = 'Очікування...';
  if (sec > 0) {
    setTimeout(() => {
      output4.textContent = `Минуло ${sec} секунд!`;
    }, sec * 1000);
  } else {
    output4.textContent = 'Введи правильне число секунд!';
  }
});