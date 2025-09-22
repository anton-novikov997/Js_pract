// Условие: Напиши manualReverse(arr), которая вернёт новый массив в обратном порядке, используя циклы/итерации



const manualReverse = (arr) =>{
    let resArr = []
    for( let i = arr.length - 1; i >= 0; i--){
        resArr.push(arr[i])
    } 

        return resArr 
}

// Вход:
const arr = [1, 2, 3, 4];

// Вызов:
const result = manualReverse(arr);
console.log(result)

// Ожидаемый результат:
const expected = [4, 3, 2, 1];