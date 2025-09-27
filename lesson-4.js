//1
// const arr = ["one","two","three"] 

// function removeLastLetter(arr){
//    return arr.map((el) => el.slice(0,-1))
// }

// console.log(removeLastLetter(arr))

// 2) იპოვეთ მასივში 2 ყველაზე პატარა ელემენტის ჯამი, მაგ: [19,5,42,2,77] => 7 
// const numsArr = [19,5,42,2,77]

// function sumMinNumbs(numsArr){
//     const min1 = Math.min(...numsArr)
//     numsArr.splice(numsArr.indexOf(min1), 1)
//     const min2 = Math.min(...numsArr)
//     return min1 + min2
// }

// console.log(sumMinNumbs(numsArr))

// 3) დააჯგუფეთ მოცემული მასივი ვალუტის მიხედვით, გაითვალისწინეთ თითეუილ ვალუტის ქვეშ უნდა შეინახოთ ტრანსაქციის მნიშვნელობა. მაგ: 
// const transactions =[
//   { amount: 10, currency: "USD" },
//   { amount: 20, currency: "EUR" },
//   { amount: 5,  currency: "USD" },
//   { amount: 50, currency: "EUR" }
// ]
// function groupByCurrency(transactions){
//    return transactions.reduce((prev,curr) => {
//         if(prev[curr.currency]) prev[curr.currency].push(curr.amount)
//         else prev[curr.currency] = [curr.amount]
//         return prev
//     },{})
// }
// console.log(groupByCurrency(transactions))



// 4) დაითვალეთ დადებითი რიცხვები და დააჯამეთ უარყოფითი რიცხვები პასუხი უნდა იყოს მასივი [10, -65]

// const nums = [10, 12, 4, 2,-2,-41,-21]

// function CuntPositiveSumNegatives(nums) {
//     const positives = []
//     return nums.reduce((prev,curr) =>{
//         if(curr > 0){
//             positives.push(curr)
//             prev[0] = positives.length
//         }else{
//             if(prev[1]){
//                 prev[1] += curr
//             }else{
//                 prev[1] = curr                
//             }
//         }
//         return prev
//     },[])
// }

// console.log(CuntPositiveSumNegatives(nums))

// 5) გამოთვალეთ მასივის რიცხვების ჯამი ForEach ის გამოყენებით მაგ: [10, 12, 4, 2] => 28
// const nums = [10, 12, 4, 2]

// function sum(nums) {
//     let sum = 0
//     nums.forEach(num => {
//         sum+=num
//     });
//     return sum;
// }
// console.log(sum(nums))


// 6) დაამუშავეთ მასივი რომ დააბრუნოს სტინგი მხოლოდ იმ ელემენტებით რომლის სიგრძე არის 5-ზე მეტი და შეაწებეთ #-ით მაგ: ["cat","parrot","dog","elephant"] => "PARROT#ELEPHANT"
// const arr = ["cat","parrot","dog","elephant"]
// function handleArr(arr){
//     let res = ''
//     arr.forEach(el => {
//         if(el.length > 5) {
//             if(!res){
//                 res +=el
//             }else{
//             res +="#"+el;
//             }
//         }
//     });
//     return res.toUpperCase()
// }

// console.log(handleArr(arr))

// 7) დააჯგუფეთ მასივი კლასის მიხედვით და გამოითვალეთ საშუალო ქულა, მაგ: 
// შედეგი: {"A": 85, "B" 75}

const arr = [
  { name: "Ann",  cls: "A", grade: 90 },
  { name: "Ben",  cls: "B", grade: 75 },
  { name: "Cara", cls: "A", grade: 80 },
]

// function groupByClass(arr){
//     const counted = arr.reduce((prev,curr) => {
//         const cls = curr.cls
//         if(prev[cls]){
//             prev[cls].count += 1 
//         }else{
//             prev[cls] = {count : 1}
//         }
//         return prev
//     },{})
//     console.log(counted,'counted')
//     return arr.reduce((prev,curr) => {
//         // console.log(prev,'prev')
//         // console.log(curr,'curr')
//         console.log(curr.cls == counted.A)

//         if(prev[curr.cls]){
            
//             prev[curr.cls] =  (prev[curr.cls] + curr.grade ) / 2
//         }else{
//             prev[curr.cls] = curr.grade
//         }
//         return prev
//     },{})
// }
function groupByClass(arr) {
  const totals = arr.reduce((acc, curr) => {
    const cls = curr.cls;
    if (!acc[cls]) {
      acc[cls] = { totalGrade: curr.grade, count: 1 };
    } else {
      acc[cls].totalGrade += curr.grade;
      acc[cls].count += 1;
    }
    return acc;
  }, {});

  // Now build the average object
  const averages = {};
  for (const cls in totals) {
    averages[cls] = totals[cls].totalGrade / totals[cls].count;
  }
  return averages;
}

console.log(groupByClass(arr));

