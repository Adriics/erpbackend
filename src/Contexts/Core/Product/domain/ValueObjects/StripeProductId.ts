import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject"

export class StripeProductId extends StringValueObject {
  constructor(value: string) {
    super(value)
  }

  static create(value: string): StripeProductId {
    return new StripeProductId(value)
  }
}
