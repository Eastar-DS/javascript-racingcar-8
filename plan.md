# 자동차 경주 게임 구현 계획

## 📋 프로젝트 개요

초간단 자동차 경주 게임을 MVC 패턴으로 구현합니다. 주어진 횟수 동안 n대의 자동차가 전진 또는 정지하며, 가장 많이 전진한 자동차가 우승합니다.

---

## 🏗️ 폴더 구조 (MVC 패턴 기반)

```
src/
├── models/                  # Model: 비즈니스 로직 및 데이터 처리
│   ├── Car.js              # 자동차 모델 (이름, 위치 관리)
│   └── RacingGame.js       # 경주 게임 로직 (자동차 목록, 라운드 실행, 우승자 판별)
├── views/                   # View: 입출력 담당
│   ├── InputView.js        # 사용자 입력
│   └── OutputView.js       # 결과 출력
├── controllers/             # Controller: Model과 View 연결
│   └── RacingController.js # 게임 흐름 제어
├── validators/              # Validator: 입력 검증
│   └── InputValidator.js   # 입력 유효성 검증
├── App.js                   # 애플리케이션 메인 컨트롤러
└── index.js                 # 메인 실행 파일

__tests__/
├── models/
│   ├── Car.test.js
│   └── RacingGame.test.js
├── validators/
│   └── InputValidator.test.js
└── ApplicationTest.js       # 통합 테스트
```

### MVC 역할 분담
- **Model**: 비즈니스 로직, 데이터 처리 (Car, RacingGame)
- **View**: 사용자 입력 받기, 결과 출력 (Console I/O)
- **Controller**: Model과 View를 조율하여 애플리케이션 흐름 제어
- **Validator**: 입력 검증 로직 분리

---

## ✅ 구현 기능 목록

### 1단계: 입력 검증 로직 구현 (InputValidator)
- [ ] 테스트: 자동차 이름이 빈 문자열일 경우 "[ERROR]"로 시작하는 Error 발생
- [ ] 테스트: 자동차 이름이 5자를 초과할 경우 Error 발생
  - 예: "pobi,javaji" → Error (javaji는 6자)
- [ ] 테스트: 중복된 자동차 이름이 있을 경우 Error 발생
  - 예: "pobi,pobi" → Error
- [ ] 테스트: 시도 횟수가 숫자가 아닌 경우 Error 발생
  - 예: "abc" → Error
- [ ] 테스트: 시도 횟수가 0 이하인 경우 Error 발생
  - 예: "0", "-1" → Error
- [ ] 구현: InputValidator 클래스 (validateCarNames, validateRoundCount)

---

### 2단계: 자동차 모델 구현 (Car)
- [ ] 테스트: 자동차 생성 시 이름과 위치(0) 초기화
- [ ] 테스트: 무작위 값이 4 이상일 때 전진 (position 증가)
- [ ] 테스트: 무작위 값이 3 이하일 때 정지 (position 유지)
- [ ] 구현: Car 클래스
  - constructor(name): 이름과 위치(0) 초기화
  - move(randomValue): randomValue >= 4이면 position 증가
  - getPosition(): 현재 위치 반환
  - getName(): 이름 반환

---

### 3단계: 경주 게임 로직 구현 (RacingGame)
- [ ] 테스트: 자동차 이름 배열로 Car 객체 배열 생성
- [ ] 테스트: 한 라운드 실행 시 모든 자동차에 대해 무작위 값 생성 및 이동
- [ ] 테스트: 가장 많이 전진한 자동차 1명 우승자로 판별
- [ ] 테스트: 가장 많이 전진한 자동차가 여러 명일 경우 모두 우승자로 판별
- [ ] 구현: RacingGame 클래스
  - constructor(carNames): Car 객체 배열 생성
  - playRound(): 각 자동차에 대해 Random.pickNumberInRange(0, 9) 호출 후 move
  - getCars(): 자동차 목록 반환
  - getWinners(): 최대 위치를 가진 자동차(들) 반환

---

### 4단계: 입력 뷰 구현 (InputView)
- [ ] 구현: InputView 클래스
  - static async readCarNames(): "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)" 출력 후 입력 받기
  - static async readRoundCount(): "시도할 횟수는 몇 회인가요?" 출력 후 입력 받기
  - MissionUtils.Console.readLineAsync 사용

