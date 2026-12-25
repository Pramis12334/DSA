var twoSum = function(nums, target) {
    const indexes = [];
    for(let i =0; i< nums.length; i++){
        for(let j = i+1; j<nums.length;j++){
            if((nums[i] == target - nums[j])){
                indexes.push(Number(i),j);
            }
        }
    }
    return indexes;
};


// twoSum([2,7,11,15],9);
// twoSum([3,2,4],6);
console.log(twoSum([3,3],6));