// Условие: Напиши wordFreq(words), которая вернёт объект частот: { слово: количество }. Регистр учитывается.


const wordFreq = (words) => {
    let obj = {}
    for (let i = 0; i < words.length; i++) {
        let key = words[i]
        if (obj[key]) {
            obj[key]++
        } else {
            obj[key] = 1
        }
    }
    return obj
}

const words = ['кот', 'пёс', 'кот', 'кот', 'пёс'];
// Вызов:
const result = wordFreq(words);
console.log(result)
// Ожидаемый результат:
const expected = {'кот': 3, 'пёс': 2};