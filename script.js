let balance = 3500;
let inventory = [];

const rarities = ['Common','Rare','Epic','Legend','Mythic'];
const rarityColors = {'Common':'#cfd8e3','Rare':'#60a5ff','Epic':'#b574ff','Legend':'#ff8a65','Mythic':'#ffd54f'};

const skinsImages = [
  'https://i.imgur.com/PCxN9Gk.png',
  'https://i.imgur.com/1HgQ2cF.png',
  'https://i.imgur.com/k3Q2XfH.png',
  'https://i.imgur.com/8nX3QbR.png',
  'https://i.imgur.com/F3bVh1s.png',
  'https://i.imgur.com/3a5wZfU.png',
];

const cases = [];
for(let i=1;i<=50;i++){
  let price = 50 + i*100;
  if(price>10000) price=10000;
  cases.push({id:'case'+i, title:`Case #${i}`, price:price, pool: generateSkinsPool()});
}

function generateSkinsPool(){
  const skins = [];
  const numSkins = Math.floor(Math.random()*5)+5;
  for(let i=0;i<numSkins;i++){
    const rarity = rarities[Math.floor(Math.random()*rarities.length)];
    const name = rarity + " Skin " + Math.floor(Math.random()*1000);
    const price = rarity==='Common'?10: rarity==='Rare'?50: rarity==='Epic'?200: rarity==='Legend'?1000:5000;
    const img = skinsImages[Math.floor(Math.random()*skinsImages.length)];
    skins.push({name:name, rarity:rarity, price:price, img:img});
  }
  return skins;
}

function renderCases(){
  const grid = document.getElementById('casesGrid');
  grid.innerHTML='';
  cases.forEach(c=>{
    const div = document.createElement('div');
    div.className='case-card';
    div.innerHTML=`<img src="https://i.imgur.com/PCxN9Gk.png" alt="${c.title}">
      <h4>${c.title}</h4>
      <p>${c.price} UC</p>
      <button onclick="openCase('${c.id}')">Открыть</button>`;
    grid.appendChild(div);
  });
}

function openCase(caseId){
  const c = cases.find(x=>x.id===caseId);
  if(balance<c.price){alert("Недостаточно UC!"); return;}
  balance -= c.price;
  updateBalance();

  const skin = c.pool[Math.floor(Math.random()*c.pool.length)];
  inventory.push(skin);
  updateInventory();
  animateDrop(skin);
}

function animateDrop(skin){
  const win = document.getElementById('win');
  win.innerHTML=`Выпадает <span style="color:${rarityColors[skin.rarity]}">${skin.name} (${skin.rarity}) - ${skin.price} UC</span>`;
  const img = document.createElement('img');
  img.src = skin.img;
  img.style.width='200px';
  img.style.height='100px';
  img.style.marginTop='10px';
  win.appendChild(img);
  img.animate([{transform:'scale(0)'},{transform:'scale(1)'}], {duration:500});
}

function updateInventory(){
  const inv = document.getElementById('invList');
  inv.innerHTML='';
  inventory.forEach((it,i)=>{
    const div = document.createElement('div');
    div.innerHTML=`<p style="color:${rarityColors[it.rarity]}">${it.name} (${it.rarity}) - ${it.price} UC <button onclick="sell(${i})">Продать</button></p>`;
    inv.appendChild(div);
  });
}

function sell(i){
  balance += inventory[i].price;
  inventory.splice(i,1);
  updateBalance();
  updateInventory();
}

function updateBalance(){document.querySelector('header span').innerText=balance;}
function showPage(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active')); document.getElementById(id).classList.add('active');}

renderCases();
updateInventory();
updateBalance();
