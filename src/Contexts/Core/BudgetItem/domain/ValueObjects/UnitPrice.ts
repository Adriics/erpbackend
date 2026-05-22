import { NumberValueObject } from "@Shared/domain/ValueObjects/NumberValueObject"

export class UnitPrice extends NumberValueObject {
  constructor(value: number) {
    super(value)
  }
}
