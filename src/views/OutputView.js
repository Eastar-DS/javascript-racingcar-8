import { Console } from '@woowacourse/mission-utils';

class OutputView {
  static printResultMessage() {
    Console.print('\n실행 결과');
  }

  static printRoundResult(cars) {
    cars.forEach((car) => {
      const position = '-'.repeat(car.getPosition());
      Console.print(`${car.getName()} : ${position}`);
    });
    Console.print('');
  }

  static printWinners(winners) {
    const winnerNames = winners.map((winner) => winner.getName()).join(', ');
    Console.print(`최종 우승자 : ${winnerNames}`);
  }
}

export default OutputView;
