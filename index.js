#!/usr/bin/env node
const prompt = require("prompt-sync")();

console.log("Calculating ...");

let task = prompt("mathterm > ");

while (task !== null && task !== "done") {
    task = task.trim();
    const arr = task.split(' ');
    if (arr[0] === "add") {
        let sum = 0;
        const n = arr.length;
        for(let i=1 ; i<n ; i++){
            sum += parseInt(arr[i]);
        }
        console.log(`Answer is ${sum}`);
    } else if (arr[0] === "sub") {
        let diff = parseInt(arr[1]);
        const n = arr.length;
        for(let i=2 ; i<n ; i++){
            diff -= parseInt(arr[i]);
        }
        console.log(`Answer is ${diff}`);
    } else if (arr[0] === "mul") {
        let mul = 1;
        const n = arr.length;
        for(let i=1 ; i<n ; i++){
            mul *= parseInt(arr[i]);
        }
        console.log(`Answer is ${mul}`);
    } else if (arr[0] === "div") {
        let div = parseInt(arr[1]);
        const n = arr.length;
        for(let i=2 ; i<n ; i++){
            div /= parseInt(arr[i]);
        }
        console.log(`Answer is ${div}`);
    } else if (arr[0] === "solve") {
        const expression = arr.slice(1).join(' ');
        try {
            const ans = Function(`"use strict"; return (${expression})`)();
            console.log(`Answer is ${ans}`);
        } catch (e) {
            console.log("Invalid expression.");
        }
    } else if(arr[0] === "help"){
        console.log(`
Commands:
  add <n1> <n2> ...   Add numbers        e.g. add 1 2 3
  sub <n1> <n2> ...   Subtract numbers   e.g. sub 10 3 2
  mul <n1> <n2> ...   Multiply numbers   e.g. mul 2 3 4
  div <n1> <n2> ...   Divide numbers     e.g. div 100 5 2
  help                Show this message
  done                Exit
        `);
    }
    else {
        console.log("Invalid command.use 'help' command for any kind of Help");
    }

    task = prompt("mathterm > ");
}

if (task === null) {
    console.log("\nGoodbye!");
    process.exit(0);
}

console.log("Goodbye!");
