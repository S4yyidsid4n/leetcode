
var createCounter = function(init) {
    let value=init;
    return {
        increment:()=>{
            return ++value;
        },
        decrement:()=>{
            return --value;
        },
        reset:()=>{
            return value=init
        }
    }
};

