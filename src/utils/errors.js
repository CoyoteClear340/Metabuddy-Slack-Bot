class MetaBuddyError extends Error {
  constructor(message, status = 500, code = "METABUDDY_ERROR") {
    super(message);
    this.status = status;
    this.code = code;
    Error.captureStackTrace(this, this.constructor);
  }
}

class ValidationError extends MetaBuddyError {
  constructor(message) {
    super(message, 400, "VALIDATION_ERROR");
  }
}

class NotFoundError extends MetaBuddyError {
  constructor(message) {
    super(message, 404, "NOT_FOUND");
  }
}

module.exports = {
  MetaBuddyError,
  ValidationError,
  NotFoundError,
};
