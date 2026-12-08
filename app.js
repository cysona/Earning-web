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
function start(m){mode=m;board=Array(9).fill('');turn='X';finished=false;paint();banner.classList.add('hidden');gamePanel.classList.remove('hidden');document.getElementById('homePage').classList.remove('active-page');document.querySelector('.games')?.classList.add('hidden');gameTitle.textContent=m==='single'?'YOUR TURN':'PLAYER X’S TURN';gameMessage.textContent=m==='single'?'You are X. Computer is O.':'X starts. Take turns on this device.';gamePanel.scrollIntoView({behavior:'smooth',block:'center'});}
function reset(){board=Array(9).fill('');turn='X';finished=false;paint();banner.classList.add('hidden');gameTitle.textContent=mode==='single'?'YOUR TURN':'PLAYER X’S TURN';gameMessage.textContent='New round started.';}
cells.forEach((c,i)=>c.addEventListener('click',()=>play(i)));
document.getElementById('singleBtn').addEventListener('click',()=>start('single'));
document.getElementById('twoBtn').addEventListener('click',()=>start('two'));
document.getElementById('restartBtn').addEventListener('click',reset);
document.getElementById('backBtn').addEventListener('click',()=>{gamePanel.classList.add('hidden');document.querySelector('.games')?.classList.remove('hidden');document.getElementById('homePage').classList.add('active-page');});
function openPage(name){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active-page'));document.getElementById(name+'Page').classList.add('active-page');gamePanel.classList.add('hidden');document.querySelectorAll('.bottom-nav a').forEach(a=>a.classList.toggle('active',a.dataset.page===name));if(name==='redeem')saveCoins();window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('[data-page]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openPage(a.dataset.page);}));
document.querySelectorAll('.reward').forEach(btn=>btn.addEventListener('click',()=>alert(`${btn.dataset.name}\\nRequired: ${Number(btn.dataset.cost).toLocaleString('en-IN')} demo coins.\\nReal redemption is not active yet.`)));
document.getElementById('copyCode').addEventListener('click',async()=>{const code=document.getElementById('refCode').value;try{await navigator.clipboard.writeText(code);alert('Demo code copied. Referral tracking is not active yet.');}catch(e){alert('Your demo referral code: '+code);}});
document.getElementById('shareLink').addEventListener('click',async()=>{const shareData={title:'Join Earnig',text:'Try the Earnig game website! Referral tracking is not active yet.',url:location.href};if(navigator.share){try{await navigator.share(shareData);}catch(e){}}else{alert('Share is not supported in this browser. Copy the demo code instead.');}});
document.getElementById('redeemBalance').textContent=coins;
