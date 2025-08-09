(()=>{
    function parseNumber(input: number | string): number | null{
        const num = typeof input === "string" ? parseFloat(input) : input;
        return isNaN(num) ? null : num;
    }
    
    function Addition(a: number|string, b:number|string):number|string{
        const numA=parseNumber(a);
        const numB=parseNumber(b);
        if(numA===null || numB===null){
            return `khong hop le`;
        }
        return numA+numB;
    }

    function Subtraction(a: number|string, b:number|string):number|string{
        const numA=parseNumber(a);
        const numB=parseNumber(b);
        if(numA===null || numB===null){
            return `khong hop le`;
        }
        return numA-numB;
    }

    function Multiplication(a: number|string, b:number|string):number|string{
        const numA=parseNumber(a);
        const numB=parseNumber(b);
        if(numA===null || numB===null){
            return `khong hop le`;
        }
        return numA*numB;
    }

    function Division(a: number|string, b:number|string):number|string{
        const numA=parseNumber(a);
        const numB=parseNumber(b);
        if(numA===null || numB===null){
            return `khong hop le`;
        }
        if(numB===0){
            return `Khong the chia cho 0`
        }
        return numA/numB;
    }
    
})();