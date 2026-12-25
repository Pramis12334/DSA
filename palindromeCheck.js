var isPalindrome = function(x) {
    let num = Array.from(String(x),Number);
    let result;
    if(x<0){
        return false;
    }
    for(let i = 0; i<num.length; i++){
        if(num[i] === num[num.length-1-i]){
            result = true;
        } else {
            return false;
        }
    }
    return result;
};

console.log(isPalindrome(1000021));