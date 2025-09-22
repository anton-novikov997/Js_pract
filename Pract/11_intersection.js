// Условие: Напиши intersection(arr1, arr2), которая вернёт массив элементов, встречающихся в обоих массивах, без дублей.

const intersection = (arr1, arr2)=>{
    let resArr = []
    for( let i = 0; i < arr2.length; i++ ){
        for( let j = 0; j < arr1.length; j++ ){

            if(arr1[j] === arr2[i] && !resArr.includes(arr2[i])){
                resArr.push(arr2[i])
            }
        }
    }
    return resArr
}

// Вход:
const arr1 = [1, 2, 3, 4];
const arr2 = [3, 4, 4, 5, 6];

// Вызов:
const result = intersection(arr1, arr2);
console.log(result)

// Ожидаемый результат:
 const expected = [3, 4];