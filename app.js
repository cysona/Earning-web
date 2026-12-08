const cells = [...document.querySelectorAll('.cell')];
const gamePanel = document.getElementById('gamePanel');
const gameTitle = document.getElementById('gameTitle');
const gameMessage = document.getElementById('gameMessage');
const coinCount = document.getElementById('coinCount');

let board = Array(9).fill('');
let mode = 'single';
let turn = 'X';
let finished = false;
let coins = Number(localStorage.getItem('earnigDemoCoins') || 0);

coinCount.textContent = coins;

const winningLines = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// Make the result prominent instead of leaving it as a small status sentence.
let resultBanner = document.getElementById('resultBanner');
if (!resultBanner) {
  resultBanner = document.createElement('div');
  resultBanner.id = 'resultBanner';
  resultBanner.className = 'result-banner hidden';
  resultBanner.setAttribute('role', 'status');
  resultBanner.setAttribute('aria-live', 'assertive');
  gamePanel.insertBefore(resultBanner, document.getElementById('board'));
}

function getWinner() {
  for (const line of winningLines) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { symbol: board[a], line };
    }
  }
  return null;
}

function paint() {
  cells.forEach((cell, i) => {
    cell.textContent = board[i];
    cell.classList.remove('winning-cell', 'x-cell', 'o-cell');
    if (board[i] === 'X') cell.classList.add('x-cell');
    if (board[i] === 'O') cell.classList.add('o-cell');
  });
}

function saveCoins() {
  localStorage.setItem('earnigDemoCoins', String(coins));
  coinCount.textContent = coins;
}

function showResult(title, message, winningLine = []) {
  finished = true;
  gameTitle.textContent = title;
  gameMessage.textContent = message;
  resultBanner.textContent = title;
  resultBanner.classList.remove('hidden', 'win-result', 'draw-result');
  resultBanner.classList.add(title.includes('DRAW') ? 'draw-result' : 'win-result');
  winningLine.forEach(index => cells[index].classList.add('winning-cell'));
}

function finish(result) {
  if (result === 'draw') {
    if (mode === 'single') {
      coins += 5;
      saveCoins();
      showResult('IT’S A DRAW!', 'Demo coins +5');
    } else {
      showResult('IT’S A DRAW!', 'No winner this round. Play again!');
    }
    return;
  }

  if (mode === 'single') {
    if (result.symbol === 'X') {
      coins += 20;
      saveCoins();
      showResult('YOU WIN! 🎉', 'You beat the computer. Demo coins +20', result.line);
    } else {
      showResult('COMPUTER WINS', 'Good try! Tap Play Again to retry.', result.line);
    }
  } else {
    showResult(`PLAYER ${result.symbol} WINS! 🎉`, `Congratulations! Player ${result.symbol} won this match.`, result.line);
  }
}

function checkEnd() {
  const result = getWinner();
  if (result) {
    finish(result);
    return true;
  }
  if (board.every(Boolean)) {
    finish('draw');
    return true;
  }
  return false;
}

function play(index) {
  if (finished || board[index]) return;

  board[index] = turn;
  paint();

  if (checkEnd()) return;

  turn = turn === 'X' ? 'O' : 'X';
  gameTitle.textContent = mode === 'single'
    ? (turn === 'X' ? 'YOUR TURN' : 'COMPUTER’S TURN')
    : `PLAYER ${turn}’S TURN`;

  if (mode === 'single' && turn === 'O') {
    setTimeout(computerMove, 450);
  }
}

function computerMove() {
  if (finished) return;

  const empty = board.map((value, index) => value ? null : index)
    .filter(index => index !== null);

  if (!empty.length) return;

  const choice = empty[Math.floor(Math.random() * empty.length)];
  board[choice] = 'O';
  paint();

  if (checkEnd()) return;

  turn = 'X';
  gameTitle.textContent = 'YOUR TURN';
}

function start(which) {
  mode = which;
  board = Array(9).fill('');
  turn = 'X';
  finished = false;
  paint();

  resultBanner.textContent = '';
  resultBanner.classList.add('hidden');
  resultBanner.classList.remove('win-result', 'draw-result');

  gamePanel.classList.remove('hidden');
  document.querySelector('.games').classList.add('hidden');
  gameTitle.textContent = which === 'single' ? 'YOUR TURN' : 'PLAYER X’S TURN';
  gameMessage.textContent = which === 'single'
    ? 'You are X. Computer is O.'
    : 'Two players on the same device. X starts.';
  gamePanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function reset() {
  board = Array(9).fill('');
  turn = 'X';
  finished = false;
  paint();

  resultBanner.textContent = '';
  resultBanner.classList.add('hidden');
  resultBanner.classList.remove('win-result', 'draw-result');

  gameTitle.textContent = mode === 'single' ? 'YOUR TURN' : 'PLAYER X’S TURN';
  gameMessage.textContent = mode === 'single'
    ? 'New game started. You are X.'
    : 'New game started. X starts.';
}

cells.forEach((cell, index) => cell.addEventListener('click', () => play(index)));

document.getElementById('singleBtn').addEventListener('click', () => start('single'));
document.getElementById('twoBtn').addEventListener('click', () => start('two'));
document.getElementById('restartBtn').addEventListener('click', reset);
document.getElementById('backBtn').addEventListener('click', () => {
  gamePanel.classList.add('hidden');
  document.querySelector('.games').classList.remove('hidden');
});
document.getElementById('adBtn').addEventListener('click', () => {
  alert('Ads are not connected in this demo. No coins have been added.');
});
document.getElementById('redeemLink').addEventListener('click', event => {
  event.preventDefault();
  alert('Redeem will be added after the secure rewards system is ready.');
});
document.getElementById('referralLink').addEventListener('click', event => {
  event.preventDefault();
  alert('Referral system will be added in a later step.');
});
