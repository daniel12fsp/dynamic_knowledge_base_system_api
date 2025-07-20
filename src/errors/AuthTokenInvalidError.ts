export class AuthTokenInvalidError extends Error {
  constructor() {
    super(`Invalid token`);
  }
}
