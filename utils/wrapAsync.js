class ErrorHandler {
  static wrapAsync(fnx) {
    return function (req, res, next) {
      Promise.resolve(fnx(req, res, next)).catch(next);
    };
  }
}

export default ErrorHandler.wrapAsync;
