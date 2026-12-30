const { faker } = require('@faker-js/faker');

const oneWord=(name)=>name.split(/[-\s]/)[0];
const FakerUtils = {
  fullName: () => `${oneWord(faker.person.firstName())} ${oneWord(faker.person.lastName())}`.replace(/[^A-Za-z ]/g,''),

  // Timestamp keeps the email unique across runs
  email: () => `testuser${Date.now()}${faker.string.numeric(3)}@example.com`,

  // 10 digit Indian mobile number starting with 9
  mobile: () => `9${faker.string.numeric(9)}`,
};

module.exports = FakerUtils;
