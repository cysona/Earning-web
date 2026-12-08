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
function result(title,msg,line=[]){finished=true;gameTitle.textContent=title;gameMessage.textContent=msg;banner.textContent=title;banner.classList.remove('hidden');line.forEach(i=>cells[i].classList.add('winning-cell'));}
function check(){const w=winner();if(w){if(mode==='single'&&w.symbol==='X'){coins+=20;saveCoins();result('YOU WIN! 🎉','Demo coins +20',w.line);}else if(mode==='single'){result('COMPUTER WINS','Try again!',w.line);}else{result(`PLAYER ${w.symbol} WINS! 🎉`,`Player ${w.symbol} won this match.`,w.line);}return true;}if(board.every(Boolean)){if(mode==='single'){coins+=5;saveCoins();}result('IT’S A DRAW!','Round complete.');return true;}return false;}
function play(i){if(finished||board[i])return;board[i]=turn;paint();if(check())return;turn=turn==='X'?'O':'X';gameTitle.textContent=mode==='single'?(turn==='X'?'YOUR TURN':'COMPUTER’S TURN'):`PLAYER ${turn}’S TURN`;if(mode==='single'&&turn==='O')setTimeout(computer,400);}
function computer(){if(finished)return;const empty=board.map((v,i)=>v?null:i).filter(i=>i!==null);if(!empty.length)return;board[empty[Math.floor(Math.random()*empty.length)]]='O';paint();if(check())return;turn='X';gameTitle.textContent='YOUR TURN';}
function start(m){mode=m;board=Array(9).fill('');turn='X';finished=false;paint();banner.classList.add('hidden');gamePanel.classList.remove('hidden');gamePanel.hidden=false;document.getElementById('homePage').hidden=true;document.getElementById('homePage').classList.remove('active-page');gameTitle.textContent=m==='single'?'YOUR TURN':'PLAYER X’S TURN';gameMessage.textContent=m==='single'?'You are X. Computer is O.':'X starts. Take turns on this device.';gamePanel.scrollIntoView({behavior:'smooth',block:'center'});}
function reset(){board=Array(9).fill('');turn='X';finished=false;paint();banner.classList.add('hidden');gameTitle.textContent=mode==='single'?'YOUR TURN':'PLAYER X’S TURN';gameMessage.textContent='New round started.';}
cells.forEach((c,i)=>c.addEventListener('click',()=>play(i)));
document.getElementById('singleBtn').addEventListener('click',()=>start('single'));
document.getElementById('twoBtn').addEventListener('click',()=>start('two'));
document.getElementById('restartBtn').addEventListener('click',reset);
document.getElementById('backBtn').addEventListener('click',()=>{gamePanel.classList.add('hidden');gamePanel.hidden=true;document.getElementById('homePage').hidden=false;document.getElementById('homePage').classList.add('active-page');document.querySelector('.games')?.classList.remove('hidden');});

const pageIds=['homePage','adsPage','redeemPage','referralPage'];
function openPage(name){
 const id=name+'Page'; if(!pageIds.includes(id))return;
 pageIds.forEach(pid=>{const p=document.getElementById(pid);p.hidden=pid!==id;p.classList.toggle('active-page',pid===id);});
 gamePanel.hidden=true;gamePanel.classList.add('hidden');
 document.querySelectorAll('.bottom-nav a[data-page]').forEach(a=>a.classList.toggle('active',a.dataset.page===name));
 if(name==='redeem')document.getElementById('redeemBalance').textContent=coins;
 window.scrollTo(0,0);
}
document.querySelectorAll('[data-page]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openPage(a.dataset.page);}));
pageIds.forEach(id=>{const p=document.getElementById(id);p.hidden=id!=='homePage';p.classList.toggle('active-page',id==='homePage');});
gamePanel.hidden=true;gamePanel.classList.add('hidden');
document.getElementById('redeemBalance').textContent=coins;

const modal=document.getElementById('rewardModal');
document.querySelectorAll('.gem-button').forEach(btn=>btn.addEventListener('click',()=>{
 document.getElementById('modalTitle').textContent=btn.dataset.reward;
 document.getElementById('modalValue').textContent=btn.dataset.value;
 document.getElementById('modalCost').textContent=Number(btn.dataset.cost).toLocaleString('en-IN')+' coins';
 modal.classList.remove('hidden');
}));
function closeModal(){modal.classList.add('hidden');}
document.getElementById('closeModal').addEventListener('click',closeModal);
document.getElementById('modalDone').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});
document.getElementById('copyCode').addEventListener('click',async()=>{const code=document.getElementById('refCode').value;try{await navigator.clipboard.writeText(code);alert('Demo code copied. Real referral tracking is not active yet.');}catch(e){alert('Demo referral code: '+code);}});
document.getElementById('shareLink').addEventListener('click',async()=>{const shareData={title:'Join Earnig',text:'Try the Earnig game website!',url:location.href};if(navigator.share){try{await navigator.share(shareData);}catch(e){}}else{alert('Share is not supported. Copy the demo code instead.');}});
