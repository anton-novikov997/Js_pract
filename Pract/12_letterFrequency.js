// Условие: Напиши letterFrequency(strings), которая вернёт объект частот для всех букв (регистр игнорировать).

const letterFrequency = (strings) =>{
  let resObj ={}
    for(let key of strings){
       for(let strKey of key.toLowerCase()){
           if(resObj[strKey]){
             resObj[strKey] ++;
           }else {
               resObj[strKey] = 1
           }
       }
    }
    return resObj
}

// Вход:
const strings = ['Hello', 'World'];

// Вызов:
const result = letterFrequency(strings);
console.log(result)

// Ожидаемый результат:
// const expected = { h: 1, e: 1, l: 3, o: 2, w: 1, r: 1, d: 1 };