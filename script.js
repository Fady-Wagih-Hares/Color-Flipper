const btnOne = document.querySelector(".one");
const btnTwo = document.querySelector(".two");
const btnThree = document.querySelector(".three");
const btnRandom = document.querySelector(".random");
let change = document.querySelector("body");
console.log(btnOne, btnTwo, btnThree, btnRandom);

btnOne.addEventListener("click", function () {
  change.style.backgroundColor = "green";
});

btnTwo.addEventListener("click", function () {
  change.style.backgroundColor = "red";
});
btnThree.addEventListener("click", function () {
  change.style.backgroundColor = "blue";
});
let hexColorCode = "";

const handelColorRandom = function () {
  let hexNumbers = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
  ];
  // handel hex-code of colors
  for (let i = 0; i < 6; i++) {
    // make a random color
    let randomIndex = Math.floor(Math.random() * hexNumbers.length);
    hexColorCode += hexNumbers[randomIndex];
  }
  change.style.backgroundColor = "#" + hexColorCode;
  //   console.log((change.style.backgroundColor = hexColorCode));
  //   console.log(change.style.backgroundColor);
  //   change.style.backgroundColor;
};

btnRandom.addEventListener("click", () => {
  handelColorRandom();
  hexColorCode = "";
});
