
const makeGrid = (size) => {
  const gridContainer = document.querySelector('.grid');
  const squareSize = size / gridContainer.offsetWidth;
  for (let i = 0; i < size; i++) {
    const line = document.createElement('div');
    line.classList.add("line");
    for (let j = 0; j < size; j++) {
      const square = document.createElement('div');
      square.classList.add("square");
      line.appendChild(square);
    };
    gridContainer.appendChild(line);
  };
};

makeGrid(16);



