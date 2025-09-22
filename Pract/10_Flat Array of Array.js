// Плоский массив из массива объектов с массивами
// Условие: Напиши compactObject(obj), которая вернёт новый объект без свойств со значениями null, undefined, '' (пустая строка). Другие «ложные» значения (0, false) — оставлять.
// Вход:
const obj = { a: 0, b: '', c: null, d: 'ok', e: undefined, f: false };

// Вызов:
const compactObject = (obj) =>{
    let expected ={}
    for(let key in obj){
        if(obj[key] !==null && obj[key] !== undefined && obj[key] !==''){
            expected[key] = obj[key]
        }
    }
    return expected
}

const result = compactObject(obj);
console.log(result)


// Ожидаемый результат:
const expected = { a: 0, d: 'ok', f: false };