// 1) Even or Odd

const check =(num1) =>{
    if(num1%2 === 0){
        console.log(num1 +" is an even number");
    }
    else{
        console.log(num1+" is odd number");
    }
}
check(4);

//2) Result Evaluator — Pass or Fail

function evaluateResult(num){
 if(num>=0 && num<=100){
        if(num>=50){
        console.log("Pass");
        }
        else{
            console.log("Fail");
        }
 }
    else{
        console.log("Invalid mark");
    }

}

evaluateResult(120);

//3) Maximum Finder — Largest of Three Numbers

const findMax=(a,b,c) =>{
    if(a>b){
        if(a>c){
            console.log(a +" is greater");
            
        }
        else{
            console.log(c +" is greater");
        }
    }
    else{
        if(b>c){
            console.log(b +"  is greater");
        }
        else{
            console.log(c +" is greater");
        }
    }
}

findMax(1,3,4)

//4) Accumulator — Sum from 1 to N

function sumToN(num)
{
    let z=0;
    for(let i=0;i<=num;i++){
        z=i+z;
    }
    console.log(z);
    
}
sumToN(10)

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
    let k = 0;

    while(num > 0){
        k = k + 1;
        num = parseInt(num / 10);
    }

    console.log(k);
}

countDigits(1234);

// 7) Number Reverser

function reverseNumber(num){
  
    let z;
    let reverse=0;
    while(num > 0){
        z=num%10;
        reverse=reverse*10+z;
        num = parseInt(num / 10);        
    }
    console.log(reverse);
    
}

reverseNumber(1234);

//8) Factorial Engine

function factorial(num){
    let fact=1;
  for(let i=num;i>0;i--){
    fact= fact*i;

  }
  console.log(fact);
  
}
factorial(5)

//9) Prime Validator

function isPrime(num){
    let r = 0;

    if(num >= 2){
        for(let i = 2; i < num; i++){
            if(num % i === 0){
                r = r + 1;
            }
        }

        if(r === 0){
            console.log("its a prime number");
        }
        else{
            console.log("its not a prime number");
        }
    }
    else{
        console.log("0 and 1 neither prime nor composite.");
    }
}

isPrime(1);

//10) Pattern Builder — Star Triangle

function star(num){
    
    for(let i=1;i<=num;i++){
        let row = "";
        for(let j=1;j<=i;j++){
            row = row + "*"
        }
        console.log(row)
    }
}
star(5)