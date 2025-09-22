const nums = [5, 1, 9, 3, 7];
const min = 3;
const max = 7;

const filterRange = (nums, min, max) =>{
    let resultArr=[]
    for(let key of nums){
        if(key >= min && key <= max){
               resultArr.push(key)
        }
    }
        return resultArr
}

const result = filterRange(nums, min, max);
console.log(result)

// Ожидаемый результат:
const expected = [5, 3, 7];