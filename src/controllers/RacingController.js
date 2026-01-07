import InputView from '../views/InputView.js';
import OutputView from '../views/OutputView.js';
import InputValidator from '../validators/InputValidator.js';
import RacingGame from '../models/RacingGame.js';

class RacingController {
  async start() {
    const carNames = await RacingController.#getCarNames();
    const roundCount = await RacingController.#getRoundCount();

    const racingGame = new RacingGame(carNames);

    OutputView.printResultMessage();
    RacingController.#playRounds(racingGame, roundCount);

    const winners = racingGame.getWinners();
    OutputView.printWinners(winners);
  }

  static async #getCarNames() {
    const input = await InputView.readCarNames();
    const carNames = input.split(',').map((name) => name.trim());
    InputValidator.validateCarNames(input);
    return carNames;
  }

  static async #getRoundCount() {
    const input = await InputView.readRoundCount();
    InputValidator.validateRoundCount(input);
    return Number(input);
  }

  static #playRounds(racingGame, roundCount) {
    for (let i = 0; i < roundCount; i += 1) {
      racingGame.playRound();
      OutputView.printRoundResult(racingGame.getCars());
    }
  }
}

export default RacingController;
