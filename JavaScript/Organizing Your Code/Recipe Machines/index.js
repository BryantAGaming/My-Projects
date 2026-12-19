function sayHello(name) {
  let result = `Hello ${name}`;
  console.log(result);
}

sayHello("Bryant");
sayHello("Ivana");
sayHello("Alessia");
sayHello("Ben");
sayHello("Sammy");
sayHello("Mitre");
sayHello("Marcy");
sayHello("Blake");
sayHello("Darius (Dary)");
sayHello("Jutin");
sayHello("Chole");
sayHello("Willam");
sayHello("Amelia");
sayHello("Hudson (Huddoson)");
sayHello("Ms Christana");

function repeatName(name, numberOfTimes) {
  for (let i = 0; i < numberOfTimes; i++) {
    console.log(name);
  }
}

repeatName("Bob", 20);

function timesName(names, numberTimes) {
  for (let i = 0; i < numberTimes; i++) {
    console.log(names);
  }
}

timesName(`Hello ${names}`, 300);
