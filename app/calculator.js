// Legacy calculator module - kept for backward compatibility with tests
function add(numbers) {
  if (!numbers) return 0;

  return numbers
    .split(',')
    .map(x => {
      const num = parseInt(x.trim(), 10);
      if (isNaN(num)) throw new Error(`Invalid number: ${x}`);
      return num;
    })
    .reduce((a, b) => a + b, 0);
}

module.exports = { add };
