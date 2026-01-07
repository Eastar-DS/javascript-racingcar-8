class Car {
  static MOVE_THRESHOLD = 4;

  #name;

  #position;

  constructor(name) {
    this.#name = name;
    this.#position = 0;
  }

  move(randomValue) {
    if (randomValue >= Car.MOVE_THRESHOLD) {
      this.#position += 1;
    }
  }

  getPosition() {
    return this.#position;
  }

  getName() {
    return this.#name;
  }
}

export default Car;
