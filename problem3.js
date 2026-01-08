//problem-3

function isPalindrome(value){
    let count=0;
    const len= value.length
    let j=len-1;

    for (let i=0; i<len; i++){
        if (value[i] != value[j]){
            count+=1
            break
        }
        j=j-1
        
   }

    if (count>0){
        return false
    }
    else{
        return true
    }
    


};
const value="madam";
const booleanValue=isPalindrome(value)
console.log(booleanValue)

