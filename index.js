
const makeGrid = (size) => {
  const gridContainer = document.querySelector('.grid');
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

  gridContainer.addEventListener('mouseover', (e) => {
    const square = e.target;
    square.classList.add("active");
  });

};

const changeSideLength = (size) => {
  const gridContainer = document.querySelector('.grid');
  gridContainer.replaceChildren();
  makeGrid(size)
}

const chooseSideLength = () => {
  const button = document.querySelector('button.size');
  button.addEventListener('click', (e) => {
    let size = prompt("Choose grid side length. Type an integer number between 5 and 100.");
    while (![...size].every(v => "0123456789".includes(v)) || parseInt(size) < 5 || parseInt(size) > 100) {
      console.log(size)
      size = prompt("Invalid input. Grid side length must be an integer number between 1 and 100.");
    };
    changeSideLength(parseInt(size));
  });
};

makeGrid(128);
chooseSideLength();



