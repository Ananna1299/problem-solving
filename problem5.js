//problem-5

function removeDup(num){
    let newArr=[];
    for (const i of num){
        if (newArr.includes(i)){
            continue
        }
        else{
            newArr.push(i)
        }
    }
    return newArr
}

const num=[2,5,67,33,4,2,5,33,222,2]
const result=removeDup(num)
console.log(result)