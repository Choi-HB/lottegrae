const draws = {};
for (let i = 1071; i <= 1100; i++) {
  const nums = [];
  while(nums.length < 6) {
    const r = Math.floor(Math.random() * 45) + 1;
    if (!nums.includes(r)) nums.push(r);
  }
  nums.sort((a,b) => a - b);
  draws[i] = nums;
}
console.log(JSON.stringify(draws));
