/***

Subtask-1:

Find all the odd numbers from 61 to 100.

 */


/***

Subtask-2:

Find all the even numbers from 78 to 98.

 */
let day = 1;
while (day <= 60) {
    console.log(`Day ${day}: I will invest at least 6 hrs every single day for next 60 days!`)
    day++
}

// Subtask-1: Odd numbers (more efficient)
let numOdd = 61;
while (numOdd <= 100) {
    console.log("Odd numbers is:", numOdd)
    numOdd += 2  // Skip even numbers
}

// Subtask-2: Even numbers (more efficient)
let numEve = 78;
while(numEve <= 98) {
    console.log('Even numbers is:', numEve)
    numEve += 2  // Skip odd numbers
}