---

### 5단계: 출력 뷰 구현 (OutputView)
- [ ] 테스트: 실행 결과 메시지 출력 ("실행 결과")
- [ ] 테스트: 자동차 위치 출력 형식 확인
  - 예: "pobi : ---" (position이 3일 때)
- [ ] 테스트: 우승자 출력 형식 확인
  - 단일 우승자: "최종 우승자 : pobi"
  - 복수 우승자: "최종 우승자 : pobi, jun"
- [ ] 구현: OutputView 클래스
  - static printResultMessage(): "실행 결과" 출력
  - static printRoundResult(cars): 각 자동차의 "이름 : ---" 형식 출력
  - static printWinners(winners): "최종 우승자 : 이름1, 이름2" 형식 출력
  - MissionUtils.Console.print 사용

---

### 6단계: 컨트롤러 구현 (RacingController)
- [ ] 구현: RacingController 클래스
  - async start(): 게임 시작
    1. InputView.readCarNames() - 자동차 이름 입력
    2. 쉼표로 분리하여 배열 생성
    3. InputValidator.validateCarNames() - 입력 검증
    4. InputView.readRoundCount() - 시도 횟수 입력
    5. InputValidator.validateRoundCount() - 입력 검증
    6. RacingGame 인스턴스 생성
    7. OutputView.printResultMessage() - "실행 결과" 출력
    8. 지정된 횟수만큼 반복
       - RacingGame.playRound()
       - OutputView.printRoundResult(cars)
    9. RacingGame.getWinners()로 우승자 판별
    10. OutputView.printWinners(winners)

---

### 7단계: 애플리케이션 진입점 구현 (App)
- [ ] 구현: App 클래스
  - async run(): RacingController 생성 및 start() 호출
  - Error 발생 시 throw하여 애플리케이션 종료

---

### 8단계: 통합 테스트
- [ ] 테스트: ApplicationTest.js의 기능 테스트 통과
  - 입력: ["pobi,woni", "1"]
  - 무작위 값: [4, 3] (MOVING_FORWARD, STOP)
  - 출력: "pobi : -", "woni : ", "최종 우승자 : pobi"
- [ ] 테스트: ApplicationTest.js의 예외 테스트 통과
  - 입력: ["pobi,javaji"]
  - "[ERROR]"로 시작하는 Error 발생

---

### 9단계: 리팩토링
- [ ] 구조적 개선: 중복 코드 제거
- [ ] 구조적 개선: 함수/메서드 분리 (단일 책임 원칙)
- [ ] 구조적 개선: 변수명/함수명 명확화
- [ ] 구조적 개선: 매직 넘버/문자열 상수화
  - MOVE_THRESHOLD: 4 (전진 조건)
  - MIN_RANDOM: 0, MAX_RANDOM: 9 (무작위 범위)
  - MAX_NAME_LENGTH: 5 (이름 최대 길이)
  - ERROR_PREFIX: "[ERROR]"

---

## 📝 클래스 상세 설계

### Model

#### **Car.js**
```javascript
class Car {
  #name;
  #position;

  constructor(name) {
    // 이름과 위치(0) 초기화
  }

  move(randomValue) {
    // randomValue >= 4이면 position 증가
  }

  getPosition() {
    // 현재 위치 반환
  }

  getName() {
    // 이름 반환
  }
}
```

#### **RacingGame.js**
```javascript
import { Random } from '@woowacourse/mission-utils';

class RacingGame {
  #cars;

  constructor(carNames) {
    // carNames 배열을 Car 객체 배열로 변환
  }

  playRound() {
    // 각 자동차에 대해 무작위 값 생성 후 move
    const randomValues = this.#cars.map(() => Random.pickNumberInRange(0, 9));
    this.#cars.forEach((car, index) => car.move(randomValues[index]));
  }

  getCars() {
    // 자동차 목록 반환
  }

  getWinners() {
    // 최대 위치를 가진 자동차(들) 반환
  }
}
```

### Validator

