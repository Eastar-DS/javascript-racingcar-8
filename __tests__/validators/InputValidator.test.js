import InputValidator from '../../src/validators/InputValidator.js';

describe('InputValidator', () => {
  describe('validateCarNames', () => {
    test('빈 문자열 입력 시 에러 발생', () => {
      expect(() => InputValidator.validateCarNames('')).toThrow('[ERROR]');
    });

    test('자동차 이름이 5자를 초과할 경우 에러 발생', () => {
      expect(() => InputValidator.validateCarNames('pobi,javaji')).toThrow('[ERROR]');
    });

    test('중복된 자동차 이름이 있을 경우 에러 발생', () => {
      expect(() => InputValidator.validateCarNames('pobi,pobi')).toThrow('[ERROR]');
    });

    test('올바른 자동차 이름 입력 시 에러 없음', () => {
      expect(() => InputValidator.validateCarNames('pobi,woni,jun')).not.toThrow();
    });

    test('5자 이름도 허용', () => {
      expect(() => InputValidator.validateCarNames('abcde,woni')).not.toThrow();
    });

    test('공백만 있는 이름은 에러 발생', () => {
      expect(() => InputValidator.validateCarNames('pobi, ,jun')).toThrow('[ERROR]');
    });
  });

  describe('validateRoundCount', () => {
    test('숫자가 아닌 경우 에러 발생', () => {
      expect(() => InputValidator.validateRoundCount('abc')).toThrow('[ERROR]');
    });

    test('0 이하인 경우 에러 발생', () => {
      expect(() => InputValidator.validateRoundCount('0')).toThrow('[ERROR]');
      expect(() => InputValidator.validateRoundCount('-1')).toThrow('[ERROR]');
    });

    test('양수인 경우 에러 없음', () => {
      expect(() => InputValidator.validateRoundCount('5')).not.toThrow();
      expect(() => InputValidator.validateRoundCount('1')).not.toThrow();
    });

    test('소수는 에러 발생', () => {
      expect(() => InputValidator.validateRoundCount('1.5')).toThrow('[ERROR]');
    });
  });
});
