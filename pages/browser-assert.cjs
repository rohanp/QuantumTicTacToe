// Graph.js only uses the callable Node assertion in its built-in test helpers.
module.exports = function assert(value, message) {
  if (!value) throw new Error(message || 'Assertion failed');
};
