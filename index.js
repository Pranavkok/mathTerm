#!/usr/bin/env node
import { convertUnits, getSupportedUnitsText } from "./Utils/Convert/helpers.js";
import promptSync from "prompt-sync";
const prompt = promptSync();

console.log("Calculating ...");

let task = prompt("mathterm > ");

while (task !== null && task !== "done") {
    task = task.trim();
    const arr = task.split(' ');
    if (arr[0] === "add") {
        let sum = 0;
        const n = arr.length;
        for (let i = 1; i < n; i++) {
            sum += parseInt(arr[i]);
        }
        console.log(`Answer is ${sum}`);
    } else if (arr[0] === "sub") {
        let diff = parseInt(arr[1]);
        const n = arr.length;
        for (let i = 2; i < n; i++) {
            diff -= parseInt(arr[i]);
        }
        console.log(`Answer is ${diff}`);
    } else if (arr[0] === "mul") {
        let mul = 1;
        const n = arr.length;
        for (let i = 1; i < n; i++) {
            mul *= parseInt(arr[i]);
        }
        console.log(`Answer is ${mul}`);
    } else if (arr[0] === "div") {
        let div = parseInt(arr[1]);
        const n = arr.length;
        for (let i = 2; i < n; i++) {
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
    } else if (arr[0] === "rand") {
        try {
            if(!isNaN(arr[1]) && !isNaN(arr[2])) {
                const min = parseInt(arr[1]);
                const max = parseInt(arr[2]);
                const ans = Math.floor(Math.random() * (max - min + 1)) + min;
                console.log(`${ans}`);
            } else {
                const min = 0;
                const max = 100;
                const ans = Math.floor(Math.random() * (max - min + 1)) + min;
                console.log(`${ans}`);
            }
        } catch (e) {
            console.log("Invalid expression.");
        }
    } else if (arr[0] === "percentage") {
        try {
            const part = parseFloat(arr[1]);
            const whole = parseFloat(arr[2]);
            const ans = (part/whole)*100 ;
            console.log(`Answer is ${ans}`);
        } catch (e) {
            console.log("Invalid expression.");
        }
    } else if (arr[0] === "convert") {
        const value = parseFloat(arr[1]);
        const fromUnit = arr[2];
        const toUnit = arr[3];

        if (isNaN(value) || !fromUnit || !toUnit) {
            console.log("Usage: convert <value> <from> <to>  e.g. convert 100 cm m");
        } else {
            const { result, error } = convertUnits(value, fromUnit, toUnit);
            if (error) {
                console.log(error);
            } else {
                console.log(`Answer is ${result}`);
            }
        }
    } else if (arr[0] === "help") {
        console.log(`
Commands:
  add <n1> <n2> ...          Add numbers          e.g. add 1 2 3
  sub <n1> <n2> ...          Subtract numbers     e.g. sub 10 3 2
  mul <n1> <n2> ...          Multiply numbers     e.g. mul 2 3 4
  div <n1> <n2> ...          Divide numbers       e.g. div 100 5 2
  solve <expr>               Evaluate expression  e.g. solve 2 + 3 * 4
  convert <val> <from> <to>  Convert units        e.g. convert 100 cm m
  percentage <part> <whole>  Calculate percentage e.g. percentage 10 100
  rand                       Generate random number between 0 and 100
  rand <min> <max>           Generate random number e.g. rand 100 1000
  help                       Show this message
  done                       Exit

Supported units for convert:
${getSupportedUnitsText()}
        `);
    }
    else {
        console.log("Invalid command. Use 'help' command for any kind of Help");
    }

    task = prompt("mathterm > ");
}

if (task === null) {
    console.log("\nGoodbye!");
    process.exit(0);
}

console.log("Goodbye!");
