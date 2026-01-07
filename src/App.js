import RacingController from './controllers/RacingController.js';

class App {
  async run() {
    const racingController = new RacingController();
    await racingController.start();
  }
}

export default App;
