const ScreeningForMyself = require('../pages/ScreeningForMyself.js');
class ForMyselfHandler {
  constructor(page) {
    this.page = page;
    this.screening = new ScreeningForMyself(page);
  }

  async completeForMyselfFlow(data) {
    await this.screening.fillPersonalInfo(
      data.firstName,
      data.lastName,
      data.email
    );

    await this.screening.selectDOB(
      data.year,
      data.month,
      data.day
    );

    await this.screening.selectGender(data.gender);
    await this.screening.next();

    await this.screening.fillLocation(
      data.location,
      data.zip,
      data.address
    );

    await this.screening.healthAndInterest(
      data.disability,
      data.interest
    );
  }
}

module.exports = ForMyselfHandler;
