export class CreateBudgetCommand {
  constructor(
    readonly id: string,
    readonly leadId: string,
    readonly userId: string,
    readonly productId: string,
    readonly amount: number,
  ) {}
}
