var x = "using module export";

function calculateSum(a, b){
  const sum = a+b;
  console.log(sum);
}

module.exports = {x, calculateSum};