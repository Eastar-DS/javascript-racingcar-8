```json
chore: Airbnb JavaScript Style Guide 기반 ESLint와 Prettier 설정 추가
```

````markdown
# ESLint & Prettier 설정 가이드 (Airbnb JavaScript Style Guide)

이 문서는 새로운 JavaScript 프로젝트에서 Airbnb JavaScript Style Guide를 완벽하게 적용하기 위한 단계별 설정 가이드입니다.

## 📋 목차

- [사전 요구사항](#사전-요구사항)
- [1단계: 패키지 설치](#1단계-패키지-설치)
- [2단계: ESLint 설정 파일 생성](#2단계-eslint-설정-파일-생성)
- [3단계: Prettier 설정 파일 생성](#3단계-prettier-설정-파일-생성)
- [4단계: Ignore 파일 생성](#4단계-ignore-파일-생성)
- [5단계: package.json 스크립트 추가](#5단계-packagejson-스크립트-추가)
- [6단계: VSCode 설정 (선택사항)](#6단계-vscode-설정-선택사항)
- [7단계: 기존 코드 포맷팅](#7단계-기존-코드-포맷팅)
- [문제 해결](#문제-해결)

---

## 사전 요구사항

- Node.js v22.19.0 이상
- npm 또는 yarn 패키지 매니저
- (선택) VSCode 에디터

### Node.js 버전 확인

```bash
node --version
```
````

만약 버전이 낮다면 nvm을 사용하여 업데이트:

```bash
nvm install 22.19.0
nvm use 22.19.0
```

````

```markdown
## 1단계: 패키지 설치

프로젝트 루트 디렉토리에서 다음 명령어를 실행합니다:

**설치되는 패키지:**
- `eslint`: JavaScript 린터
- `eslint-config-airbnb-base`: Airbnb JavaScript 스타일 가이드 규칙
- `eslint-config-prettier`: Prettier와 ESLint 충돌 방지
- `eslint-plugin-import`: import/export 구문 검사
- `eslint-plugin-prettier`: Prettier를 ESLint 규칙으로 실행
- `prettier`: 코드 포맷터
````

```bash
npm install --save-dev \
  eslint@^8.57.1 \
  eslint-config-airbnb-base@^15.0.0 \
  eslint-config-prettier@^10.1.8 \
  eslint-plugin-import@^2.32.0 \
  eslint-plugin-prettier@^5.5.4 \
  prettier@^3.7.4
```

```markdown
## 2단계: ESLint 설정 파일 생성

프로젝트 루트에 `.eslintrc.cjs` 파일을 생성하고 다음 내용을 **그대로** 복사합니다:

**중요 참고사항:**

### ES Modules vs CommonJS 프로젝트

`package.json`에 `"type": "module"`이 있는 **ES Modules 프로젝트**인 경우:

- 위 설정의 `js: 'always'` 사용 (`.js` 확장자 필수)

**CommonJS 프로젝트**인 경우:

- `js: 'never'`로 변경 (`.js` 확장자 생략)
```

```jsx
module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    jest: true,
  },
  extends: ['airbnb-base', 'plugin:prettier/recommended'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    // Types & References (1.x, 2.x)
    'prefer-const': 'error', // 2.1, 2.2: 재할당하지 않는 변수는 const 사용
    'no-const-assign': 'error', // 2.3: const 재할당 금지
    'no-var': 'error', // 2.4: var 사용 금지

    // Objects (3.x)
    'no-new-object': 'error', // 3.1: Object 생성자 사용 금지
    'object-shorthand': ['error', 'always'], // 3.3, 3.4: 객체 메서드/프로퍼티 단축 구문
    'quote-props': ['error', 'as-needed'], // 3.6: 필요한 경우만 프로퍼티 따옴표
    'no-prototype-builtins': 'error', // 3.7: Object.prototype 메서드 직접 호출 금지
    'prefer-object-spread': 'error', // 3.8: Object.assign 대신 객체 스프레드

    // Arrays (4.x)
    'no-array-constructor': 'error', // 4.1: Array 생성자 사용 금지
    'array-callback-return': 'error', // 4.5: 배열 메서드 콜백에서 반환값 필요

    // Destructuring (5.x)
    'prefer-destructuring': [
      'error',
      {
        VariableDeclarator: {
          array: false,
          object: true,
        },
        AssignmentExpression: {
          array: true,
          object: false,
        },
      },
    ], // 5.1, 5.2: 구조분해 할당 사용

    // Strings (6.x)
    quotes: ['error', 'single', { avoidEscape: true }], // 6.1: 작은따옴표 사용
    'prefer-template': 'error', // 6.3: 문자열 연결 시 템플릿 리터럴 사용
    'template-curly-spacing': ['error', 'never'], // 6.4: 템플릿 문자열 중괄호 공백 제거
    'no-eval': 'error', // 6.5: eval() 사용 금지
    'no-useless-escape': 'error', // 6.6: 불필요한 이스케이프 금지

    // Functions (7.x)
    'func-style': ['error', 'declaration', { allowArrowFunctions: true }], // 7.1: 함수 선언문 사용
    'wrap-iife': ['error', 'inside'], // 7.2: IIFE는 괄호로 감싸기
    'no-loop-func': 'error', // 7.3: 반복문 내 함수 선언 금지
    'prefer-rest-params': 'error', // 7.5: arguments 대신 나머지 매개변수
    'default-param-last': 'error', // 7.6: 기본 매개변수를 마지막에 배치
    'no-new-func': 'error', // 7.9: Function 생성자 금지
    'space-before-function-paren': [
      'error',
      {
        anonymous: 'always',
        named: 'never',
        asyncArrow: 'always',
      },
    ], // 7.10: 함수 괄호 앞 공백
    'space-before-blocks': 'error', // 7.11: 블록 앞 공백
    'no-param-reassign': ['error', { props: false }], // 7.12: 매개변수 재할당 금지
    'prefer-spread': 'error', // 7.13: apply 대신 스프레드 사용
    'prefer-arrow-callback': 'error', // 7.14: 콜백 함수는 화살표 함수
    'arrow-spacing': ['error', { before: true, after: true }], // 7.15: 화살표 함수 공백
    'arrow-parens': ['error', 'always'], // 7.16: 화살표 함수 매개변수 괄호
    'arrow-body-style': ['error', 'as-needed'], // 7.17: 화살표 함수 본문 중괄호
    'no-confusing-arrow': ['error', { allowParens: true }], // 7.18: 혼란스러운 화살표 함수 금지
    'implicit-arrow-linebreak': ['error', 'beside'], // 7.19: 화살표 함수 줄바꿈

    // Classes & Constructors (9.x)
    'no-useless-constructor': 'error', // 9.4: 불필요한 생성자 금지
    'no-dupe-class-members': 'error', // 9.5: 중복 클래스 멤버 금지
    'class-methods-use-this': 'error', // 9.6: this를 사용하지 않는 클래스 메서드 금지

    // Modules (10.x)
    'no-duplicate-imports': 'error', // 10.4: 중복 import 금지
    'import/no-mutable-exports': 'error', // 10.5: 변경 가능한 바인딩 export 금지
    'import/prefer-default-export': 'error', // 10.6: 단일 export인 경우 default export 선호
    'import/first': 'error', // 10.7: import를 최상단에 배치
    'import/no-webpack-loader-syntax': 'error', // 10.9: Webpack loader 구문 금지
    'import/extensions': [
      'error',
      'ignorePackages',
      {
        js: 'always', // ES Modules에서는 .js 확장자 필요
        jsx: 'never',
      },
    ], // 10.10: JavaScript 파일 확장자 (ES Modules 프로젝트는 always 필요)

    // Iterators and Generators (11.x)
    'no-iterator': 'error', // 11.1: 이터레이터 대신 고차 함수 사용
    'no-restricted-syntax': [
      'error',
      {
        selector: 'ForInStatement',
        message:
          'for..in loops iterate over the entire prototype chain, which is virtually never what you want. Use Object.{keys,values,entries}, and iterate over the resulting array.',
      },
      {
        selector: 'LabeledStatement',
        message:
          'Labels are a form of GOTO; using them makes code confusing and hard to maintain and understand.',
      },
      {
        selector: 'WithStatement',
        message:
          '`with` is disallowed in strict mode because it makes code impossible to predict and optimize.',
      },
    ], // 11.1: for-in, label, with 문 금지
    'generator-star-spacing': ['error', { before: false, after: true }], // 11.3: Generator 함수 * 공백

    // Properties (12.x)
    'dot-notation': ['error', { allowKeywords: true }], // 12.1: 점 표기법 사용
    'no-restricted-properties': [
      'error',
      {
        object: 'Math',
        property: 'pow',
        message: 'Use the exponentiation operator (**) instead.',
      },
    ], // 12.3: Math.pow 대신 ** 연산자

    // Variables (13.x)
    'no-undef': 'error', // 13.1: 선언되지 않은 변수 사용 금지
    'one-var': ['error', 'never'], // 13.2: 변수마다 const/let 사용
    'no-multi-assign': 'error', // 13.4: 연쇄 할당 금지
    'no-plusplus': ['error', { allowForLoopAfterthoughts: true }], // 13.5: ++ -- 연산자 금지
    'operator-linebreak': ['error', 'before'], // 13.6: 연산자 줄바꿈은 앞에
    'no-unused-vars': ['error', { vars: 'all', args: 'after-used', ignoreRestSiblings: true }], // 13.7: 사용하지 않는 변수 금지
    eqeqeq: ['error', 'always'], // 15.1: === !== 사용

    // Comparison Operators & Equality (15.x)
    'no-nested-ternary': 'error', // 15.6: 중첩된 삼항 연산자 금지
    'no-unneeded-ternary': 'error', // 15.7: 불필요한 삼항 연산자 금지
    'no-mixed-operators': 'error', // 15.8: 혼합 연산자는 괄호로 감싸기

    // Blocks (16.x)
    'brace-style': ['error', '1tbs', { allowSingleLine: true }], // 16.1: 중괄호 스타일
    'nonblock-statement-body-position': ['error', 'beside'], // 16.2: else 위치
    'no-else-return': 'error', // 16.3: else return 금지

    // Control Statements (17.x)
    'spaced-comment': ['error', 'always'], // 18.3: 주석 공백

    // Whitespace (19.x)
    indent: ['error', 2, { SwitchCase: 1 }], // 19.1: 2칸 들여쓰기
    'keyword-spacing': ['error', { before: true, after: true }], // 19.2: 키워드 공백
    'space-infix-ops': 'error', // 19.3: 중위 연산자 공백
    'eol-last': ['error', 'always'], // 19.5: 파일 끝 개행
    'newline-per-chained-call': ['error', { ignoreChainWithDepth: 4 }], // 19.6: 체이닝 줄바꿈
    'no-whitespace-before-property': 'error', // 19.7: 프로퍼티 앞 공백 금지
    'padded-blocks': ['error', 'never'], // 19.8: 블록 패딩 금지
    'space-in-parens': ['error', 'never'], // 19.9: 괄호 안 공백 금지
    'array-bracket-spacing': ['error', 'never'], // 19.10: 배열 괄호 공백 금지
    'object-curly-spacing': ['error', 'always'], // 19.11: 객체 중괄호 공백
    'max-len': [
      'error',
      {
        code: 100,
        tabWidth: 2,
        ignoreUrls: true,
        ignoreComments: false,
        ignoreRegExpLiterals: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
      },
    ], // 19.12: 최대 줄 길이 100
    'comma-spacing': ['error', { before: false, after: true }], // 19.13: 쉼표 공백
    'computed-property-spacing': ['error', 'never'], // 19.14: 계산된 프로퍼티 공백 금지
    'func-call-spacing': ['error', 'never'], // 19.15: 함수 호출 공백 금지
    'key-spacing': ['error', { beforeColon: false, afterColon: true }], // 19.16: 객체 키 공백
    'no-trailing-spaces': 'error', // 19.17: 후행 공백 금지
    'no-multiple-empty-lines': ['error', { max: 1, maxBOF: 0, maxEOF: 0 }], // 19.18: 여러 빈 줄 금지

    // Commas (20.x)
    'comma-style': ['error', 'last'], // 20.1: 쉼표를 끝에
    'comma-dangle': [
      'error',
      {
        arrays: 'always-multiline',
        objects: 'always-multiline',
        imports: 'always-multiline',
        exports: 'always-multiline',
        functions: 'always-multiline',
      },
    ], // 20.2: 후행 쉼표 사용

    // Semicolons (21.x)
    semi: ['error', 'always'], // 21.1: 세미콜론 사용
    'no-extra-semi': 'error', // 불필요한 세미콜론 금지

    // Type Casting & Coercion (22.x)
    'no-new-wrappers': 'error', // 22.2: wrapper 객체 생성자 금지
    radix: 'error', // 22.3: parseInt에 radix 명시

    // Naming Conventions (23.x)
    camelcase: ['error', { properties: 'never', ignoreDestructuring: false }], // 23.1: camelCase 사용
    'new-cap': ['error', { newIsCap: true, capIsNew: false }], // 23.3: 생성자는 PascalCase
    'no-underscore-dangle': [
      'error',
      {
        allow: [],
        allowAfterThis: false,
        allowAfterSuper: false,
        enforceInMethodNames: true,
      },
    ], // 23.4: 언더스코어 금지

    // Accessors (24.x)
    'accessor-pairs': 'error', // 24.3: getter/setter 쌍으로 정의

    // Events (25.x)
    // 커스텀 이벤트는 프로젝트별로 규칙 추가

    // Standard Library (29.x)
    'no-restricted-globals': [
      'error',
      {
        name: 'isNaN',
        message: 'Use Number.isNaN instead.',
      },
      {
        name: 'isFinite',
        message: 'Use Number.isFinite instead.',
      },
    ], // 29.1, 29.2: Number.isNaN, Number.isFinite 사용

    // Testing (30.x)
    'no-empty-function': 'error', // 빈 함수 금지 (테스트 제외)
  },
};
```

```markdown
## 3단계: Prettier 설정 파일 생성

프로젝트 루트에 `.prettierrc.cjs` 파일을 생성하고 다음 내용을 복사합니다:
```

```jsx
module.exports = {
  // 6.1: 작은따옴표 사용
  singleQuote: true,

  // 21.1: 세미콜론 사용
  semi: true,

  // 19.1: 2칸 들여쓰기
  tabWidth: 2,
  useTabs: false,

  // 19.12: 최대 줄 길이 100
  printWidth: 100,

  // 20.2: 후행 쉼표 사용
  trailingComma: 'all',

  // 19.11: 객체 중괄호 공백
  bracketSpacing: true,

  // 8.4: 화살표 함수 매개변수 괄호
  arrowParens: 'always',

  // 19.5: 파일 끝 개행 (LF)
  endOfLine: 'lf',

  // 3.6: 필요한 경우만 프로퍼티 따옴표
  quoteProps: 'as-needed',
};
```

```markdown
## 4단계: Ignore 파일 생성

### 4-1. `.eslintignore` 파일 생성

프로젝트 루트에 `.eslintignore` 파일을 생성하고 다음 내용을 복사합니다:

### 4-2. `.prettierignore` 파일 생성

프로젝트 루트에 `.prettierignore` 파일을 생성하고 다음 내용을 복사합니다:
```

```jsx
# Dependencies
node_modules/

# Build outputs
dist/
build/
*.min.js

# Test coverage
coverage/

# Logs
*.log
npm-debug.log*

# Environment files
.env
.env.*

# IDE
.vscode/
.idea/

# OS files
.DS_Store
Thumbs.db
```

```jsx
# Dependencies
node_modules/

# Build outputs
dist/
build/
*.min.js

# Test coverage
coverage/

# Logs
*.log
npm-debug.log*

# Environment files
.env
.env.*

# IDE
.vscode/
.idea/

# OS files
.DS_Store
Thumbs.db

# Lock files
package-lock.json
yarn.lock
pnpm-lock.yaml
```

```markdown
## 5단계: package.json 스크립트 추가

`package.json` 파일의 `"scripts"` 섹션에 다음 스크립트를 추가합니다:

**스크립트 설명:**

- `npm run lint`: 모든 파일의 lint 오류 확인
- `npm run lint:fix`: 자동 수정 가능한 lint 오류 수정
- `npm run format`: 모든 파일 포맷팅
- `npm run format:check`: 포맷팅이 필요한 파일 확인 (CI/CD용)
```

```jsx
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check ."
  }
}
```

```markdown
## 6단계: VSCode 설정 (선택사항)

VSCode를 사용하는 경우, 자동 포맷팅 및 lint 수정을 위해 다음 설정을 추가합니다.

### 6-1. VSCode 확장 프로그램 설치

다음 확장 프로그램을 설치합니다:

1. **ESLint** (dbaeumer.vscode-eslint)
2. **Prettier - Code formatter** (esbenp.prettier-vscode)
```

````markdown
### 6-2. `.vscode/settings.json` 파일 생성

프로젝트 루트에 `.vscode` 폴더를 생성하고, 그 안에 `settings.json` 파일을 생성합니다:

```bash
mkdir -p .vscode
```
````

`.vscode/settings.json` 파일에 다음 내용을 복사합니다:

````

```json
{
  "eslint.enable": true,
  "eslint.validate": [
    "javascript",
    "javascriptreact"
  ],
  "eslint.options": {
    "overrideConfigFile": ".eslintrc.cjs"
  },
  "eslint.workingDirectories": [
    {
      "mode": "auto"
    }
  ],
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "prettier.requireConfig": true,
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.formatOnSave": true,
    "editor.codeActionsOnSave": {
      "source.fixAll.eslint": "explicit"
    }
  },
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "files.insertFinalNewline": true,
  "files.trimFinalNewlines": true,
  "files.trimTrailingWhitespace": true,
  "editor.tabSize": 2,
  "editor.insertSpaces": true,
  "editor.detectIndentation": false
}

````

```markdown
### 6-3. `.vscode/extensions.json` 파일 생성

`.vscode/extensions.json` 파일에 다음 내용을 복사합니다:
```

```json
{
  "recommendations": ["dbaeumer.vscode-eslint", "esbenp.prettier-vscode"]
}
```

```markdown
### 6-4. VSCode ESLint 서버 재시작

설정 완료 후 반드시 ESLint 서버를 재시작해야 합니다:

1. VSCode 명령 팔레트 열기: `Cmd + Shift + P` (Mac) 또는 `Ctrl + Shift + P` (Windows/Linux)
2. **"ESLint: Restart ESLint Server"** 입력 후 실행
3. **"Developer: Reload Window"** 입력 후 실행
```

````markdown
## 7단계: 기존 코드 포맷팅

모든 설정이 완료되면 기존 코드를 포맷팅합니다.

### 7-1. 자동 포맷팅 실행

```bash
npm run format
```
````

### 7-2. 자동 수정 가능한 lint 오류 수정

```bash
npm run lint:fix
```

### 7-3. 남은 lint 오류 확인

```bash
npm run lint
```

남은 오류는 수동으로 수정해야 합니다. 각 오류 메시지를 읽고 코드를 수정하세요.

````

```markdown
## 문제 해결

### 1. VSCode에서 lint 오류가 사라지지 않는 경우

**해결 방법:**
1. VSCode 명령 팔레트 열기: `Cmd + Shift + P` (Mac) / `Ctrl + Shift + P` (Windows/Linux)
2. **"ESLint: Restart ESLint Server"** 실행
3. **"Developer: Reload Window"** 실행

### 2. `npm: command not found` 오류

**해결 방법:**
```bash
# nvm 환경 로드
source ~/.nvm/nvm.sh

# Node.js 버전 확인 및 설치
nvm install 22.19.0
nvm use 22.19.0
````

### 3. 설정 파일 자체에 lint 오류가 표시되는 경우

**원인:** `.eslintrc.cjs`와 `.prettierrc.cjs` 파일 자체가 검사 대상에 포함됨

**해결 방법:**

```bash
# 설정 파일 포맷팅
npx prettier --write .eslintrc.cjs .prettierrc.cjs

# ESLint 서버 재시작 (VSCode)
```

### 4. `import/extensions` 오류가 발생하는 경우

**ES Modules 프로젝트** (`package.json`에 `"type": "module"` 있음):

- `.eslintrc.cjs`에서 `js: 'always'` 사용 (`.js` 확장자 필수)

**CommonJS 프로젝트**:

- `.eslintrc.cjs`에서 `js: 'never'` 사용 (`.js` 확장자 생략)

### 5. Prettier와 ESLint 규칙이 충돌하는 경우

**확인 사항:**

1. `eslint-config-prettier`가 설치되어 있는지 확인
2. `.eslintrc.cjs`의 `extends` 배열에 `'plugin:prettier/recommended'`가 **마지막에** 있는지 확인

---

## 참고 자료

- [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript)
- [ESLint 공식 문서](https://eslint.org/)
- [Prettier 공식 문서](https://prettier.io/)
- [eslint-config-airbnb-base](https://www.npmjs.com/package/eslint-config-airbnb-base)

---

## 설정 완료 체크리스트

설정이 모두 완료되었는지 확인하세요:

- [ ] Node.js v22.19.0 이상 설치됨
- [ ] 6개의 npm 패키지가 devDependencies에 설치됨
- [ ] `.eslintrc.cjs` 파일 생성됨
- [ ] `.prettierrc.cjs` 파일 생성됨
- [ ] `.eslintignore` 파일 생성됨
- [ ] `.prettierignore` 파일 생성됨
- [ ] `package.json`에 4개의 스크립트 추가됨
- [ ] (VSCode 사용 시) `.vscode/settings.json` 파일 생성됨
- [ ] (VSCode 사용 시) `.vscode/extensions.json` 파일 생성됨
- [ ] (VSCode 사용 시) ESLint, Prettier 확장 프로그램 설치됨
- [ ] (VSCode 사용 시) ESLint 서버 재시작됨
- [ ] `npm run format` 실행됨
- [ ] `npm run lint:fix` 실행됨
- [ ] `npm run lint`로 남은 오류 확인됨

모든 항목이 체크되었다면 설정이 완료되었습니다! 🎉

```

```
