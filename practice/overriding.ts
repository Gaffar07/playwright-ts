
class abc{

    public constructor(){

    }

    public getdata(){
        console.log("A class")
    }

}
class bce extends abc{

    public constructor(){
        super()
    }

    public getdata(){
        console.log("b class")
    }
}

const obj:abc=new bce()
obj.getdata()
