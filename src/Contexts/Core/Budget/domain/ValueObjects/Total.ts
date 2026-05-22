import { NumberValueObject } from "@Shared/domain/ValueObjects/NumberValueObject"

export class Total extends NumberValueObject {
  constructor(value: number) {
    super(value)
  }
}