#### **InputValidator.js**
```javascript
class InputValidator {
  static validateCarNames(carNamesInput) {
    // 1. 빈 문자열 체크
    // 2. 각 이름이 5자 이하인지 확인
    // 3. 중복 이름 체크
    // 검증 실패 시 "[ERROR] ..." throw
  }

  static validateRoundCount(roundCountInput) {
    // 1. 숫자인지 확인
    // 2. 양수인지 확인
    // 검증 실패 시 "[ERROR] ..." throw
  }
}
```

### View

#### **InputView.js**
```javascript
import { Console } from '@woowacourse/mission-utils';

class InputView {
  static async readCarNames() {
    return await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
  }

  static async readRoundCount() {
    return await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
  }
}
```

#### **OutputView.js**
```javascript
import { Console } from '@woowacourse/mission-utils';

class OutputView {
  static printResultMessage() {
    Console.print('\n실행 결과');
  }

  static printRoundResult(cars) {
    // 각 자동차에 대해 "이름 : ---" 형식 출력
  }

  static printWinners(winners) {
    // "최종 우승자 : 이름1, 이름2" 형식 출력
  }
}
```

### Controller

#### **RacingController.js**
```javascript
class RacingController {
  async start() {
    // 1. 자동차 이름 입력 및 검증
    // 2. 시도 횟수 입력 및 검증
    // 3. RacingGame 생성
    // 4. 라운드 반복 실행 및 결과 출력
    // 5. 우승자 출력
  }
}
```

---

## 🔄 실행 흐름

```
1. App.run() 실행
   ↓
2. RacingController.start() 호출
   ↓
3. InputView.readCarNames()
   ↓
4. carNames 배열 생성 (쉼표로 분리)
   ↓
5. InputValidator.validateCarNames()
   ↓
6. InputView.readRoundCount()
   ↓
7. InputValidator.validateRoundCount()
   ↓
8. RacingGame 인스턴스 생성
   ↓
9. OutputView.printResultMessage()
   ↓
10. 라운드 반복 (roundCount만큼)
    ├─ RacingGame.playRound()
    │  └─ Random.pickNumberInRange(0, 9) 각 자동차마다 호출
    └─ OutputView.printRoundResult(cars)
    ↓
11. RacingGame.getWinners()
    ↓
12. OutputView.printWinners(winners)
```

---

## 🔍 커밋 전략

- 각 단계의 테스트 작성 후 커밋 (Red)
- 테스트 통과 후 커밋 (Green)
- 리팩토링 후 별도 커밋 (Refactor)
- 커밋 메시지는 기능 단위로 명확하게 작성

예시:
```
test: InputValidator 자동차 이름 검증 테스트 추가
feat: InputValidator 자동차 이름 검증 로직 구현
test: Car 이동 로직 테스트 추가
feat: Car 클래스 구현
refactor: 상수 분리 및 매직 넘버 제거
```

---

## ⚠️ 주의사항

1. **입력 검증**: 잘못된 입력 시 IllegalArgumentException 발생 후 종료
2. **Error 메시지**: 모든 예외는 "[ERROR]"로 시작
3. **자동차 이름**: 5자 이하, 쉼표로 구분, 중복 불가
4. **전진 조건**: Random.pickNumberInRange(0, 9) >= 4
5. **우승자**: 가장 많이 전진한 자동차(들), 복수 가능
6. **출력 형식**: "이름 : ---" (하이픈 개수 = position)

---

## 📤 출력 예시

```
경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)
pobi,woni,jun

시도할 횟수는 몇 회인가요?
5

실행 결과
pobi : -
woni :
jun : -

pobi : --
woni : -
jun : --

pobi : ---
woni : --
jun : ---

pobi : ----
woni : ---
jun : ----

pobi : -----
woni : ----
jun : -----

최종 우승자 : pobi, jun
```

---

## 🎯 완료 조건

- [ ] 모든 단위 테스트 통과
- [ ] ApplicationTest.js 통합 테스트 통과
- [ ] ESLint 오류 0개
- [ ] MVC 패턴 구조 준수
  - [ ] Model: 비즈니스 로직만 담당 (Car, RacingGame)
  - [ ] View: 입출력만 담당 (InputView, OutputView - 비즈니스 로직 없음)
  - [ ] Controller: Model과 View 조율만 담당 (RacingController)
  - [ ] Validator: 입력 검증만 담당 (InputValidator)
- [ ] 의미 있는 커밋 히스토리
