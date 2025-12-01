// exe1.1
function say_hello(){
    console.log(`hello from functuon`)

}
// say_hello()

// exe1.2
function print_one_to_three(){
    for (let i=0;  i< 3; i++){
        console.log(i+1)
    }
}
// print_one_to_three()

// exe1.3
function printLength(){
    const names=["bob","dob",'sob',"nob"]
    console.log(names.length)
}
// printLength()

// exe1.4
function printStudent(){
    obj={name:"dana",age:16}
    console.log(obj.name,obj.age)
}
// printStudent()

// exe1.5
function EvensToTen(){
    for (let i = 1 ; i < 11 ;i ++){
        if (i%2===0) console.log(i)
    }
}
// EvensToTen()

// exe1.6
function sumTwoNumbers(){
    const a = 5
    const b = 7
    return a + b
}
sum=sumTwoNumbers()
// console.log(`the sum is ${sum}`) 

// exe1.7
const names = ["Dana", "Noa", "Yossi", "Ali"]
function getNamesLength(names){
    return names.length;
}
 const names_len=getNamesLength( names )
// if (names_len >=4){
//     console.log("Big class")}
//     else {console.log("small class")}

// exe1.8
function  getGrade(){
    const grade = 72
    return grade
}
studentGrade=getGrade()
// if (studentGrade >= 60){
//     console.log('passed')}
//     else {console.log("Failed")}

// exe1.9
function getProduct(){
    const x = 2
    const y = 3
    const z = 4
    return x * y * z 
}
prod=getProduct()
// console.log(`product is ${prod}`)

// exe1.10
function calculateFinalPrice(){
    const price = 200
    const discount = 20 
    return price - discount
}
// const finalprice = calculateFinalPrice()
// console.log(`final price is ${finalprice}`)

// exe2.1
function printScore(score){
    // console.log(`score is ${score}`)
}
let score  = 80
printScore(score)

// exe2.2
let grade = 50
function increaseGrade(grade) {
    grade+=10
    console.log(grade)
}
// increaseGrade(grade)
// console.log(grade)

// exe2.3
 let counter = 0
 function incrementCounter(){
    counter+=1
    console.log(counter)
 }
//  incrementCounter()
//  incrementCounter()
//  incrementCounter()
//  console.log(counter)

// exe2.4
let name = "Outer"
function printName(name){
    console.log(name)

}
// printName("inner")

// exe2.5
function createSecret(){
    let secret = 1234
    console.log(secret)

}
// createSecret()
// console.log(secret)

// exe2.6
function sum_of_to(a,b){
return a + b
}
let a = 100
// console.log(sum_of_to(5,7))

// exe2.7
function studnet_aditor(studnet){
    studnet.grade=100
    console.log(studnet)

}
const studnet ={name:"benny",grade:70}
// studnet_aditor(studnet)
// console.log(studnet.grade)

// exe2.8
function sum_of_array(array){
    let sum=0
    for (let i=0 ; i<array.length; i++)
        sum+=array[i]
    console.log(sum)
}
const numbers = [1,2,3,4]
// sum_of_array(numbers)
// console.log(numbers)

// exe2.9
function message_printer(message=undefined){
if (message)
    {console.log(message)}
else {console.log("No message")}
}
// message_printer("v")
// message_printer()

// exe2.10
const baseScore = 50 
function addBonus(baseScore){
    baseScore += 20
    console.log(baseScore)
}
// addBonus(baseScore)
// console.log(baseScore)

// exe3.1
const sayHi = ()=>{
console.log("Hi from arrow function")
}
// sayHi()

// exe3.2
const doubleNumber = (n)=>{
return n * 2 
}
// console.log(doubleNumber(1))

// exe3.3
const sumThree = (a,b,c)=>{
    return a+b+c
}
// console.log(sumThree(1,1,1))

// exe3.4
const getFirstElement =(array)=>{
    return array[0]
}
array=["a","b","c"]
// console.log(getFirstElement(array))

// exe3.5
const isAdult=(age)=>{if (age >= 18){
    return true
}
else {return false}
}
// console.log(isAdult(17))
// console.log(isAdult(19))

// exe3.6
const square = (n) => n * n;

for (let i = 1; i <= 3; i++) {
    console.log(`Square of ${i} is: ${square(i)}`);
}
// square(5)

// exe3.7
const getLength = (str) =>{
    return str.length
}
// console.log(getLength("abc"))

// exe3.8
const toUpperArray =(array)=>{
    upper_array=[]
    for (let i = 0; i <array.length ; i++)
        upper_array.push(array[i].toUpperCase())
    return upper_array
}
// array=["a","b","c"] 
// console.log(toUpperArray(array))

// exe3.9
const sumArray = (array)=>{
    sum=0
    for (let i = 0; i <array.length ; i++)
        sum +=array[i]
    return sum
}
const array2 = [10, 20, 30]
// console.log(sumArray(array2))

//  exe3.10
const createStudent =(name,age)=>{
    return {name:name,age:age}
}
// console.log(createStudent("benny",25))