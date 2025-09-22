// Условие: Напиши invertObject(obj), которая вернёт новый объект, где ключи и значения поменяны местами (значения уникальны и строки/числа).

const invertObject = (obj) =>{
    let resObj = {}
    for(let key in obj){
        resObj[obj[key]] = key;
    }
    return resObj
}


// Вход:
const obj = { a: 'x', b: 'y', c: 'z' };

// Вызов:
const result = invertObject(obj);
console.log(result)

// Ожидаемый результат:
// const expected = { x: 'a', y: 'b', z: 'c' };