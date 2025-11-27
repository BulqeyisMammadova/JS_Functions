let num = [11, 28, 65, 33, 50]

// Max
function getMaxNum() {

    let maxNum = num[0]

    for (let i = 1; i < num.length; i++) {
        if (maxNum < num[i]) {
            maxNum = num[i]
        }
    }

    console.log(maxNum);
}
getMaxNum()
console.log('----------------------------------');


// Target
function findTargetNum(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] == target) {
            console.log(i);
        }
    }
}
findTargetNum(num, 33)
console.log('--------------------------------------');


// minimum
function getMinValue() {
    let minNum = num[0]
    for (let i = 1; i < num.length; i++) {
        if (minNum > num[i]) {
            minNum = num[i]
        }
    }
    console.log(minNum);
}
getMinValue()
console.log('--------------------------------------');
// Sum

function Sum() {
    let sum = 0
    num.forEach(item => {
        sum += item
    });
    console.log(sum);
}
Sum()
console.log('--------------------------------------');

// Fibonacci
function Fibo(n) {
    let firstNum = 1
    let fibo = 0;
    let sum = 1;
    for (let i = 0; i < 8; i++) {
        console.log(sum);
        sum = firstNum + fibo
        fibo = firstNum
        firstNum = sum
    }
}
Fibo(5)


// palindrom

function Poli(word){
    let poli = ""
    for (let i = word.length-1; i>=0; i--) {
        poli += word[i]
    }
    if(poli == word){
        console.log("Poli");
    }
    else console.log("Not poli ");
}
Poli("ahlelelelelelas")
Poli("lelel")


