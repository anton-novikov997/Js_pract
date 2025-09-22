// Условие: Напиши countEvenOdd(nums), которая вернёт объект { even, odd } с количеством чётных и нечётных чисел.

const countEvenOdd = (nums) => {
    let resultObj ={}
    resultObj.even = 0
    resultObj.odd = 0
    for(let key of nums ){
        if(key % 2 === 0){
            resultObj.even ++
        } else {     
            resultObj.odd ++
        }
    }
   
    return resultObj
}

const nums = [1, 2, 3, 4, 5, 6];

// Вызов:
const result = countEvenOdd(nums);
console.log(result)

// Ожидаемый результат:
const expected = { even: 3, odd: 3 };



