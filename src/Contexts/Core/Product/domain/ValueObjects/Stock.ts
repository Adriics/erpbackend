import { NumberValueObject } from "@Shared/domain/ValueObjects/NumberValueObject"

export class Stock extends NumberValueObject {
  constructor(value: number) {
    super(value)
    if (value < 0) {
      throw new Error("Stock cannot be negative")
    }
  }
}
