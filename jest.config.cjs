module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': '<rootDir>/mocks/fileMock.js',
    '\\.(gif|ttf|eot|svg|png)$': '<rootDir>/mocks/fileMock.js',
  },
  // setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};
