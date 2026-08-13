function calculateAiCost(tokensUsed) {
 if(isNaN(tokensUsed) || tokensUsed < 0 || typeof tokensUsed!="number")
 {
    return "Invalid";
 }
 if(tokensUsed <= 500)
 {
    return 0;
 }

 let extraChargeAdd= tokensUsed - 500;
 let addCharge= Math.floor(extraChargeAdd/100);
 let extrabill= addCharge*5;

return extrabill;

}


console.log(calculateAiCost(400));   // 0
console.log(calculateAiCost(500));   // 0
console.log(calculateAiCost(600));   // 5
console.log(calculateAiCost(700));   // 10
console.log(calculateAiCost(750));   // 10
console.log(calculateAiCost(1000));  // 25
console.log(calculateAiCost(-50));   // Invalid
console.log(calculateAiCost("500")); // Invalid
console.log(calculateAiCost(NaN));   // Invalid