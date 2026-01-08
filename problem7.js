//problem-7

function isEven(num){
    let even=[];
    for(const i of num){
        if (i%2==0){
            even.push(i)
        }
    }
    return even;
}

const num=[2,1,6,3,4,88]
const result=isEven(num)
console.log(result)