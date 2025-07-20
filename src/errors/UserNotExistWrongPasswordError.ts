export class UserNotExistWrongPasswordError extends Error {
  constructor() {
    super(`User not exist and/or wrong password error`);
  }
}
