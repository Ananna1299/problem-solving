
//problem-2
function vowelCount(value){
    let counter=0;
    const arr=["A","E","I","O","U","a","e","i","o","u"]

    for (let i of value){
        for (let vowel of arr){
            if (i===vowel){
                counter+=1
            }
        }
        
        }
    return counter


};
const value="programming";
const str=vowelCount(value)
console.log(str)