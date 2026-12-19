module.exports = {
    testEnvironment: 'node',
    testRegex: '/test/.*\\.(test|spec)?\\.(ts)$',
    moduleFileExtensions: ['ts', 'js'],
    transform: {
        // commander and its typings ship ES modules only, so compile them to CommonJS for Jest.
        '/node_modules/.+\\.js$': ['ts-jest', { tsconfig: { allowJs: true, module: 'commonjs' } }],
        '\\.[jt]sx?$': 'ts-jest',
    },
    transformIgnorePatterns: ['/node_modules/(?!(commander|@commander-js/extra-typings)/)'],
};
