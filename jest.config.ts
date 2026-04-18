export default {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/tests/functional/**/*.spec.ts'],
  verbose: true,
  reporters: [
    'default',
    ['jest-html-reporter', {
      pageTitle: 'Parabank API Tests',
      outputPath: 'reports/functional/index.html'
    }]
  ]
};