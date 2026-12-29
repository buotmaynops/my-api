// Business logic (kept separate from the web server)
function add(a, b) {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('a and b must be numbers');
  }
  return a + b;
}
module.exports = { add };
