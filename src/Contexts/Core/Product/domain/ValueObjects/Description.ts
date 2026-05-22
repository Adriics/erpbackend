import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject"

export class Description extends StringValueObject {
  constructor(readonly value: string) {
    super(value)
    this.validate()
  }

  private validate() {
    if (this.valueOf().length === 0) {
      throw new Error("Description cannot be empty")
    }
    if (this.valueOf().length > 255) {
      throw new Error("Description cannot be longer than 255 characters")
    }
  }
}
