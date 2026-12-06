class demo{

private  name3:string;

public constructor(name3:string){

    this .name3=name3
}


public getName(): string{
return "Hello "+this.name3
    
}


public getData(): void{
console.log("i will not return anything!!!")
    
}


public getSum(a:number,b:number):number{

    return a+b
}


// 2. Same thing as an arrow function
 addArrow = (a: number, b: number): number => {
  return a + b;
};

// 3. One-line version: no { } and no return needed
 addShort = (a: number, b: number): number => a + b;
addmulti=(a:number,b:number):number=>a*b


}



const d=new demo('Gaffar')
d.getData()
let total:number=d.getSum(5,2)
console.log("total is "+total)

console.log(d.getName())
console.log(d.addArrow(4,7))
console.log(d.addShort(4,7))
console.log(d.addmulti(2,6))