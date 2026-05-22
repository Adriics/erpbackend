import { QueryResponse } from "@Shared/domain/QueryBus/QueryResponse"

export type BudgetWithDetailsResponseBody = {
  readonly id: string
  readonly leadName: string
  readonly userName: string
  readonly items?: Array<{
    productId: string
    productName: string
    quantity: number
    unitPrice: number
  }>
  readonly subtotal: number
  readonly tax: number
  readonly total: number
  readonly status: string
  readonly createdAt: Date
}

export class BudgetWithDetailsResponse implements QueryResponse<BudgetWithDetailsResponseBody> {
  constructor(readonly response: BudgetWithDetailsResponseBody) { }
}
