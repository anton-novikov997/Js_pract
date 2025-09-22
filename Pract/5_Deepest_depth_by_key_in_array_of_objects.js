// Условие: Напиши sumByKey(items, key), которая просуммирует числовые значения по key. Отсутствующие/нечисловые — игнорировать.

const sumByKey = (items, param) =>{
 let sum = 0
  for( let i = 0; i < items.length; i++){
    let ObjKey = items[i]
     for(let key in ObjKey){
        if( key === param && typeof ObjKey[key] === 'number'){
            sum += ObjKey[key]
        }
     }
  }
return sum
}

const items = [
  { price: 100 },
  { cost: 50 },
  { price: 70 },
  { price: 'NaN' }
];
const param = 'price';

// Вызов:
const result = sumByKey(items, param);
console.log(result)

// Ожидаемый результат:
const expected = 170;