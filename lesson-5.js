// 1) დაწერეთ ფუნცქია რომელსაც გადაეცემა 2 პარამეტრი, 1 - ობიექტი,
//  2- ფროფერთი რომელიც გინდათ რომ წაშალოს, 
// ეს ფუნქცია დააბრუნებს ობიექტს რომელშიც წაშლილი იქნება ის ფროფერთი რასაც გადასცემთ.

// function removeFromObj(obj,target){
//      delete obj[target]
//      return obj
// }

// console.log(removeFromObj({name:'test',age:'20'},'age'))

// 2) მოცემული გაქვთ მასივი  
// თქვენი მიზანია დაწეროთ ფუნცქია რომელიც არგუმენტად მიიღებს ამ მასივს 
// და დააბრუნებს ლიდერბორდს ქულების მიხედვით. შედეგი: 
// const arr =[
//   { name: "Ana", score: 50 },
//   { name: "Nika", score: 80 },
//   { name: "Luka", score: 70 }
// ] 
// function leaderboard(arr) {
//     const sorted = arr.sort((a,b) => b.score - a.score)
//     const leaderboard = []
//     sorted.forEach((item,i) => {
//         leaderboard.push({...item,rank:i+1})
//     })
//     return leaderboard
// }
// console.log(leaderboard(arr))


// 3) დაწერეთ ფუნცქია რომელიც დააბრუნებს მხოლოდ იმ ობიექტს რომლის სათაურიც ყველაზე გრძელია. მაგ:  =>   { title: "The Lord of the Rings", year: 2001 }
// const movies = [
//   { title: "Up", year: 2009 }, { title: "The Lord of the Rings", year: 2001 }
// ]
// function longestTitle(moveis) {
//     return moveis.sort((a,b) => b.title.length - a.title.length)[0]
// }
// console.log(longestTitle(movies))

// 4) დაწერეთ ფუნქცია რომელიც გამოითვლის საშუალო ასაკს თითოეულ დეპარტამენტის 
// და დააბრუნებს შესაბამის ობიექტს. მაგ: . => { HR: 25, IT: 26 }
const employeeData = [
  { name: "Ana", dept: "HR", age: 25 },
  { name: "Nika", dept: "IT", age: 30 },
  { name: "Luka", dept: "IT", age: 22 }
]

function avarageAge(employeeData){
    return employeeData
}

console.log(avarageAge(employeeData))
// 5) დაწერეთ ფუნქცია რომელიც პარამეტრად მიიღებს კომენტარების მასივს და დააბრუნებს სიტყვების რაოდენობას მაგ: [
//   { id:1, comment:"Hello world" }, 
//   { id:2, comment:"This is great!" },
//   { id:3, comment:"" }
// ] => 5