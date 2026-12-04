
module.exports = {
    testEnvironment: 'jsdom',

    transform: {
        '^.+\\.[jt]sx?$': 'babel-jest'
    },

    setupFilesAfterEnv: ['<rootDir>/setupTests.js'],

    testMatch: ['**/?(*.)+(test).[tj]s?(x)'],

    collectCoverage: true,

    collectCoverageFrom: [
        'src/App.tsx'
    ],

    coverageDirectory: 'coverage',

    coverageProvider: 'babel'
};
