function getTestData(name) {
  const testData = {
    E2EScenariosUsername: 'standard_user',
    E2EScenariosPassword: 'secret_sauce',
    E2EScenariosItemNameToAdd: 'Sauce Labs Bike Light',
    E2EScenariosFirstName: 'First',
    E2EScenariosLastName: 'Last',
    E2EScenariosPostalCode: '111222',
    DDLoginUsers: [
      { username: 'standard_user', password: 'secret_sauce', shouldPass: true },
      {
        username: 'locked_out_user',
        password: 'secret_sauce',
        shouldPass: false,
        errorMessage: 'Epic sadface: Sorry, this user has been locked out.',
      },
    ],
  };

  return testData[name];
}

module.exports = {
  getTestData,
};
