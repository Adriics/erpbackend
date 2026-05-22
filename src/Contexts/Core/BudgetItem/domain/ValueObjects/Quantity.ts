import { NumberValueObject } from "@Shared/domain/ValueObjects/NumberValueObject"

export class Quantity extends NumberValueObject {
  constructor(value: number) {
    super(value)
  }
}
