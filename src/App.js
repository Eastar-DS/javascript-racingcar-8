import { Console, Random } from '@woowacourse/mission-utils';

class App {
  async run() {
    // 차들 이름 입력받기
    const inputCars = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );

    // 차들 이름으로 오브젝트만들기
    const inputCarsObject = {};
    inputCars.split(',').forEach((carName) => {
      if (carName.length > 5) {
        throw new Error('[ERROR]');
      }
      inputCarsObject[carName] = '';
    });

    // 카운트 입력받기
    const gameCount = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');

    // 게임 실행 및 과정 출력
    Console.print('실행 결과');
    for (let i = 0; i < gameCount; i += 1) {
      for (const carName of Object.keys(inputCarsObject)) {
        const randomInt = Random.pickNumberInRange(0, 9);
        if (randomInt >= 4) {
          inputCarsObject[carName] += '-';
        }
        Console.print(`${carName} : ${inputCarsObject[carName]}`);
      }
    }

    // 게임 결과 출력
    const winnerPoint = Math.max(...Object.values(inputCarsObject).map((string) => string.length));
    Console.print(
      `최종 우승자 : ${Object.keys(inputCarsObject)
        .filter((carName) => inputCarsObject[carName].length === winnerPoint)
        .join(',')}`
    );
  }
}

export default App;
