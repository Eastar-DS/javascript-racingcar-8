import { Random } from '@woowacourse/mission-utils';
import RacingGame from '../../src/models/RacingGame.js';

describe('RacingGame', () => {
  test('자동차 이름 배열로 Car 객체 배열 생성', () => {
    const racingGame = new RacingGame(['pobi', 'woni', 'jun']);
    const cars = racingGame.getCars();

    expect(cars).toHaveLength(3);
    expect(cars[0].getName()).toBe('pobi');
    expect(cars[1].getName()).toBe('woni');
    expect(cars[2].getName()).toBe('jun');
  });

  test('한 라운드 실행 시 모든 자동차에 대해 무작위 값 생성 및 이동', () => {
    const mockRandom = jest.spyOn(Random, 'pickNumberInRange');
    mockRandom.mockReturnValueOnce(4).mockReturnValueOnce(3);

    const racingGame = new RacingGame(['pobi', 'woni']);
    racingGame.playRound();

    const cars = racingGame.getCars();
    expect(cars[0].getPosition()).toBe(1);
    expect(cars[1].getPosition()).toBe(0);

    mockRandom.mockRestore();
  });

  test('가장 많이 전진한 자동차 1명 우승자로 판별', () => {
    const mockRandom = jest.spyOn(Random, 'pickNumberInRange');
    mockRandom
      .mockReturnValueOnce(4)
      .mockReturnValueOnce(4)
      .mockReturnValueOnce(3)
      .mockReturnValueOnce(5)
      .mockReturnValueOnce(3)
      .mockReturnValueOnce(3);

    const racingGame = new RacingGame(['pobi', 'woni', 'jun']);
    racingGame.playRound();
    racingGame.playRound();

    const winners = racingGame.getWinners();
    expect(winners).toHaveLength(1);
    expect(winners[0].getName()).toBe('pobi');
    expect(winners[0].getPosition()).toBe(2);

    mockRandom.mockRestore();
  });

  test('가장 많이 전진한 자동차가 여러 명일 경우 모두 우승자로 판별', () => {
    const mockRandom = jest.spyOn(Random, 'pickNumberInRange');
    mockRandom
      .mockReturnValueOnce(4)
      .mockReturnValueOnce(4)
      .mockReturnValueOnce(3)
      .mockReturnValueOnce(5)
      .mockReturnValueOnce(5)
      .mockReturnValueOnce(3);

    const racingGame = new RacingGame(['pobi', 'woni', 'jun']);
    racingGame.playRound();
    racingGame.playRound();

    const winners = racingGame.getWinners();
    expect(winners).toHaveLength(2);
    expect(winners[0].getName()).toBe('pobi');
    expect(winners[1].getName()).toBe('woni');
    expect(winners[0].getPosition()).toBe(2);
    expect(winners[1].getPosition()).toBe(2);

    mockRandom.mockRestore();
  });
});
