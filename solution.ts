const formatValue=(input:string | number | boolean | undefined)=>{
if(typeof input==="string"){
    return input.toUpperCase();
}
else if(typeof input==="number"){
   return input*10;
}
else if(typeof input==="boolean"){
    return input?false:true
}
else{
    return 0;
}
}


const  getLength=(input:string | any[]):number=>{
if(typeof input==="string"){
    return input.length;
}
else if(Array.isArray(input)){
    return input.length;
}

else{
    return 0;
}

}


class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}

type Rating=0|1|2|3|4|5;
type Item={
    title:string,
    rating:Rating | number
}
function filterByRating(res:Item[]):Item[]{
    return res.filter((i)=>i.rating>=4 && i.rating<=5);
}



type userObjects={
    id:number,
    name:string,
    email:string,
    isActive:boolean
}
function filterActiveUsers(res:userObjects[]):userObjects[]{
    return res.filter((i)=>i.isActive===true);
}


interface Book{
    title:string,
    author:string,
    publishedYear:number,
    isAvailable:boolean,




}

function printBookDetails(bk:Book){
    let checkavailable=bk.isAvailable? "Yes" :"No";
    return `Title: ${bk.title}, Author: ${bk.author}, Published: ${bk.publishedYear}, Available: ${checkavailable}` 
}

function getUniqueValues(nums1:(string | number)[], nums2: (string | number)[]):(string | number)[] {
const res:(string|number)[]=[]
for (let i = 0; i < nums1.length; i++) {
        res.push(nums1[i]);    
    }

for( let j=0;j<nums2.length;j++){
    let isExist=false;
    for(let k=0;k<res.length;k++){
        if(res[k] === nums2[j]){
            isExist=true;
            break;
        }
    }
    if(!isExist){
        res.push(nums2[j]);
    }
}
return res;





}

type Products={
    name:string,
    price:number,
    quantity:number,
    discount?:number
}

function calculateTotalPrice(res:Products[]):number{
  if(res.length===0){
    return 0
  }
  return res.reduce((a,p)=>{
    if(res.length===0){
        return 0;
    }
    let subtotal=p.price*p.quantity;
    if(p.discount){
        let discountAm=subtotal*((p.discount)/100);
        subtotal=subtotal-discountAm;
    }
    return subtotal+a;


  },0)
}
