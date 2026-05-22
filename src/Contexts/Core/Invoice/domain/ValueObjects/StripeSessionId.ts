import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject"

export class StripeSessionId extends StringValueObject {
  constructor(value: string) {
    super(value)
  }
}
