//Emne 2 uke 2

//Oppgave 1
updateView();
function updateView() {
  const app = document.querySelector<HTMLDivElement>("#app")!;
  app.innerHTML = /*HTML*/ `
    ${add(1,1)}
  `;
}
//Common named function
function add(a: number, b: number): number {
  return a + b;
}
//Anonymous function saved in variable
const add2 = function (a: number, b: number): number {
  return a + b;
};
//Changing to lambda expression
const add3 = (a: number, b: number): number => {
  return a + b;
};
//This is the same as add3, just shortened
const add4 = (a: number, b: number) => a + b;
//Check the result in the console, 
//more complicated to show in innerHTML than the common named function
setTimeout(function () { console.log(add2 (2,1)); }, 1000);
setTimeout(function () { console.log(add3 (3,1)); }, 2000);
setTimeout(function () { console.log(add4 (4,1)); }, 3000);

//Oppgave 2

//A function is just a value and values can be sent as parameters
type NumberToNumber = (x: number) => number;

const double = (apple: NumberToNumber) => apple(4)*2;
const addOne = (banana: number) => banana +1;
console.log(double(addOne));
