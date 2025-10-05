

/***

Subtask-1:

Display sum of all the odd numbers from 91 to 129.

 */
/***

Subtask-2:

Display sum of all the even numbers from 51 to 85.

 */
let oddNum = 81;
let sum = 0;
while (oddNum <= 131) {
    if (oddNum % 2 !== 0) {
        sum = sum + oddNum;
        console.log("sum of odd number is:", sum);

    }
    oddNum += 2
}

let evenNum = 206;
let total = 0;
while (evenNum <= 311) {
    if (evenNum % 2 === 0) {
        total += evenNum;
        console.log("sum of even number is:", total)
    }
    oddNum++
}