// Условие: Напиши isPalindrome(chars), которая проверит, является ли массив символов палиндромом (одинаково читается слева направо и справа налево).
// Вход:

const isPalindrome = (chars) =>{
    let expected = ""

    for (let i = chars.length-1; i >= 0; i-- ){
        expected += chars[i]

    }
    return expected === chars.join('')
}


const chars = ['т', 'о', 'п', 'о', 'т'];

// Вызов:
const result = isPalindrome(chars);
console.log(result)

// Ожидаемый результат:
 const expected = true;