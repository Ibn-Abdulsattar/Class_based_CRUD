import wrapAsync from "../utils/wrapAsync.js";

class BaseController {
  constructor() {
    const methods = Object.getOwnPropertyNames(Object.getPrototypeOf(this));
    methods.forEach((method) => {
      if (method !== "constructor" && typeof this[method] === "function") {
        this[method] = this[method].bind(this);
      }
    });
  }

  safe(method) {
    return wrapAsync(method.bind(this)); // 'this' here refers to your Controller Instance
  }
}

export default BaseController;
