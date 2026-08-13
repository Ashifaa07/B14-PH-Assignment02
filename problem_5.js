function averageResponseTime(times) {
  if (!Array.isArray(times)) {
        return "Invalid";
   }
   
   if (times.length === 0) {
        return "Invalid";
    }
   
 let total = 0;
    for (let i = 0; i < times.length; i++) {
         if(isNaN(times[i]) || typeof times[i]!="number")
         {
            return "Invalid";
         }
        total = total + times[i];
    }
   
  return total / times.length;
}

console.log(averageResponseTime([10, 20, 30]));
// 20

console.log(averageResponseTime([100, 200, 300, 400]));
// 250

console.log(averageResponseTime([5]));
// 5

console.log(averageResponseTime([]));
// Invalid

console.log(averageResponseTime("10,20,30"));
// Invalid

console.log(averageResponseTime([10, "20", 30]));
// Invalid