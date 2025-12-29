
const rgbaToStr = (r, g, b, a) => `rgba(${r}, ${g}, ${b}, ${a ? a : 1})`;

const rgbaToArr = (rgbaStr) => rgbaStr
  .replace("rgba(", "")
  .replace("rgb(", "")
  .replace(")", "")
  .split(", ")
  .map(parseFloat);

const getCurColor = () => {
    const colorImage = document.querySelector('.color-image');
    const backgroundColor = colorImage.style.backgroundColor;
    const curColor = rgbaToArr(backgroundColor);
    if (curColor.length === 3) curColor.push(1);
    return curColor
}

const addColors = (oldRGB, addRGBA) => {
  const opacity = addRGBA[3];
  let newRGBA = [];
  for (let i=0; i<3; i++) {
    newRGBA.push(addRGBA[i] * opacity + oldRGB[i] * (1 - opacity));
  };
  return newRGBA;
}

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
    const newColor = getCurColor();
    const oldColor = square.style?.backgroundColor ? rgbaToArr(square.style.backgroundColor) : [255, 255, 255];
    square.style.backgroundColor = rgbaToStr(...addColors(oldColor, newColor));
  });
};

const changeSideLength = (size) => {
  const gridContainer = document.querySelector('.grid');
  gridContainer.replaceChildren();
  makeGrid(size, getCurColor());
};

const changeColor = (rgba, value) => {
  const rgbaArr = getCurColor();
  let newRGBAArr = [...rgbaArr];
  const indexRGBA = ['r', 'g', 'b', 'opacity'];
  newRGBAArr[indexRGBA.indexOf(rgba)] = value;
  const newRGBAStr = rgbaToStr(...newRGBAArr);

  const colorImage = document.querySelector('.color-image');
  colorImage.style.backgroundColor = newRGBAStr;
}

const changeFunction = (n, className) => {
  if (className === 'size') {
    changeSideLength(n);
  } else { // Change in color
    changeColor(className, n);
  }
}

const activateRangeInput = () => {
  const commands = document.querySelector('.commands');
  commands.addEventListener('input', (e) => {
    const value = e.target.value;
    const targetClass = e.target.className;
    changeFunction(parseFloat(value), targetClass);
  });
};

const initialColor = rgbaToStr(0, 0, 0, 1);

const colorImage = document.querySelector('.color-image');
colorImage.style.backgroundColor = initialColor;

makeGrid(16);
activateRangeInput();



