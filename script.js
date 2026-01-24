const btnOne = document.querySelector(".one");
const btnTwo = document.querySelector(".two");
const btnThree = document.querySelector(".three");
const btnRandom = document.querySelector(".random");
const changeBody = document.querySelector("body");

const coloredButtons = function (color) {
  changeBody.style.backgroundColor = color;
};

btnOne.addEventListener("click", () => coloredButtons("green"));

btnTwo.addEventListener("click", () => coloredButtons("red"));
btnThree.addEventListener("click", () => coloredButtons("blue"));

const randomColor = () => {
  const red = Math.round(Math.random() * 255 + 1);
  const green = Math.round(Math.random() * 255 + 1);
  const blue = Math.round(Math.random() * 255 + 1);
  const color = `rgb(${red},${green}, ${blue})`;
  changeBody.style.backgroundColor = color;
};
btnRandom.addEventListener("click", randomColor);

// old think

// let hexColorCode = "";

// const handelColorRandom = function () {
//   let hexNumbers = [
//     "0",
//     "1",
//     "2",
//     "3",
//     "4",
//     "5",
//     "6",
//     "7",
//     "8",
//     "9",
//     "A",
//     "B",
//     "C",
//     "D",
//     "E",
//     "F",
//   ];
//   // handel hex-code of colors
//   for (let i = 0; i < 6; i++) {
//     // make a random color
//     let randomIndex = Math.floor(Math.random() * hexNumbers.length);
//     hexColorCode += hexNumbers[randomIndex];
//   }
//   change.style.backgroundColor = "#" + hexColorCode;
//   //   console.log((change.style.backgroundColor = hexColorCode));
//   //   console.log(change.style.backgroundColor);
//   //   change.style.backgroundColor;
// };

// btnRandom.addEventListener("click", () => {
//   handelColorRandom();
//   hexColorCode = "";
// });
