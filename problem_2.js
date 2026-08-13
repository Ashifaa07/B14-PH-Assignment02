function isElevatorSafe(weights) {
    if(!Array.isArray(weights))
    {
        return "Invalid";
    }
  let total = 0;
  for(let i=0; i < weights.length; i++)
  {
    total=total+weights[i];
  }
  if(total <= 400)
  {
    return true;
  }
  else
  {
    return false;
  }
}

console.log(isElevatorSafe([50, 60, 70]));   // true
console.log(isElevatorSafe([100, 100, 100, 100])); // true
console.log(isElevatorSafe([200, 150, 100])); // false
console.log(isElevatorSafe([])); // true
console.log(isElevatorSafe("100,200")); // Invalid
