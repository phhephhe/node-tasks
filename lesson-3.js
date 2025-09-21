//1
// function avarage(numbers){
//     const numbersQuanity = numbers.length
//     const sum = numbers.reduce((prev,curr) => prev += curr,0)
//     return sum / numbersQuanity
// }

// console.log(avarage([1,2,453,35,52,91,100]))

//2
// function reverseNum(number){
//     return number.toString().split('').reverse().map(Number)
// }

// console.log(reverseNum(1245))


//3
// function uniqueArr(arr1,arr2){
//     const uniqueArr = []
//     arr1.forEach(num => {
//         if(!arr2.includes(num)){
//             uniqueArr.push(num)
//         }
//     });
//     return uniqueArr
// }

// console.log(uniqueArr([1, 2, 2, 2, 3],[2,4,5]))


//4
// function secondMax(numbers){
//     const max = Math.max(...numbers)
//     numbers.splice(numbers.indexOf(max),1)
//     const secondMax = Math.max(...numbers)
//     return secondMax
// }

// console.log(secondMax([10, 40, 20, 5, 30]))

//5
// function palindrom(strings){
//     return strings.filter(string => string === string.split("").reverse().join(''));
// }

// console.log(palindrom(["mom", "car", "level", "dog"]))

//6
// function popularNumber(nubmers){
//     let popularNumber = null
//     let maxCount = 0
//     const grouped = nubmers.reduce((prev,curr) => {
//         if(!prev[curr]){
//             prev[curr] =1 
//         }else {
//             prev[curr] += 1
//         }
//          return prev;
//     },{})

//     for(let key in grouped){
//         if(grouped[key] > maxCount){
//             maxCount = grouped[key]
//             popularNumber = key
//         }
//     }
//     return popularNumber
// }

// console.log(popularNumber([4, 5, 6, 5, 4, 5]))