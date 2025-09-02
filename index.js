// Task 1
function addNumbers(a, b) {
  return a + b;
}

let result = addNumbers(5, 7)
console.log(result);

// Task 2
function calculateArea(width, height) {
  return width * height;
}

const rectangleWidth = 5;
const rectangleHeight = 10;
const area = calculateArea(rectangleWidth, rectangleHeight);
console.log(`The area of the rectangle is: ${area}`);

// Task 3
function greet(name) {
  console.log(`Hello, ${name}!`);
}

greet('Alice');
//Personname is not defined.
 greet(person.Name);

// Task 4
const numbers = [1, 2, 3, 4, 5];

function doubleArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    arr[i] *= 2;
  }
}

doubleArray(numbers);
console.log(numbers);
//console.log(nonExistentVariable);// nonExistentVariable is not defined

// Task 5

function sumNumbers(a, b) {
    return a + b;
  }
  
  const num1 = 5;
  const num2 = 2; // num2 is a number not a string
  const total = sumNumbers(num1, num2);
  console.log(total); // Also the identifier 'result has been declared in the first task.

// Task 6

function multiply(a, b) {
    return a * b;
  }
  
  const product = multiply(5, 2); // result has been declared once and 2 is a number
  console.log(product);

//  Task 7
const student = [
    { name: 'Alice', age: 20 },
    { name: 'Bob', age: 22 },
    { name: 'Charlie', age: 18 },
  ];
  const averageAge = calculateAverageAge(students);
  console.log(averageAge);

  // Task 8
  function calculateAverageAge(studentList) {
    let totalAge = 0;
  }


    for (let i = 0; i < studentList.length; i++) {
      totalAge = studentList[i].age;
    }

  
    {return totalAge / studentList.length;}
