const cells=[...document.querySelectorAll('.cell')];
const gamePanel=document.getElementById('gamePanel');
const gameTitle=document.getElementById('gameTitle');
const gameMessage=document.getElementById('gameMessage');
const coinCount=document.getElementById('coinCount');
let board=Array(9).fill('');
let mode='single';
let turn='X';
let finished=false;
let coins=Number(localStorage.getItem('earnigDemoCoins')||0);
coinCount.textContent=coins;
const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function winner(){for(const line of wins){const [a,b,c]=line;if(board[a]&&board[a]===board[b]&&board[a]===board[c])return board[a]}return null}
function paint(){cells.forEach((cell,i)=>cell.textContent=board[i]);}
function finish(result){finished=true;if(result==='X'){gameMessage.textContent='X wins!';if(mode==='single'){coins+=20;saveCoins();gameMessage.textContent='You win! Demo coins +20';}}else if(result==='O'){gameMessage.textContent=mode==='single'?'Computer wins. Try again!':'O wins!';}else{gameMessage.textContent='Draw!';if(mode==='single'){coins+=5;saveCoins();gameMessage.textContent='Draw! Demo coins +5';}}}
function saveCoins(){localStorage.setItem('earnigDemoCoins',String(coins));coinCount.textContent=coins;}
function play(index){if(finished||board[index])return;board[index]=turn;paint();let result=winner();if(result){finish(result);return}if(board.every(Boolean)){finish('draw');return}turn=turn==='X'?'O':'X';gameTitle.textContent=mode==='single'?(turn==='X'?'Your turn':'Computer thinking…'):`${turn}'s turn`;if(mode==='single'&&turn==='O'){setTimeout(computerMove,450)}}
function computerMove(){if(finished)return;let empty=board.map((v,i)=>v?null:i).filter(v=>v!==null);if(!empty.length)return;let choice=empty[Math.floor(Math.random()*empty.length)];board[choice]='O';paint();let result=winner();if(result){finish(result);return}if(board.every(Boolean)){finish('draw');return}turn='X';gameTitle.textContent='Your turn';}
function start(which){mode=which;board=Array(9).fill('');turn='X';finished=false;paint();gamePanel.classList.remove('hidden');document.querySelector('.games').classList.add('hidden');gameTitle.textContent=which==='single'?'Your turn':'X starts';gameMessage.textContent=which==='single'?'You are X. Computer is O.':'Take turns on this device.';gamePanel.scrollIntoView({behavior:'smooth',block:'center'});}
function reset(){board=Array(9).fill('');turn='X';finished=false;paint();gameTitle.textContent=mode==='single'?'Your turn':'X starts';gameMessage.textContent='New game started.'}
cells.forEach((cell,i)=>cell.addEventListener('click',()=>play(i)));
document.getElementById('singleBtn').addEventListener('click',()=>start('single'));
document.getElementById('twoBtn').addEventListener('click',()=>start('two'));
document.getElementById('restartBtn').addEventListener('click',reset);
document.getElementById('backBtn').addEventListener('click',()=>{gamePanel.classList.add('hidden');document.querySelector('.games').classList.remove('hidden')});
document.getElementById('adBtn').addEventListener('click',()=>alert('Ads are not connected in this demo. No coins have been added.'));
document.getElementById('redeemLink').addEventListener('click',e=>{e.preventDefault();alert('Redeem will be added after the secure rewards system is ready.')});
document.getElementById('referralLink').addEventListener('click',e=>{e.preventDefault();alert('Referral system will be added in a later step.')});
