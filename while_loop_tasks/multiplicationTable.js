/***
As Ersa is learning now, she wants to explore more and more. 
Tell Ersa to generate a multiplication table for number 5
*/
// let num = 1
// while (num <= 10) {
// console.log(`5 x ${num} = ${9 * num}`)
// num++
// }

let num = 1;

while (num <= 10) {
    let mulNum = 1;
    while (mulNum <= 10) {
        console.log(`${num} x ${mulNum} = ${num * mulNum}`);
        mulNum++
    }
    num++
}