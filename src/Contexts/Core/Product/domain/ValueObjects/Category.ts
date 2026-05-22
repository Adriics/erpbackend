import { StringValueObject } from "@Shared/domain/ValueObjects/StringValueObject"

export class Category extends StringValueObject {
  constructor(value: string) {
    super(value)
  }
}
