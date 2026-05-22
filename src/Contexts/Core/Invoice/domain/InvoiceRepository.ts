import { Criteria } from "@Shared/domain/Criteria/Criteria"
import { Id } from "./ValueObjects/Id"
import { Nullable } from "@Shared/domain/Nullable"
import { Invoice } from "./Invoice"

export interface InvoiceRepository {
  persist(invoice: Invoice): Promise<void>
  search(criteria: Criteria): Promise<Array<Invoice>>
  find(id: Id): Promise<Nullable<Invoice>>
}
