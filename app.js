const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="names">Ada\nGrace\nLinus\nKen</textarea><button id="pick">Pick Random</button>';
let history=[];
function pick(){const names=document.getElementById('names').value.split('\n').map(s=>s.trim()).filter(Boolean);if(!names.length){out.textContent='Add at least one name';return;}const winner=names[Math.floor(Math.random()*names.length)];history.unshift(winner);history=history.slice(0,8);out.textContent=`Winner: ${winner}\nRecent picks:\n${history.map((n,i)=>`${i+1}. ${n}`).join('\n')}`}
ui.onclick=e=>{if(e.target.id==='pick')pick()};pick();
