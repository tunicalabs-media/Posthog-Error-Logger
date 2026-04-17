function normalizeError(err) {
  if (err instanceof Error) return err;

  try {
    return new Error(
      typeof err === 'string' ? err : JSON.stringify(err)
    );
  } catch {
    return new Error('Unknown error');
  }
}

module.exports = { normalizeError };