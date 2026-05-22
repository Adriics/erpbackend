export class CreateBudgetCommand {
  constructor(
    readonly id: string,
    readonly leadId: string,
    readonly userId: string,
    readonly items: Array<{ productId: string; quantity: number }>,
  ) {}
}
