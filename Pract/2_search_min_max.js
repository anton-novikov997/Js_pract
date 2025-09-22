
const minMax =(nums)=>{
    let exp = {}
     exp.min =nums[0]
    exp.max =nums[0]
    for(let i = 0; i < nums.length; i++){

        if(exp.min > nums[i]){
           exp.min = nums[i]
        } 
        if(exp.max < nums[i]){
            exp.max = nums[i]
        }
        
    }
    return exp
}

// Вход:
const nums = [10, -3, 7, 0];

// Вызов:
const result = minMax(nums);
console.log(result)

// Ожидаемый результат:
const expected = { min: -3, max: 10 };


