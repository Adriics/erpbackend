import { Id } from "@Core/Budget/domain/ValueObjects/Id"
import { BudgetItem } from "@Core/BudgetItem/domain/BudgetItem"
import { Quantity } from "@Core/BudgetItem/domain/ValueObjects/Quantity"
import { UnitPrice } from "@Core/BudgetItem/domain/ValueObjects/UnitPrice"
import { ValueObjectTransformer } from "@Shared/domain/ValueObjects/ValueObjectTransformer"
import { EntitySchema } from "typeorm"

export const BudgetItemSchema = new EntitySchema<BudgetItem>({
  name: "BudgetItem",
  target: BudgetItem,
  tableName: "budget_items",
  columns: {
    id: {
      type: String,
      primary: true,
      transformer: ValueObjectTransformer(Id),
    },
    budgetId: {
      type: String,
      transformer: ValueObjectTransformer(Id),
    },
    productId: {
      type: String,
      transformer: ValueObjectTransformer(Id),
    },
    quantity: {
      type: Number,
      transformer: ValueObjectTransformer(Quantity),
    },
    unitPrice: {
      type: "decimal",
      precision: 10,
      scale: 2,
      transformer: ValueObjectTransformer(UnitPrice),
    },
  },
})
