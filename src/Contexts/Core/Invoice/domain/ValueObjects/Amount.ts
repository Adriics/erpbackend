import { NumberValueObject } from "@Shared/domain/ValueObjects/NumberValueObject"

export class Amount extends NumberValueObject {
  constructor(value: number) {
    super(value)
  }
}
