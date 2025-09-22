// Условие: Напиши findByCriteria(items, criteria), где criteria — объект вида { key: value }.
// Верни первый объект, который удовлетворяет всем парам ключ-значение (строгое равенство).
// Если не найден — null.

const findByCriteria = (items, criteria) => {
    for (let i = 0; i < items.length; i++) {
        const key = items[i]
        let res = checkObj(key, criteria)
        if(res){
            return key
        }
    }
    return null
}

const checkObj = (obj1, criteria) => {
    let res = true
    for (let key in criteria) {
        if (obj1[key] !== criteria[key]) {
            res = false
        }
    }
    return res;
}

const findByCriteria1 = (items, criteria) => {
    for (let i = 0; i < items.length; i++) {
        const item = items[i]
        let isMatch = true
        for (let key in criteria) {
            if (item[key] !== criteria[key]) {
                isMatch = false
            }
        }
        return item
    }
    return null
}


// Вход:
const items = [
    {name: 'A', type: 'tool', active: true},
    {name: 'B', type: 'tool', active: false},
    {name: 'C', type: 'part', active: true}
];
const criteria = {type: 'tool', active: true};

// Вызов:
const result = findByCriteria(items, criteria);
console.log(result)
const result1 = findByCriteria1(items, criteria);
console.log(result1)

// Ожидаемый результат:
const expected = {name: 'A', type: 'tool', active: true};