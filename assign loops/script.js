function showOutput(text) {
  document.getElementById("output").innerHTML = text;
}

// FOR LOOP
function forLoop() {
  let result = "<b>FOR LOOP</b><br>";
  for (let i = 1; i <= 5; i++) {
    result += i + "<br>";
  }
  showOutput(result);
}

// WHILE LOOP
function whileLoop() {
  let result = "<b>WHILE LOOP</b><br>";
  let i = 1;
  while (i <= 5) {
    result += i + "<br>";
    i++;
  }
  showOutput(result);
}

// DO WHILE LOOP
function doWhileLoop() {
  let result = "<b>DO WHILE LOOP</b><br>";
  let i = 1;
  do {
    result += i + "<br>";
    i++;
  } while (i <= 5);
  showOutput(result);
}

// NESTED FOR LOOP
function nestedFor() {
  let result = "<b>NESTED FOR LOOP</b><br>";
  for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
      result += "* ";
    }
    result += "<br>";
  }
  showOutput(result);
}

// FOR OF LOOP
function forOfLoop() {
  let fruits = ["Apple", "Banana", "Mango"];
  let result = "<b>FOR OF LOOP</b><br>";
  for (let fruit of fruits) {
    result += fruit + "<br>";
  }
  showOutput(result);
}

// FOR IN LOOP
function forInLoop() {
  let person = {
    name: "Prajwal",
    age: 22,
    city: "Mysore"
  };

  let result = "<b>FOR IN LOOP</b><br>";
  for (let key in person) {
    result += key + ": " + person[key] + "<br>";
  }
  showOutput(result);
}