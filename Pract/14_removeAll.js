// Условие: Напиши removeAll(arr, value), которая вернёт новый массив без всех элементов, равных value

const removeAll = (arr, value) => {
    let resultArr = []
    for (let i = 0; i < arr.length; i++) {
        arr[i] !== value ? resultArr.push(arr[i]) : resultArr;
    }
    return resultArr
}

// Вход:
const arr = [1, 2, 3, 2, 4, 2];
const value = 2;

// Вызов:
const result = removeAll(arr, value);
console.log("result", result)

// Ожидаемый результат:
 const expected = [1, 3, 4];