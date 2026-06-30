export class Customer {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly name: string,
    public readonly payuCustomerId: string | null,
    public readonly createdAt: Date,
  ) {}
}
