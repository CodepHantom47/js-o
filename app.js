
/*let a = 15;
let b = 8;
console.log(a + b);



let a = 40;
let b = 17;
console.log(a - b); 



let a = 12;
let b = 9;
console.log(a * b);


let a = 81;
let b = 9;
console.log(a / b);


let num = 27;

console.log(num % 2);



let num = 6;
console.log(num ** 2);
console.log(num ** 3);




10 > 5 true
10 < 5  false
10 >= 10 true
8 <= 6 false
7 == "7" true
7 === "7" false
7 != "7" false
7 !== "7" true 




let age = 20;
let score = 75;

console.log(age >= 18 && score >= 60);




let isAdmin = false;
let isModerator = true;

console.log(isAdmin || isModerator); 


let isLogged = false;
console.log(!isLogged);



let age = 30;
console.log(age >= 18 && 60 <= 60);


let num = 45;
console.log(num % 3 === 0 && 45 % num === 0);



let num = 77;
console.log(num % 7 === 0 || num % 11);


let a = 10;
a += 5;  // 15
a *= 2; // 30
a -= 4; // 26
console.log(a);



let x = 5;
console.log(++x); //6
console.log(x++); //6
console.log(x);  //7  



let age = 22;
let isBlocked = false;
let isVerified = true;

console.log(age >= 18 && !isBlocked && isVerified);  */


/*let secretNumber = Math.floor(Math.random() * 100);

let attempt = 0;
let guess;
let text = "Ureyimde tutdugum ededi tap";

while (true) {
    guess = Number(prompt(text));
    attempt++;

    if (guess === secretNumber) {
        console.log(`Ehsen ${attempt} defeye tapdin.`);

        if (attempt === 1) {
            console.log("Kapital Bank hesabiniza 1000 azn kocuruldu.");
        }
        else if (attempt >= 2 && attempt <= 5) {
            console.log("Kapital Bank hesabiniza 750 azn kocuruldu");
        }
        else if (attempt >= 6 && attempt <= 9) {
            console.log("Kapital Bank hesabiniza 250 azn kocuruldu");
        }
        else {
            console.log("10+ cehd etdin Bize 250 azn borclusan 😄");
        }

        break;
    }

    if (guess > secretNumber) {
        text = "Asagi dus!";
    } else {
        text = "Yuxari qalx!";
    }
}





let number = 5;
let result = 1;
let i = 1;

while (i <= number) {
    result *= i;
    i++;
}

console.log(result);




let i = 4;

while (i >= 1) {
    console.log("*".repeat(i));
    i--;
}




let direction = prompt("Istiqameti daxil et:");

while (true) {
    if (direction === "up") {
        console.log("Yuxari get");
        break;
    }
    else if (direction === "right") {
        console.log("Saga get");
        break;
    }
    else if (direction === "down") {
        console.log("Asagi get");
        break;
    }
    else if (direction === "left") {
        console.log("Sola get");
        break;
    }
    else {
        direction = prompt("Yanlis istiqamet. Yeniden daxil et:");
    }
}




let number = Number(prompt("Ikireqemli eded daxil et"));

for (number; number < 100; number += 7) {
    console.log(number);
}

console.log(number);





let n = Number(prompt("N ededini daxil et:"));

for (let i = 1; i <= n; i++) {
    console.log("I know how to use cycles");
}




for (let i = 100; i <= 990; i += 10) {
    console.log(i);
}




let sum = 0;

for (let i = 11; i <= 99; i += 2) {
    sum += i;
}

console.log(sum);




let number = Number(prompt("Eded daxil et:"));
let sum = 0;

for (let i = 100; i <= 999; i++) {
    if (i % number === 0) {
        sum += i;
    }
}

console.log(sum);




let text = prompt("Metni daxil et:");

for (let i = 0; i < text.length; i++) {
    if (text[i] === ".") {
        console.log(i);
        break;
    }
}




let text = prompt("Metn daxil et:");
let result = "";

for (let i = text.length - 1; i >= 0; i--) {
    result += text[i];
}

console.log(result);*/




let result = 1;

for (let i = 1; i <= 10; i++) {
    result *= i;
}

console.log(result);




let n = Number(prompt("Eded daxil et:"));

for (let i = n; i >= 1; i--) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}