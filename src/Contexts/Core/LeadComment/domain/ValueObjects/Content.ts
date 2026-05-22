import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject"

export class Content extends StringValueObject {
  constructor(value: string) {
    super(value)
    this.ensureLength(value)
  }

  private ensureLength(value: string): void {
    if (value.length > 500) {
      throw new Error("Content cannot exceed 500 characters.")
    }
  }
}
