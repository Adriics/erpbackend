import { Invoice } from "@Core/Invoice/domain/Invoice"
import { Amount } from "@Core/Invoice/domain/ValueObjects/Amount"
import { Id } from "@Core/Invoice/domain/ValueObjects/Id"
import { InvoiceStatus } from "@Core/Invoice/domain/ValueObjects/InvoiceStatus"
import { StripePaymentLink } from "@Core/Invoice/domain/ValueObjects/StripePaymentLink"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"
import { ValueObjectTransformer } from "@Shared/domain/ValueObjects/ValueObjectTransformer"
import { EntitySchema } from "typeorm"

export const InvoiceSchema = new EntitySchema<Invoice>({
  name: "Invoice",
  target: Invoice,
  tableName: "invoices",
  columns: {
    id: {
      type: String,
      primary: true,
      transformer: ValueObjectTransformer(Id),
    },
    leadId: {
      type: String,
      transformer: ValueObjectTransformer(Id),
    },
    userId: {
      type: String,
      transformer: ValueObjectTransformer(Id),
    },
    amount: {
      type: "decimal",
      precision: 10,
      scale: 2,
      transformer: ValueObjectTransformer(Amount),
    },
    budgetId: {
      type: String,
      transformer: ValueObjectTransformer(Id),
    },
    status: {
      type: "varchar",
      transformer: {
        to: (value: InvoiceStatus) => value,
        from: (value: string) => value as InvoiceStatus,
      },
    },
    stripePaymentLink: {
      type: String,
      nullable: true,
      transformer: ValueObjectTransformer(StripePaymentLink),
    },
    stripeSessionId: {
      type: "varchar"
    },
    createdAt: {
      type: Date,
      createDate: true,
      transformer: ValueObjectTransformer(CreatedAt),
    },
    updatedAt: {
      type: Date,
      updateDate: true,
      transformer: ValueObjectTransformer(UpdatedAt),
    },
  },
})
