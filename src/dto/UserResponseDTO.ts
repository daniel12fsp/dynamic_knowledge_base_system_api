export class UserResponseDTO {
  constructor(
    public id: string,
    public name: string,
    public email: string,
    public string: string,
    public createdAt: string,
    public updatedAt: string,
    public token?: string,
  ) {}
}
