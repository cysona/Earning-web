const cells=[...document.querySelectorAll('.cell')];
const gamePanel=document.getElementById('gamePanel');
const gameTitle=document.getElementById('gameTitle');
const gameMessage=document.getElementById('gameMessage');
const coinCount=document.getElementById('coinCount');
let board=Array(9).fill(''),mode='single',turn='X',finished=false;
let coins=Number(localStorage.getItem('earnigDemoCoins')||0);
coinCount.textContent=coins;
const lines=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const banner=document.getElementById('resultBanner');
function winner(){for(const line of lines){const[a,b,c]=line;if(board[a]&&board[a]===board[b]&&board[a]===board[c])return{symbol:board[a],line};}return null;}
function paint(){cells.forEach((c,i)=>{c.textContent=board[i];c.classList.remove('winning-cell','x-cell','o-cell');if(board[i]==='X')c.classList.add('x-cell');if(board[i]==='O')c.classList.add('o-cell');});}
function saveCoins(){localStorage.setItem('earnigDemoCoins',String(coins));coinCount.textContent=coins;document.getElementById('redeemBalance').textContent=coins;}
function result(title,msg,line=[]){finished=true;gameTitle.textContent=title;gameMessage.textContent=msg;banner.textContent=title;banner.classList.remove('hidden','win-result','draw-result');banner.classList.add(title.includes('DRAW')?'draw-result':'win-result');line.forEach(i=>cells[i].classList.add('winning-cell'));}
function check(){const w=winner();if(w){if(mode==='single'&&w.symbol==='X'){coins+=20;saveCoins();result('YOU WIN! 🎉','Demo coins +20',w.line);}else if(mode==='single'){result('COMPUTER WINS','Try again!',w.line);}else{result(`PLAYER ${w.symbol} WINS! 🎉`,`Player ${w.symbol} won this match.`,w.line);}return true;}if(board.every(Boolean)){if(mode==='single'){coins+=5;saveCoins();}result('IT’S A DRAW!','Round complete.');return true;}return false;}
function play(i){if(finished||board[i])return;board[i]=turn;paint();if(check())return;turn=turn==='X'?'O':'X';gameTitle.textContent=mode==='single'?(turn==='X'?'YOUR TURN':'COMPUTER’S TURN'):`PLAYER ${turn}’S TURN`;if(mode==='single'&&turn==='O')setTimeout(computer,400);}
function computer(){if(finished)return;const empty=board.map((v,i)=>v?null:i).filter(i=>i!==null);if(!empty.length)return;board[empty[Math.floor(Math.random()*empty.length)]]='O';paint();if(check())return;turn='X';gameTitle.textContent='YOUR TURN';}
function start(m){mode=m;board=Array(9).fill('');turn='X';finished=false;paint();banner.classList.add('hidden');gamePanel.classList.remove('hidden');gamePanel.hidden=false;document.getElementById('homePage').classList.remove('active-page');document.getElementById('homePage').hidden=true;document.querySelector('.games')?.classList.add('hidden');gameTitle.textContent=m==='single'?'YOUR TURN':'PLAYER X’S TURN';gameMessage.textContent=m==='single'?'You are X. Computer is O.':'X starts. Take turns on this device.';gamePanel.scrollIntoView({behavior:'smooth',block:'center'});}
function reset(){board=Array(9).fill('');turn='X';finished=false;paint();banner.classList.add('hidden');gameTitle.textContent=mode==='single'?'YOUR TURN':'PLAYER X’S TURN';gameMessage.textContent='New round started.';}
cells.forEach((c,i)=>c.addEventListener('click',()=>play(i)));
document.getElementById('singleBtn').addEventListener('click',()=>start('single'));
document.getElementById('twoBtn').addEventListener('click',()=>start('two'));
document.getElementById('restartBtn').addEventListener('click',reset);
document.getElementById('backBtn').addEventListener('click',()=>{gamePanel.classList.add('hidden');gamePanel.hidden=true;document.querySelector('.games')?.classList.remove('hidden');document.getElementById('homePage').classList.add('active-page');document.getElementById('homePage').hidden=false;});

const pageIds = ['homePage', 'adsPage', 'redeemPage', 'referralPage'];

function openPage(name) {
  const targetId = name + 'Page';
  if (!pageIds.includes(targetId)) return;

  // Explicitly hide every screen first, then show only the requested screen.
  pageIds.forEach(id => {
    const page = document.getElementById(id);
    if (page) {
      page.classList.toggle('active-page', id === targetId);
      page.hidden = id !== targetId;
    }
  });

  const gamePanel = document.getElementById('gamePanel');
  if (gamePanel) gamePanel.hidden = true;

  document.querySelectorAll('.bottom-nav a[data-page]').forEach(link => {
    const active = link.dataset.page === name;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  window.scrollTo({ top: 0, behavior: 'instant' });
  if (name === 'redeem') {
    const balance = document.getElementById('redeemBalance');
    if (balance) balance.textContent = coins;
  }
}

document.querySelectorAll('.bottom-nav a[data-page], .brand[data-page]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    openPage(link.dataset.page);
  });
});

// Force a clean initial state even if the browser restores an old scroll position.
pageIds.forEach(id => {
  const page = document.getElementById(id);
  if (page) {
    const isHome = id === 'homePage';
    page.hidden = !isHome;
    page.classList.toggle('active-page', isHome);
  }
});
document.getElementById('gamePanel').hidden = true;
document.querySelectorAll('.reward').forEach(btn=>btn.addEventListener('click',()=>alert(`${btn.dataset.name}\\nRequired: ${Number(btn.dataset.cost).toLocaleString('en-IN')} demo coins.\\nReal redemption is not active yet.`)));
document.getElementById('copyCode').addEventListener('click',async()=>{const code=document.getElementById('refCode').value;try{await navigator.clipboard.writeText(code);alert('Demo code copied. Referral tracking is not active yet.');}catch(e){alert('Your demo referral code: '+code);}});
document.getElementById('shareLink').addEventListener('click',async()=>{const shareData={title:'Join Earnig',text:'Try the Earnig game website! Referral tracking is not active yet.',url:location.href};if(navigator.share){try{await navigator.share(shareData);}catch(e){}}else{alert('Share is not supported in this browser. Copy the demo code instead.');}});
document.getElementById('redeemBalance').textContent=coins;
