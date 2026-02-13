const { test } = require('@playwright/test');
const SignupflowHandler = require('../handlers/signupflow.handler');
const ForMyselfHandler = require('../handlers/forMyself.handler');

test('conditional screening flow', async ({ page }) => {

  const signup = new SignupflowHandler(page);

  // SAME AS: String url = signup.completeSignupFlowall(...)
  const url = await signup.completeSignupFlowall('9381335535');

  console.log('Returned URL:', url);

  // SAME CONDITION AS SELENIUM
  if (url.includes('/screening')) {
    console.log('New user – executing screening flow');

    const handler = new ForMyselfHandler(page);

    await handler.completeForMyselfFlow({
      firstName: 'sai',
      lastName: 'vineetha',
      email: 'vineetha@gmail.com',
      mobile: '9999999999',
      year: '1998',
      month: 'March',
      day: '11',
      gender: 'Male',
      location: 'hyderabad',
      zip: '543672',
      address: 'hitech',
      disability: 'yes',
      interest: 'heart'
    });
  } else {
    console.log('Existing user – screening not required');
  }
});
