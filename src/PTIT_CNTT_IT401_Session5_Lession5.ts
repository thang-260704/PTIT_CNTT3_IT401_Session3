(()=>{
    class Rectangle{
        private width:number;
        private height:number;

        constructor(width:number,height:number){
            this.width=width;
            this.height=height;
        }

        getWidth():number{
            return this.width;
        }

        getHeight():number{
            return this.height;
        }

        setWidth(input:number){
            this.width=input;
        }

        setHeight(input:number){
            this.height=input;
        }

        getArea():number{
            return this.width*this.height;
        }

        getPerimeter():number{
            return 2*(this.width+this.height);
        }
    }

    const rect = new Rectangle(5, 10);
    console.log("Chieu rong:", rect.getWidth());
    console.log("Chieu dai:", rect.getHeight());
    console.log("Chu vi:", rect.getPerimeter());
    console.log("Dien tich:", rect.getArea());

    rect.setWidth(8);
    rect.setHeight(12); 
    console.log("Chieu rong:", rect.getWidth());
    console.log("Chieu dai:", rect.getHeight());
    console.log("Chu vi:", rect.getPerimeter());
    console.log("Dien tich:", rect.getArea());
})();