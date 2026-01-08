
//problem-9
function factorial(num){
    let number=1
    for(let i=1; i<=num; i++){
        number*=i
        
    }
    return number;
}

const num=6
const result=factorial(num)
console.log(result)