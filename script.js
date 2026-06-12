// floating marigold petals
const symbols = ['🌼','🌸','✿'];
const colors = ['#D4A017','#E8B84B','#C28E0E'];
for(let i=0;i<18;i++){
  const p = document.createElement('div');
  p.className='petal';
  p.textContent = symbols[Math.floor(Math.random()*symbols.length)];
  p.style.left = Math.random()*100+'vw';
  p.style.fontSize = (14+Math.random()*16)+'px';
  p.style.animationDuration = (8+Math.random()*10)+'s';
  p.style.animationDelay = (Math.random()*10)+'s';
  p.style.color = colors[Math.floor(Math.random()*colors.length)];
  document.body.appendChild(p);
}
