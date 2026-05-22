import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"

export type BudgetDetailsDto = {
  id: string
  leadName: string
  userName: string
  subtotal: number
  tax: number
  total: number
  status: string
  createdAt: Date
  items: Array<{
    productId: string
    productName: string
    quantity: number
    unitPrice: number
  }>
}

export interface BudgetDetailsReadRepository {
  findById(id: Id): Promise<Nullable<BudgetDetailsDto>>
}

