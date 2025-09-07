//open the pdf in notion and do from there for week14.1. try all questins. very easy

// interface Person{
//     name:string;
//     age:number;
//     greet(phrase:string):void;
// }

// class Empldkjoyee implements Person {
//     name: string;
//     age: number;

//     constructor(n: string, a: number) {
//         this.name = n;
//         this.age = a;
//     }

//     greet(phrase: string): void {
//         console.log(`${phrase} ${this.name}`);
//     }
// }

// const emp1 = new Employee("Imad", 22);
// emp1.greet("Hello, my name is");


// interface person{
//     name:string;
//     age:number;
//     greet(phrase:string):void
// }

// class Employee implements Person{
//     name:string;
//     age:number;

//     constructor(n:string,a:number){
//         this.name=n;
//         this.age=a;
//     }
//     greet(phrase:string):void {
//         console.log()
// //     }
// // }

// type stringornumber =string| number


// function printid(id:stringornumber){
//     console.log(`ID: ${id}`);
// }

// printid(101);
// printid("2179")

// type Employee={
//     name:string;
//     startdate:Date;
// }

// type Manager={
//     name:string;
//     department:string;
// }

// type Teamlead= Employee&Manager;

// const teamlead:Teamlead={
//     name:"harkirat",
//     startdate:new Date(),
//     department:"software"
// }


// function maxvalue(arr:number[]){
//     let max=0;
//     for(let i=0;i<arr,)
// }

// console.log(maxValue([1, 2, 3]));

// interface User {
// 	firstName: string;
// 	lastName: string;
// 	age: number;
// }

// function legalusers(arr:number[]){
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>18){

//         }
//     }
// }

// function identity<T>(arg: T): T {
//     return arg;
// }

// let output1 = identity<string>("myString");
// let output2 = identity<number>(100);

interface User{
    name:string;
    id:number;
    email:string
}

type userprofile=Pick<UserActivation,'name'|'email'

const displayuserpfile = user

