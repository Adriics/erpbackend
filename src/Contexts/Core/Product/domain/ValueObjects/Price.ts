import { NumberValueObject } from "@Shared/domain/ValueObjects/NumberValueObject"

export class Price extends NumberValueObject {
  constructor(value: number) {
    super(value)
    if (value < 0) {
      throw new Error("Price cannot be negative")
    }
  }
}
