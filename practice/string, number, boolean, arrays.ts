   export {};// add this line at the top so the file has its own scope

const data1: string = 'Gaffar';   // const, since these values don't change
const active: boolean = true;     // lowercase first letter, the usual style
const value: number = 101;
const size: number[] = [1, 2, 3, 4, 5];


console.log(typeof data1, typeof active, typeof value, typeof size);

for (let n of size) {
  console.log(n);
}


for(let i=0;i<size.length;i++){
    console.log(size[i])
}