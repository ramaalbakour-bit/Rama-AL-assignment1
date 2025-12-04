let foo = 0;
let bar = 0;

document.querySelector("button").addEventListener("click", function() {
  foo = Number(document.querySelectorAll("input")[0].value);// 0 första input fältet value hämtar nummer i boxen som användare har skrivit
  bar = Number(document.querySelectorAll("input")[1].value);
//Document.queryseletor("button")hittar första elementet på sidan
//Document.queryseletor("input") hittar alla <input>-element på sidan och skapar en lista av dem.
//
  console.log("Divide");
  let result = foo / bar;
  console.log(result);

  if (isNaN(result) || !isFinite(result)) {
    alert("You cant divide us!");
  }
});
