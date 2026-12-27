var intToRoman = function(n) {
    let rom = "";
    const values = 
        [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const symbols = 
        ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];
     values.forEach(num=> {
        while(n>=num){
            let i = values.indexOf(num);
            n -= num;
            rom += symbols[i];
        }
     })
    return rom;
};
console.log(intToRoman(123));