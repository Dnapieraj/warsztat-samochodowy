export class BookingError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BookingError";
  }
}

export class SlotTakenError extends BookingError {
  constructor() {
    super("Ten termin został właśnie zajęty. Wybierz inną godzinę.");
    this.name = "SlotTakenError";
  }
}
