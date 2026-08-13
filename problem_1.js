function matchWinner(teamAGoals, teamBGoals) {
    if(typeof teamAGoals!="number" || typeof teamBGoals!="number" || isNaN(teamAGoals) || isNaN(teamBGoals))
  {
    return "Invalid";
  }

  if(teamAGoals > teamBGoals)
  {
    return "Team A Won";
  }
  else if(teamAGoals < teamBGoals)
  {
    return "Team B Won";
  }
  else
  {
    return "Draw";
  }

}

console.log(matchWinner(3, 1));   
console.log(matchWinner(1, 3));   
console.log(matchWinner(2, 2));   // Draw
console.log(matchWinner(0, 0));   // Draw

console.log(matchWinner("3", 1)); // Invalid
console.log(matchWinner(3, "1")); // Invalid
console.log(matchWinner(NaN, 2)); // Invalid