let a = 0
while (a < 10) {
    a++
    console.log(a);
}

console.log("next task");

for (let b = 0; b < 20; b++) {
    if (b % 2 == 0) {
        continue;
    }
    console.log(b);
}

console.log("next task");


for (let c = 1; c < 10; c++) {
    console.log(c * 7);
    
}

console.log("next task");

let n = Number(prompt("Ведіть зміну для n"))

for (let d = 0; d < n; d++) {
    if (d >= n) {
        break;
    }
    console.log(d);
}

console.log("next task");

let e = 0

while (e < 20) {
    e++
    if (e % 3 == 0) {
        continue
    }
    console.log(e);
    
}

 