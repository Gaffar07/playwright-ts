class a{

    public constructor(){

    }

    public getdata(){
        console.log("A class")
    }
}

class b extends a{

    public constructor(){
        super()
        this.getData1()
       

    }

    public getData1(){
        this.getdata() 
        console.log("b class")
    }
}

let ob=new b()