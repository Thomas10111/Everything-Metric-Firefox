// Settings for Mozilla's web-ext tool (npm run build, npm run sign).
// Only the files the extension needs at runtime go into the package.
export default {
    sourceDir: '.',
    artifactsDir: 'dist',
    ignoreFiles: [
        'benchmark',
        'index.html',
        'oracles',
        'package.json',
        'package-lock.json',
        'test.mjs',
        'test-known-bugs.mjs',
        'tsconfig.json',
        'types.d.ts',
        'web-ext-config.mjs',
        'README.md',
        'SIGNING.md',
    ],
    build: {
        overwriteDest: true,
    },
    sign: {
        channel: 'unlisted',
    },
};
