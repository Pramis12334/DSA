var addTwoNumbers = function(l1, l2) {
    let carry = 0;
    let sum = [];
        for (let i = 0; i<= l1.length; i++){
            console.log((l1[i] !== null));
                 console.log((l2[i] !==null));
                 console.log((carry !== 0));
            if(l1[i] !== null || l2[i] !==null || carry 
                !== 0){
                let x = (l1[i] || 0);
                let y = (l2[i] || 0);
                if((x + y + carry) > 9){
            sum.push(Number(String(x + y + carry).slice(-1)));
            carry=1;
        } else {
            sum.push(x + y + carry);
            carry = 0;
        }
        }
    }
    
    return sum;
};

console.log(addTwoNumbers([9,9,9,9,9,9,9],
[9,9,9,9]));
console.log(addTwoNumbers([2,4,3],
[5,6,4]));
console.log(addTwoNumbers([0],
[0]));

