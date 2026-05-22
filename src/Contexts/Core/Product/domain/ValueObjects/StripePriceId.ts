import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject"

export class StripePriceId extends StringValueObject {
  constructor(value: string) {
    super(value)
  }

  static create(value: string): StripePriceId {
    return new StripePriceId(value)
  }
}
