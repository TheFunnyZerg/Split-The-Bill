let group = { 
    A: 20, 
    B: 15, 
    C: 10
};
console.log(splitBill(group));

function splitBill(expenses) {
    let
        names = Object.keys(expenses),
        sum = Object.values(expenses).reduce((sum, current) => sum + current, 0),
        avg = sum / names.length,
        result = {};

  for (let name of names) {
    result[name] = (expenses[name] - avg).toFixed(2);
  }

  return result;
}