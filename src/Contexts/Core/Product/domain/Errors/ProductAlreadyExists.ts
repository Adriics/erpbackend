export class ProductAlreadyExists {
  constructor(private readonly id: string) {}

  getMessage(): string {
    return `Product with id ${this.id} already exists.`
  }
}
