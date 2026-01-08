//problem-8

function capitalFirstLetter(value){
    
    let newArr=[]

    const arr=value.split(" ")
    for(let i of arr){
        let val=i[0].toUpperCase() + i.slice(1)
        newArr.push(val)

    }
    let newStr=newArr.join(" ")

    return newStr


};
const value="hello i am ananna paul";
const str=capitalFirstLetter(value)
console.log(str)