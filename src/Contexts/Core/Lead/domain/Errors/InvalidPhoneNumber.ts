export class InvalidPhoneNumber extends Error {
  constructor(value: number) {
    super(
      `The phone number ${value} is not valid. It must be a 10-digit number.`,
    )
    this.name = "InvalidPhoneNumber"
  }
}
