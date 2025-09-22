// Условие: Напиши sumMatchingKeys(obj1, obj2), которая сложит значения по совпадающим ключам, остальные ключи просто перенесёт.


const sumMatchingKeys = (obj1, obj2) => {
    let resultObject = {}
    for (let key in obj1) {
        resultObject[key] = obj1[key];
    }
    for (let key in obj2) {
     resultObject[key] = (resultObject[key] || 0) + obj2[key]
    }

    return resultObject
}


// Вход:
const obj1 = {a: 2, b: 3, c: 4};
const obj2 = {b: 5, c: 1, d: 7};

// Вызов:
const result = sumMatchingKeys(obj1, obj2);
console.log(result)

// Ожидаемый результат:
 const expected = { a: 2, b: 8, c: 5, d: 7 };