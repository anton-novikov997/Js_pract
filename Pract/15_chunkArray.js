// Условие: Напиши chunkArray(arr, size), которая разобьёт массив на массив подмассивов длины size (последний может быть короче).

const chunkArray = (arr, size) => {
    const chunks = [];
    debugger
    for (let i = 0; i < arr.length; i += size) {
        const piece = [];
        for (let j = i; j < i + size && j < arr.length; j ++) {
            piece.push(arr[j]);
        }
        chunks.push(piece);
    }
    return chunks;
}


// Вход:
const arr = [1, 2, 3, 4, 5];
const size = 2;

// Вызов:
const result = chunkArray(arr, size);
console.log(result)
// Ожидаемый результат:
// const expected = [[1, 2], [3, 4], [5]];
