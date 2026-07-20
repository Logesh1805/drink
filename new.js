
  const products = [
    {
      day:"01", dayLabel:"DAY ONE", flavorTop:"BERRY", flavorBottom:"DETOX",
      title:"Berry<br>Detox", price:"$ 17.90",
      quote:"Start the week the way you mean to go on.",
      desc:"Antioxidant-rich berries kickstart your system gently, waking up digestion and giving your body a clean, energising reset.",
      ingredients:"strawberry, blueberry, beet, ginger",
      bg:"linear-gradient(160deg,#f3d6df,#e9b6c8)",
      fruitType:"berry",
      fruitColors:{skin:"#7e2350", flesh:"#c6437c", seed:"#3f0f2a", bg:"#e9b6c8"},
      liquidTop:"#c65a8f", liquidBottom:"#7e2e56"
    },
    {
      day:"02", dayLabel:"DAY TWO", flavorTop:"GRAPEFRUIT", flavorBottom:"DETOX",
      title:"Grapefruit<br>Detox", price:"$ 18.40",
      quote:"A sharp, citrus reset for a foggy morning.",
      desc:"Pink grapefruit and mint sweep away sluggishness, leaving your senses sharp and your gut lighter.",
      ingredients:"grapefruit, mint, cucumber, lime",
      bg:"linear-gradient(160deg,#ffd9c2,#ffb98f)",
      fruitType:"citrus",
      fruitColors:{skin:"#e8734a", flesh:"#ff9a7a", pith:"#ffe3d0", line:"#d9502a", bg:"#ffb98f"},
      liquidTop:"#ff9a6b", liquidBottom:"#d9502a"
    },
    {
      day:"03", dayLabel:"DAY THREE", flavorTop:"GOLD", flavorBottom:"DETOX",
      title:"Orange<br>Detox", price:"$ 19.90",
      quote:"Every now and then, everyone needs a spring cleaning cleanse.",
      desc:"Cleansing your gut of harmful bacteria will help you regrow healthy bacteria at a normal rate. Our detox helps you get clean.",
      ingredients:"carrot, pumpkin, apple, ginger, lemon",
      bg:"linear-gradient(160deg,#ffdca3,#ffb85a)",
      fruitType:"citrus",
      fruitColors:{skin:"#e08a1c", flesh:"#ffb84d", pith:"#fff0d2", line:"#c96f10", bg:"#ffb85a"},
      liquidTop:"#ffb02e", liquidBottom:"#e0790f"
    },
    {
      day:"04", dayLabel:"DAY FOUR", flavorTop:"LEMON", flavorBottom:"DETOX",
      title:"Lemon<br>Detox", price:"$ 19.90",
      quote:"Getting healthy is good for the mind, body, and soul.",
      desc:"A little bit of healthy food can go a long way. But healthy food needs a healthy gut. We have the perfect solution for you.",
      ingredients:"water, lime, artichoke, ginger",
      bg:"linear-gradient(160deg,#f5eb9f,#eddb4e)",
      fruitType:"citrus",
      fruitColors:{skin:"#d6c11a", flesh:"#f3e678", pith:"#fbf6c9", line:"#b9a411", bg:"#eddb4e"},
      liquidTop:"#f0dc3f", liquidBottom:"#c9b312"
    }
  ];

  let index = 0;
  let animating = false;

  const slideEl = document.getElementById('slide');
  const titleEl = document.getElementById('title');
  const priceEl = document.getElementById('price');
  const quoteEl = document.getElementById('quote');
  const descEl = document.getElementById('desc');
  const counterEl = document.getElementById('counter');
  const fruitCircleEl = document.getElementById('fruitCircle');
  const fruitPatternEl = document.getElementById('fruitPattern');
  const dayNumEl = document.getElementById('dayNum');
  const dayLabelEl = document.getElementById('dayLabel');
  const flavorNameEl = document.getElementById('flavorName');
  const ingredientsEl = document.getElementById('ingredients');
  const liquidGradient = document.querySelector('#liquid stop:nth-child(1)');
  const liquidGradient2 = document.querySelector('#liquid stop:nth-child(2)');
  const textColEl = document.querySelector('.text-col');
  const imageColEl = document.querySelector('.image-col');

 
  function citrusSlice(cx, cy, r, c){
    const segments = 10;
    let lines = '';
    for(let i=0;i<segments;i++){
      const a = (Math.PI*2/segments)*i;
      const x2 = cx + Math.cos(a)*(r*0.82);
      const y2 = cy + Math.sin(a)*(r*0.82);
      lines += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="${c.line}" stroke-width="${r*0.03}" opacity="0.55"/>`;
    }
    return `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="${c.skin}"/>
      <circle cx="${cx}" cy="${cy}" r="${r*0.9}" fill="${c.pith}"/>
      <circle cx="${cx}" cy="${cy}" r="${r*0.82}" fill="${c.flesh}"/>
      ${lines}
      <circle cx="${cx}" cy="${cy}" r="${r*0.1}" fill="${c.pith}" opacity="0.8"/>
    `;
  }


  function berryCluster(cx, cy, r, c){
    const berries = [
      [0,0,1], [0.6,0.2,0.8], [-0.55,0.3,0.75], [0.15,-0.6,0.7], [-0.3,-0.5,0.65], [0.55,-0.35,0.6]
    ];
    return berries.map(([dx,dy,s]) => {
      const bx = cx + dx*r, by = cy + dy*r, br = r*0.42*s;
      return `
        <circle cx="${bx}" cy="${by}" r="${br}" fill="${c.skin}"/>
        <circle cx="${bx}" cy="${by}" r="${br*0.72}" fill="${c.flesh}"/>
        <circle cx="${bx - br*0.3}" cy="${by - br*0.3}" r="${br*0.18}" fill="#ffffff" opacity="0.5"/>
        <circle cx="${bx}" cy="${by}" r="${br*0.1}" fill="${c.seed}"/>
      `;
    }).join('');
  }

  function buildFruitPattern(product){
    const c = product.fruitColors;
    const positions = [
      [70,80,105],[230,60,90],[330,140,95],[60,230,100],
      [200,220,120],[330,320,90],[100,340,95],[260,360,80],
      [10,150,80],[380,240,80]
    ];
    let shapes = `<rect x="0" y="0" width="400" height="400" fill="${c.bg}"/>`;
    positions.forEach(([x,y,r]) => {
      shapes += product.fruitType === 'berry' ? berryCluster(x,y,r,c) : citrusSlice(x,y,r,c);
    });
    return shapes;
  }

  function applyContent(){
    const p = products[index];
    slideEl.style.background = p.bg;
    titleEl.innerHTML = p.title;
    priceEl.textContent = p.price;
    quoteEl.textContent = p.quote;
    descEl.textContent = p.desc;
    fruitPatternEl.innerHTML = buildFruitPattern(p);
    dayNumEl.textContent = p.day;
    dayLabelEl.textContent = p.dayLabel;
    ingredientsEl.textContent = p.ingredients;
    flavorNameEl.innerHTML = p.flavorTop + '<tspan x="60" dy="12">' + p.flavorBottom + '</tspan>';
    liquidGradient.setAttribute('stop-color', p.liquidTop);
    liquidGradient2.setAttribute('stop-color', p.liquidBottom);

    counterEl.innerHTML = '<span class="counter-flip">' + (index+1) + "/" + products.length + '</span>';
  }

  function goTo(newIndex, direction){
    if(animating) return;
    animating = true;
    index = newIndex;

    const outText = direction === 'next' ? 'out-next' : 'out-prev';
    const outImg  = direction === 'next' ? 'out-next' : 'out-prev';
    const inText  = direction === 'next' ? 'in-next'  : 'in-prev';
    const inImg   = direction === 'next' ? 'in-next'  : 'in-prev';

    textColEl.classList.add(outText);
    imageColEl.classList.add(outImg);

    setTimeout(() => {
      applyContent();
      textColEl.classList.remove(outText);
      imageColEl.classList.remove(outImg);
      void textColEl.offsetWidth;
      textColEl.classList.add(inText);
      imageColEl.classList.add(inImg);

      setTimeout(() => {
        textColEl.classList.remove(inText);
        imageColEl.classList.remove(inImg);
        animating = false;
      }, 480);
    }, 320);
  } 

  document.getElementById('nextBtn').addEventListener('click', () => {
    goTo((index + 1) % products.length, 'next');
  });
  document.getElementById('prevBtn').addEventListener('click', () => {
    goTo((index - 1 + products.length) % products.length, 'prev');
  });

  applyContent();