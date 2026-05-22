import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject"

export class StripePaymentLink extends StringValueObject {
  constructor(value: string) {
    super(value)
  }
}
