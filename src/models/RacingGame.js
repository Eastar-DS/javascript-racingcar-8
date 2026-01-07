import { Random } from '@woowacourse/mission-utils';
import Car from './Car.js';

class RacingGame {
  static MIN_RANDOM = 0;

  static MAX_RANDOM = 9;

  #cars;

  constructor(carNames) {
    this.#cars = carNames.map((name) => new Car(name));
  }

  playRound() {
    // eslint-disable-next-line implicit-arrow-linebreak
    const randomValues = this.#cars.map(() =>
      Random.pickNumberInRange(RacingGame.MIN_RANDOM, RacingGame.MAX_RANDOM),
    );
    this.#cars.forEach((car, index) => car.move(randomValues[index]));
  }

  getCars() {
    return this.#cars;
  }

  getWinners() {
    const maxPosition = Math.max(...this.#cars.map((car) => car.getPosition()));
    return this.#cars.filter((car) => car.getPosition() === maxPosition);
  }
}

export default RacingGame;
