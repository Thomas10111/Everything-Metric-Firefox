# Signing this fork for permanent install

Release Firefox only keeps add-ons signed by Mozilla. This fork is signed as
an **unlisted** add-on: Mozilla signs it, but it is not published on
addons.mozilla.org. The fork has its own ID (`everything-metric@thomas10111`),
so it installs next to, not over, the original Everything Metric.

## One time setup

1. Sign in at https://addons.mozilla.org/developers/addon/api/key/ and
   generate credentials. You get a JWT issuer (the key) and a JWT secret.
2. Run `npm install` in this folder.

Keep the key and secret out of the repository. Set them only as environment
variables in the shell that runs the signing.

## Signing a new version

1. Raise `version` in `manifest.json` (Mozilla never signs the same version
   twice), for example 3.5.1 to 3.5.2.
2. In PowerShell:

   ```powershell
   $env:WEB_EXT_API_KEY = "user:12345:678"
   $env:WEB_EXT_API_SECRET = "your secret"
   npm run sign
   ```

   This runs the tests first, then uploads to Mozilla and waits for the
   signature. It usually takes a few minutes. The signed `.xpi` lands in
   `dist/`.
3. In Firefox open `about:addons`, click the gear icon, choose
   **Install Add-on From File…** and pick the signed `.xpi` from `dist/`.
   Installing a higher version of the same ID updates it in place.

## Other commands

- `npm test`: run the test suite
- `npm run lint`: check the extension with Mozilla's linter
- `npm run build`: build an unsigned package in `dist/` (for a temporary
  install through `about:debugging`)
