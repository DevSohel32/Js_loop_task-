

/***

Subtask-1:

Display sum of all the odd numbers from 91 to 129.

 */
/***

Subtask-2:

Display sum of all the even numbers from 51 to 85.

 */

/*programming hero*/
let sum = 0;
for (let oddNum = 91; oddNum <= 129; oddNum += 2) {
    if (oddNum % 2 !== 0) {
        sum = sum + oddNum;
        console.log("Odd numbers is:", sum)
    }
}
let total = 0;
for (let evenNum = 91; evenNum <= 129; evenNum += 2) {
    if (evenNum % 2 === 0) {
        total  = total  + oddNum;
        console.log("Odd numbers is:", total)
    }
}