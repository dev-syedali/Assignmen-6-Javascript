// 1. Array → String and String -> Array
let arr = ["a", "b", "c"];
let str = "";

for (let i = 0; i < arr.length; i++) {
  str += arr[i];

  if (i !== arr.length - 1) {
    str += ",";
  }
}

console.log("Array to String:");
console.log(str);

let inputString = "a,b,c";
let newArr = [];
let temp = "";

for (let i = 0; i < inputString.length; i++) {
  if (inputString[i] !== ",") {
    temp += inputString[i];
  } else {
    newArr[newArr.length] = temp;
    temp = "";
  }
}

newArr[newArr.length] = temp;

console.log("String to Array:");
console.log(newArr);

// 2. Sort Array (Ascending & Descending)
let numbers = [89, 26, 98, 16];

// Ascending Order

for (let i = 0; i < numbers.length; i++) {
  for (let j = i + 1; j < numbers.length; j++) {
    if (numbers[i] > numbers[j]) {
      let temp = numbers[i];
      numbers[i] = numbers[j];
      numbers[j] = temp;
    }
  }
}

console.log("Ascending Order:");
console.log(numbers);


// Descending Order

let desc = [5, 2, 9, 1];

for (let i = 0; i < desc.length; i++) {
  for (let j = i + 1; j < desc.length; j++) {
    if (desc[i] < desc[j]) {
      let temp = desc[i];
      desc[i] = desc[j];
      desc[j] = temp;
    }
  }
}

console.log("Descending Order:");
console.log(desc);

// 3. Replace Word in String
let sentence = "My name is warisha . my warisha";
let target = "warisha";
let replacement = "Ali";

let result = "";
let i = 0;

while (i < sentence.length) {

  let match = true;

  for (let j = 0; j < target.length; j++) {
    if (sentence[i + j] !== target[j]) {
      match = false;
      break;
    }
  }

  if (match) {
    result += replacement;
    i += target.length;
  } else {
    result += sentence[i];
    i++;
  }
}

console.log("Replaced String:");
console.log(result);