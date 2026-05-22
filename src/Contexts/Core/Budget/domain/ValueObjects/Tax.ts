import { NumberValueObject } from "@Shared/domain/ValueObjects/NumberValueObject"

export class Tax extends NumberValueObject {
  constructor(value: number) {
    super(value)
  }
}
