import { Budget } from "@Core/Budget/domain/Budget"
import { Subtotal } from "@Core/Budget/domain/ValueObjects/Subtotal"
import { Tax } from "@Core/Budget/domain/ValueObjects/Tax"
import { Total } from "@Core/Budget/domain/ValueObjects/Total"
import { BudgetStatus } from "@Core/Budget/domain/ValueObjects/BudgetStatus"
import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { ValueObjectTransformer } from "@Shared/domain/ValueObjects/ValueObjectTransformer"
import { EntitySchema } from "typeorm"
import { CreatedAt } from "@Shared/domain/SharedValueObjects/CreatedAt"
import { UpdatedAt } from "@Shared/domain/SharedValueObjects/UpdatedAt"

export const BudgetSchema = new EntitySchema<Budget>({
  name: "Budget",
  target: Budget,
  tableName: "budgets",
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
    subtotal: {
      type: "decimal",
      precision: 10,
      scale: 2,
      transformer: ValueObjectTransformer(Subtotal),
    },
    tax: {
      type: "decimal",
      precision: 10,
      scale: 2,
      transformer: ValueObjectTransformer(Tax),
    },
    total: {
      type: "decimal",
      precision: 10,
      scale: 2,
      transformer: ValueObjectTransformer(Total),
    },
    status: {
      type: String,
      enum: BudgetStatus,
    },
    createdAt: {
      type: Date,
      createDate: true,
      name: "createdAt",
      transformer: ValueObjectTransformer(CreatedAt),
    },
    updatedAt: {
      type: Date,
      updateDate: true,
      name: "updatedAt",
      transformer: ValueObjectTransformer(UpdatedAt),
    },
  },
})
