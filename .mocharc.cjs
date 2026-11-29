// Every test is synchronous, and mocha can't stop a synchronous test
// part way through. A timeout would only check how long a test took,
// and on a busy machine the slow tests would fail.
module.exports = {timeout: 0}
