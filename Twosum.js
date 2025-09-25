function two_sum(nums , target){
    map = {}
    for(i = 0; i<nums.length;i++){
        let diff = target - nums[i]
        if(map[diff]!== undefined) return [map[diff] , i]
        map[nums[i]] = i
    }
}

console.log(two_sum([1,2,3,4,5],6))