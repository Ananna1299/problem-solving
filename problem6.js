//problem-6

function sumOfNumbers(num){
    let sum=0;
    for(const i of num){
        sum+=i
    }
    return sum;
}

const num=[2,1,6,3,4,4]
const result=sumOfNumbers(num)
console.log(result)