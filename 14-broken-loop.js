
// function sumRange(n){
//     let total = 0;

// for(let i = 1; i <= n; i++){
//     console.log("i>>",i);
//     total += i;


// }
// return total;

// }
// console.log(sumRange(81));





function countEven(number){
    let count = 0;

    for(let i = 0; i < number.length; i++){
        console.log("i>>>", i , number[i]);
        if(number[i] % 2 === 0){
            count++;
            //i++
        }

        
    }
    return count;
}
console.log(countEven([2,4,6,8,7,9,25,24,26,36]));