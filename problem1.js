//problem-1
function reverseString(value){
    let afterReverse="";

    for (let i of value){
        afterReverse=i+afterReverse
        }
    return afterReverse


};
const value="hello";
const str=reverseString(value)
console.log(str)