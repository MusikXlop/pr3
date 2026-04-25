
function random(min, max) {
    return min + Math.random() * (max - min);
}


alert(random(1, 5));
alert(random(1, 5));
alert(random(1, 5));



function isPrime(n) {
    if (n <= 1) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(n); i += 2) {
        if (n % i === 0) return false;
    }
    return true;
}


console.log(isPrime(17)); 
console.log(isPrime(15)); 



function recursiveSum(n) {
    if (n === 0) return 0;

    if (n > 0) {
        return n + recursiveSum(n - 1);
    } else {
        return n + recursiveSum(n + 1);
    }
}


console.log(recursiveSum(5));   
console.log(recursiveSum(-3));  
