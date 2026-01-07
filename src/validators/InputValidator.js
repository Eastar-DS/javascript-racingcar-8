class InputValidator {
  static MAX_NAME_LENGTH = 5;

  static ERROR_MESSAGES = {
    EMPTY_NAME: '[ERROR] 자동차 이름은 비어있을 수 없습니다.',
    NAME_TOO_LONG: '[ERROR] 자동차 이름은 5자 이하만 가능합니다.',
    DUPLICATE_NAME: '[ERROR] 자동차 이름은 중복될 수 없습니다.',
    INVALID_NUMBER: '[ERROR] 시도 횟수는 숫자여야 합니다.',
    INVALID_ROUND_COUNT: '[ERROR] 시도 횟수는 1 이상의 정수여야 합니다.',
  };

  static validateCarNames(carNamesInput) {
    const carNames = carNamesInput.split(',').map((name) => name.trim());

    this.#checkEmptyNames(carNames);
    this.#checkNameLength(carNames);
    this.#checkDuplicateNames(carNames);
  }

  static #checkEmptyNames(carNames) {
    if (carNames.some((name) => name === '')) {
      throw new Error(this.ERROR_MESSAGES.EMPTY_NAME);
    }
  }

  static #checkNameLength(carNames) {
    if (carNames.some((name) => name.length > this.MAX_NAME_LENGTH)) {
      throw new Error(this.ERROR_MESSAGES.NAME_TOO_LONG);
    }
  }

  static #checkDuplicateNames(carNames) {
    const uniqueNames = new Set(carNames);
    if (uniqueNames.size !== carNames.length) {
      throw new Error(this.ERROR_MESSAGES.DUPLICATE_NAME);
    }
  }

  static validateRoundCount(roundCountInput) {
    const roundCount = Number(roundCountInput);

    if (Number.isNaN(roundCount) || !Number.isInteger(roundCount)) {
      throw new Error(this.ERROR_MESSAGES.INVALID_NUMBER);
    }

    if (roundCount < 1) {
      throw new Error(this.ERROR_MESSAGES.INVALID_ROUND_COUNT);
    }
  }
}

export default InputValidator;
