const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function retry(fn, attempts = 3, factor = 2, initialDelay = 500) {
  let delay = initialDelay;
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt === attempts) break;
      await wait(delay);
      delay *= factor;
    }
  }

  throw lastError;
}

module.exports = { retry };
