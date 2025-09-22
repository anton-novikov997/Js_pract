// Условие: Напиши groupBy(items, key), которая вернёт объект { [keyValue]: item[] }.


const groupBy = (items, param) => {
  const resObj = {};

  for (let i = 0; i < items.length; i++) {
    const objItems = items[i];
    
    const key = objItems[param];
    
    if (!resObj[key]) resObj[key] = [];
    resObj[key].push(objItems);
  }

  return resObj;
};
// Вход:
const items = [
  { city: 'Moscow', name: 'Иван' },
  { city: 'SPb',    name: 'Оля' },
  { city: 'Moscow', name: 'Анна' }
];
const param = 'city';

// Вызов:
const result = groupBy(items, param);
console.log(result)

// Ожидаемый результат:
// const expected = {
//   Moscow: [{ city: 'Moscow', name: 'Иван' }, { city: 'Moscow', name: 'Анна' }],
//   SPb:    [{ city: 'SPb',    name: 'Оля' }]
// };