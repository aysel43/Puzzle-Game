document.addEventListener("DOMContentLoaded", () => {
  // prob dont need these anymore... but im cautious... and don't want gaps in my grid...
  // I think my issue with the grid spacing was due to the fact that I can't really set the grid item height/width
  // and then have my gridstack.init follow that...
  // 
  // I think what would be good revisal in the future...
  // refactor the script where it lets you set a var of the grid item width
  // then set the column #s in the gridstack.init like normal
  // what the script will ultimately do is take these two numbers e.g. 100 {px} x 8 {columns}
  // and then add them togehter to then set the grid container to that number e.g. 800px
  //
  // 
  document.documentElement.style.setProperty('--gs-column-width', '100px');
  document.documentElement.style.setProperty('--gs-cell-height', '75px');
  document.documentElement.style.setProperty('--gs-item-margin-left', '0px');
  document.documentElement.style.setProperty('--gs-item-margin-right', '0px');
  document.documentElement.style.setProperty('--gs-item-margin-top', '0px');
  document.documentElement.style.setProperty('--gs-item-margin-bottom', '0px');

  GridStack.init({
    column: 8,
    cellHeight: 75,
    margin: 0,
    float: true,
    disableResize: true,
  });

  //  replace this or add new .gifs with a 400x300 size
  const gifOptions = [
    
    'https://imgeasy.com/share/HV7bieFKo6fdSGhuG5BG.jpg',
    'https://imgeasy.com/share/43K62Sv1TIfNLOUzw8nV.jpg',
    'https://imgeasy.com/share/JGG96ZFCx5OwK3fxKgrY.jpg',
    'https://imgeasy.com/share/mXnInNTZkPHNq4Esy5bK.jpg',
    'https://imgeasy.com/share/Yw7L9exYHd9zZ6su4Muy.jpg',
    'https://imgeasy.com/share/374WuE3ZeUj59wem1gmo.jpg',
    'https://imgeasy.com/share/4QsHWTa1NWIzDZgONSp4.jpg',

  ];

  const selectedGif = gifOptions[Math.floor(Math.random() * gifOptions.length)];

  // === 5. Generate shuffled background positions ===
  const positions = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      positions.push({ x: -100 * col, y: -75 * row });
    }
  }

  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [positions[i], positions[j]] = [positions[j], positions[i]];
  }

  const puzzles = document.querySelectorAll('.grid-stack-item-content');
  puzzles.forEach((el, i) => {
    const pos = positions[i];
    el.style.backgroundImage = `url('${selectedGif}')`;
    el.style.backgroundSize = '400px 300px';
    el.style.backgroundPosition = `${pos.x}px ${pos.y}px`;
  });
});

//     el.style.backgroundImage = "url('https://imgeasy.com/share/xo1GEQAQBWDbNyCOi5nB.gif')";
//     el.style.backgroundSize = "400px 300px";
//     el.style.backgroundPosition = `${pos.x}px ${pos.y}px`;
//   });
// });
