// 1) Even or Odd

const check =(num1) =>{
    if(num1%2 === 0){
        return "Even";
    }
    else{
        return "Odd";
    }
}
console.log(check(4));



//2) Result Evaluator — Pass or Fail

function evaluateResult(num){
 if(num>=0 && num<=100){
        if(num>=50){
        return "Pass";
        }
        else{
            return "Fail";
        }
 }
    else{
        console.log("Invalid marks");
        return null;
    }

}

console.log(evaluateResult(130));
 
//3) Maximum Finder — Largest of Three Numbers

const findMax = (a, b, c) => {

    if(a >= b){
        if(a >= c){
            return a;
        }
        else{
            return c;
        }
    }
    else{
        if(b >= c){
            return b;
        }
        else{
            return c;
        }
    }
}

console.log(findMax(3,3,1));

//4) Accumulator — Sum from 1 to N

function sumToN(num)
{
    let z = 0;

    for(let i = 1; i <= num; i++){
        z = z + i;
    }

    return z;
}

console.log(sumToN(10));

//5) Multiplication Table Generator

function printTable(num){
    for(let i=1;i<=10;i++){
        let z = i*num;
        console.log(num + " * " + i +" = "+ z)
    }
}
printTable(4)

//6) Digit Counter — Number Length Finder

function countDigits(num){

    if(num === 0){
        return 1;
    }

    let k = 0;

    while(num > 0){
        k = k + 1;
        num = parseInt(num / 10);
    }

    return k;
}

console.log(countDigits(1234));

// 7) Number Reverser

function reverseNumber(num){
  
    let z;
    let reverse = 0;

    while(num > 0){
        z = num % 10;
        reverse = reverse * 10 + z;
        num = parseInt(num / 10);
    }

    return reverse;
}

console.log(reverseNumber(1234));

//8) Factorial Engine

function factorial(num){
    let fact = 1;

    for(let i = num; i > 0; i--){
        fact = fact * i;
    }

    return fact;
}

console.log(factorial(5));

//9) Prime Validator

function isPrime(num){

    if(num < 2){
        return false;
    }

    for(let i = 2; i < num; i++){
        if(num % i === 0){
            return false;
        }
    }

    return true;
}

console.log(isPrime(7));

//10) Pattern Builder — Star Triangle

function printPattern(num){
    
    for(let i = 1; i <= num; i++){
        let row = "";
        for(let j = 1; j <= i; j++){
            row = row + "*";
        }
        console.log(row);
    }
}

printPattern(5);