// New Memory Game - Soft Pastel Edition (flat flip, fruits)
const board = document.getElementById('board');
const restartBtn = document.getElementById('restart');
const timerEl = document.getElementById('timer');
const movesEl = document.getElementById('moves');

// Fruits pairs (8 pairs -> 16 cards total)
const FRUITS = ['🍎','🍌','🍇','🍓','🍉','🍒','🥝','🍍'];
let cards = [];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;
let timer = null;
let seconds = 0;
let minutes = 0;
let started = false;

// Helpers
function shuffleArray(arr){
  // Fisher-Yates
  for(let i = arr.length-1; i>0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
  return arr;
}

function formatTime(min, sec){
  const m = min < 10 ? '0'+min : min;
  const s = sec < 10 ? '0'+sec : sec;
  return `${m}:${s}`;
}

function startTimer(){
  if(started) return;
  started = true;
  timer = setInterval(()=>{
    seconds++;
    if(seconds === 60){ minutes++; seconds = 0; }
    timerEl.textContent = '⏱ ' + formatTime(minutes, seconds);
  },1000);
}

function stopTimer(){
  clearInterval(timer);
  timer = null;
  started = false;
}

// Create board
function setupBoard(){
  // reset
  board.innerHTML = '';
  cards = [];
  firstCard = null;
  secondCard = null;
  lockBoard = false;
  moves = 0;
  matches = 0;
  minutes = 0; seconds = 0;
  stopTimer();
  timerEl.textContent = '⏱ 00:00';
  movesEl.textContent = 'Moves: 0';

  // duplicate fruits and shuffle
  const pairSet = FRUITS.concat(FRUITS);
  shuffleArray(pairSet);

  pairSet.forEach((emoji, idx) => {
    const card = document.createElement('button');
    card.className = 'card';
    card.setAttribute('data-fruit', emoji);
    card.setAttribute('aria-label', 'Memory card');
    card.innerHTML = `
      <div class="face back">?</div>
      <div class="face front">${emoji}</div>
    `;
    card.addEventListener('click', onCardClick);
    board.appendChild(card);
    cards.push(card);
  });
}

// Card click handler
function onCardClick(e){
  const card = e.currentTarget;
  if(lockBoard) return;
  if(card === firstCard) return; // clicking same card

  startTimer();

  card.classList.add('flipped');

  if(!firstCard){
    firstCard = card;
    return;
  }

  secondCard = card;
  lockBoard = true;
  moves++;
  movesEl.textContent = 'Moves: ' + moves;

  // check match
  const a = firstCard.getAttribute('data-fruit');
  const b = secondCard.getAttribute('data-fruit');
  if(a === b){
    // matched
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    firstCard.removeEventListener('click', onCardClick);
    secondCard.removeEventListener('click', onCardClick);
    matches++;
    resetTurn();
    if(matches === FRUITS.length){
      // win
      stopTimer();
      setTimeout(()=>{
        alert(`🎉 You completed New Memory Game in ${formatTime(minutes, seconds)} with ${moves} moves!`);
      }, 400);
    }
  } else {
    // not matched
    setTimeout(()=>{
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      resetTurn();
    }, 700);
  }
}

function resetTurn(){
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function restartGame(){
  setupBoard();
}

restartBtn.addEventListener('click', restartGame);

// init
setupBoard();