class Car {
  static MAX_NAME_LENGTH = 5;

  #name;
  #position = 0;

  constructor(name, position = 0) {
    Car.#validateName(name);
    this.#name = name;
    this.#position = position;
  }

  static #validateName(name) {
    if (name.length > Car.MAX_NAME_LENGTH) {
      throw new Error(`[ERROR] 자동차 이름은 ${Car.MAX_NAME_LENGTH}자 이하만 가능합니다.`);
    }
  }

  getName() {
    return this.#name;
  }

  getPosition() {
    return this.#position;
  }

  move(isValid) {
    if (isValid) {
      this.#position += 1;
    }
  }

  getPositionBar() {
    return '-'.repeat(this.#position);
  }
}

export default Car;
