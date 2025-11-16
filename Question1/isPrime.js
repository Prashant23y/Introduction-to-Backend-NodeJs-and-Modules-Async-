function isPrime(n){
    if(typeof n !== "number" || isNaN(n)) return "Invalid input: Please enter a numeric value";

    if(n < 2) return "Not a prime number";

    for(let i = 2; i * i <= n; i++){
        if(n % i == 0){
            return `${n} is not a prime number`;
        }
    }

    return `${n} is a prime number`;
}

module.exports = isPrime;