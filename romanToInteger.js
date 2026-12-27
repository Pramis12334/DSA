var romanToInt = function(s) {
    let sum = 0;
    let romans = {
        "I": 1,
        "V":5,
        "X":10,
        "L":50,
        "C":100,
        "D":500,
        "M":1000
    };
     for (let i = 0; i < s.length; i++) {
        const curr = romans[s[i]];
        const next = romans[s[i+1]];
            if(curr<next){
                sum -= curr;
            } else{
            sum += curr;
            }
     }
    return sum;
};
console.log(romanToInt("MCMXCIV"));