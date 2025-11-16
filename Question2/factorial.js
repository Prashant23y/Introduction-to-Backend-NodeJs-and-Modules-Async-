function factorial(n){

    if(typeof(n) !== "number" || isNaN(n))
        return "Invalid input: please enter a valid number.";

    if(n < 0) 
        return "Factoial is not defined for negative number";

    if(n === 0) return 1;

    let ans = 1;
    for(let i = 1; i <= n; i++){
        ans *= i;
    }

    return `Factorial of ${n} is: ${ans}`;

}

module.exports = factorial;