// =-=  method 01 =-=
const myArray = [34, 56];
const [firstValue, secondValue] = myArray;
console.log(firstValue , secondValue); // 34 , 56

// =-= method 02 =-= 
function getSomething() {
  const myArray = [44, 54];
  return myArray;
}

const [firstArray, secArray] = getSomething();
console.log(firstArray, secArray); // 44, 54


