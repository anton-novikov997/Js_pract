// Условие: Напиши indexPositions(arr), которая вернёт объект, где ключ — элемент массива, а значение — массив индексов, на которых он встречается.


const indexPositions = (arr) => {
    let resultObject = {}

    for (let i = 0; i < arr.length; i++) {
        let value = arr[i]
        
        if (!resultObject[value]) {
            resultObject[value] = []
        }
            resultObject[value].push(i)
    }
    return resultObject
}

// Вход:
const arr = ['a', 'b', 'a', 'c', 'b', 'a'];

// Вызов:
const result = indexPositions(arr);
console.log(result)
// Ожидаемый результат:
const expected = {a: [0, 2, 5], b: [1, 4], c: [3]};