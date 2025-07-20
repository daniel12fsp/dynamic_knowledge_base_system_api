export class UserEmailAlreadyUsedError extends Error {
  constructor() {
    super(`User's email already used`);
  }
}
