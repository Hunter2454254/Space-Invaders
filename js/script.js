const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const menu = document.getElementById('menu');
const hud = document.getElementById('hud');
const scoreText = document.getElementById('score');
const levelText = document.getElementById('level');
const livesText = document.getElementById('lives');
const gameOverScreen = document.getElementById('gameOverScreen');
const winScreen = document.getElementById('winScreen');

let gameRunning = false;
let score = 0;
let lives = 3;
let level = 1;
let enemySpeed = 1;
let enemyDirection = 1;

const keys = {};
const bullets = [];
const enemyBullets = [];
let enemies = [];

const player = {
  x: canvas.width / 2 - 35,
  y: canvas.height - 100,
  width: 70,
  height: 70,
  speed: 8
};

window.addEventListener('keydown', e => {
  keys[e.code] = true;
});

window.addEventListener('keyup', e => {
  keys[e.code] = false;
});

function createEnemies() {
  enemies = [];

  for (let r = 0; r < 3 + level; r++) {
    for (let c = 0; c < 8; c++) {
      enemies.push({
        x: 100 + c * 100,
        y: 80 + r * 70,
        width: 50,
        height: 50,
        alive: true
      });
    }
  }
}

