const array = [1, 5, 3, 4, 5, 2];

array.push(7);
array.shift();
const even = array.filter((n) => n % 2 === 0);
const multipliedNumbers = array.map((n) => n * 5);
const average = array.reduce((a, b) => a + b) / array.length;
const sorted = array.sort();
console.log(average);
console.log(array);
console.log(even);
console.log(multipliedNumbers);
console.log(sorted);

const celebrities = [
  {
    name: "Сollapse",
    age: 23,
    role: "hardLane",
  },
  {
    name: "EvilArthas",
    age: 34,
    role: "easyLane",
  },
  {
    name: "RAMZES666",
    age: 17,
    role: "easyLane",
  },
  {
    name: "ALOHADANCE",
    age: 28,
    role: "semiSup",
  },
  {
    name: "Miracle",
    age: 28,
    role: "midLane",
  },
  {
    name: "TOPSON",
    age: 27,
    role: "midLane",
  },
  {
    name: "Nix",
    age: 28,
    role: "midLane",
  },
  {
    name: "SeregaPirat",
    age: 28,
    role: "easylane",
  },
  {
    name: "StariyBog",
    age: 26,
    role: "midLane",
  },
  {
    name: "Golovach",
    age: 30,
    role: "easylane",
  },
];

const names = celebrities.map(function (person) {
  return person.name;
});
console.log("Имена:", names);

const descriptions = celebrities.map(function (person) {
  return person.name + " play on " + person.role;
});
console.log("Описание:", descriptions);

let oldest = celebrities[0];
let youngest = celebrities[0];

for (let i = 1; i < celebrities.length; i++) {
  if (celebrities[i].age > oldest.age) {
    oldest = celebrities[i];
  }
  if (celebrities[i].age < youngest.age) {
    youngest = celebrities[i];
  }
}

console.log("Самый старший:", oldest.name, "-", oldest.age);
console.log("Самый младший:", youngest.name, "-", youngest.age);

let ageDifference = oldest.age - youngest.age;
console.log("Разница в возрасте:", ageDifference);

let hasMinor = celebrities.some(function (person) {
  return person.age < 18;
});
console.log("Есть ли несовершеннолетние:", hasMinor);

let olderThan20 = celebrities.filter(function (person) {
  return person.age > 20;
});
console.log("Старше 20 лет:", olderThan20);
