import { NumberValueObject } from "@Shared/domain/ValueObjects/NumberValueObject"

export class Subtotal extends NumberValueObject {
  constructor(value: number) {
    super(value)
    if (value < 0) {
      throw new Error("Subtotal cannot be negative")
    }
  }
}
