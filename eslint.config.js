module.exports = [
    {
        ignores: ['dist/', 'coverage/'],
    },
    ...require('@iwharris/eslint-config'),
    {
        rules: {
            'no-unused-vars': 'off',
            'no-console': ['error', { allow: ['warn', 'error'] }],
            'no-fallthrough': 'warn',
            'no-unsafe-finally': 'warn',
            'no-useless-escape': 'warn',
            '@typescript-eslint/no-inferrable-types': 'warn',
            '@typescript-eslint/no-require-imports': 'off',
            '@typescript-eslint/no-unused-expressions': 'off',
            '@typescript-eslint/no-unused-vars': ['warn', { caughtErrors: 'none' }],
        },
    },
];
