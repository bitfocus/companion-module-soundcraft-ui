# 4.2.0 (2026-12-15)

- chore: update module tools ([b7a73b6](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/b7a73b696ce9c0745d0ef9a4485120ec87b789a9))
- feat: add Ui24R matrix source level actions and feedback ([a5ea37c](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/a5ea37c09667c381e0f95dcaead1bb1d45c8679d))
- chore: update connection lib to 7.1.0 ([1a5943a](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/1a5943a37a9fa131d96749f4d59a1b35f1851f16))
- chore: add VU meter gauges to example pages ([0c2d75a](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/0c2d75ad6b5da0f90b81614999303fa84ad32b7e))
- feat: add fader level value feedbacks ([6ccec8b](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/6ccec8b98b8d5a5f6f2702b8201d7bf40c8393ff))

## Dependency updates

- chore(deps): bump minimatch from 10.1.1 to 10.2.5 ([078c36b](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/078c36b7c583a06b4fe61920c9c2a844c90a35b9))
- chore(deps): bump @humanfs/node from 0.16.6 to 0.16.8 ([e3db22e](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/e3db22e99110972d163a58a75ce836fece682117))
- chore(deps): bump colord from 2.9.3 to 2.10.0 (#154) ([f1bb13b](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f1bb13bef091147220effcdf9e1b7a56d35cc727))
- chore(deps): bump cross-spawn from 7.0.6 to 7.1.2 (#157) ([4d99b71](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/4d99b711a6ba9c1d02fa843d5109d28991ac949f))
- chore(deps): bump brace-expansion from 5.0.7 to 5.1.2 (#158) ([f23c7c1](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f23c7c133835882ab885e35be17e04af72ca59a1))

# 4.1.0 (2026-07-27)

This release adds two interesting features: VU values are available as value feedbacks that can be written to local variables. New actions and feedback allow processing raw commands and state for advanced usecases.

- feat: add version bumping to release script and rename to prepare-release ([415f69b](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/415f69bcbdcaa7366754d0acbcd5eae1abae4ea3))
- chore: update yarn config ([49c4fc5](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/49c4fc53fae05ad26e228b7d1fb65b8c17154942))
- chore: update connection lib to 7.0.1, refactor for changes ([70e9c7c](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/70e9c7cc4ab2d02ab61393a6c6e55351b892c769))
- refactor: allow arbitrary values in feedback store and add generic getState ([42c3d5b](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/42c3d5b2c6bd809065947724b64234f9c24b3936))
- feat: add actions and feedback to read/set raw values (SETD/SETS) ([ba5fb67](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/ba5fb6764f154ea2680c4af1eee04f52466b163a))
- feat: allow expressions for channel, bus, and FX numbers ([e53b5fa](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/e53b5fa3acda1dba0b8de274f5bd520e6276d427))
- feat: add VU meter value feedbacks ([155f3f2](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/155f3f234f68d643fa102edffd489a0a0ddb7063))
- chore: fix prettier formatting in config files ([461d6e4](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/461d6e40b76ab1d18fa96de548c68da8f7da284c))

## Dependency updates

- chore(deps): bump tar from 7.5.11 to 7.5.16 (#141) ([0f8a8b5](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/0f8a8b51b45254c3d41bb9b107368d4fdcc874a7))
- chore(deps): bump js-yaml from 4.1.1 to 4.2.0 ([834aa9d](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/834aa9d6004b399a1d140f91b81431641aad6827))
- chore(deps): bump brace-expansion from 1.1.11 to 1.1.16 (#144) ([e515c1a](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/e515c1a01781778457f92594e2558c85ade43c0b))
- chore(deps): bump js-yaml from 4.2.0 to 4.3.0 (#145) ([1c8682e](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/1c8682e98eebe3bedeb7d81a7062cc3b868c4cbb))
- chore(deps): bump tar from 7.5.16 to 7.5.20 (#146) ([fa36027](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/fa36027fd5f520311efa7fff48bb847c462a4984))
- chore(deps): update companion packages, eslint 10, soundcraft-ui-connection ([68daabd](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/68daabd14f2af5eb8a6581e8a1a2efb94f270190))

# 4.0.0 (2026-04-01)

This is a large update that migrates the module to the v2 Companion API (`@companion-module/base` v2). It is compatible with Companion >= 4.3.0. Along with the API migration, this release includes new features such as learn callbacks for actions and percent counterparts for all fader value actions. One of the greatest improvements is that expressions are now allowed in feedback and action options.

- feat: migrate to @companion-module/base v2 ([9063384](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/9063384135c56c3988dc551657916cf04b1586f7))
- refactor: remove state checkbox from boolean feedbacks ([3a22ed7](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/3a22ed7efc2dbf04b9e0f368a1c9d16c41aadc87))
- refactor: rework feedback store for targeted updates ([d8e17d5](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/d8e17d542386217c7d90e745229a6e18f464e664))
- chore: update example pages ([bee862f](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/bee862f0df4c9a304c57e53339d06246080b90ad))
- feat: add learn callbacks to actions ([f93e400](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f93e4009a62cc410e4146098bc93f89e9886b0cb))
- chore: update connection lib to 6.0.1 ([f84e6d1](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f84e6d176e0743a3699b7799017c37edd45f74ac))
- feat: add percent (%) counterparts for all fader value actions ([c6b702f](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/c6b702fa7d3191198e1b0bdcd7dfac08a4458420))
- feat: fetch tags and group dependency updates in changelog script ([fc9ebfc](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/fc9ebfcf49052d81a7713a4b04b3f7653335626e))

## Dependency updates

- chore(deps): bump picomatch from 2.3.1 to 2.3.2 (#136) ([fd90f9a](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/fd90f9a90f6a21cc8cc498a2a4685d7468ea90ba))

# 3.10.1 (2026-03-25)

- fix: move feedback subscribe logic into callback ([fb08ca0](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/fb08ca0052a53e94dedf042a3308a26089f31e0b))
- feat: add changelog generation script ([fc21202](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/fc212023413239dc1fec85dda807bc8340de5785))

## Dependency updates

- chore(deps): bump flatted from 3.3.1 to 3.4.2 (#134) ([bf8d583](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/bf8d583deb2acc2069d46c8caec8528e03d437d8))
- chore(deps): bump tar from 7.5.10 to 7.5.11 (#131) ([c0a0599](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/c0a0599693975fd130d9e2474f5e33b0b52e5fc6))
- chore(deps): bump tar from 7.5.9 to 7.5.10 (#130) ([f29148f](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f29148fefa767e5cdd7d5dcee86d3179cd0ba841))
- chore(deps): bump ajv from 6.12.6 to 6.14.0 ([a2bdfc9](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/a2bdfc96be893c2b75b33eb1bc20eb88b52b619b))
- chore(deps): bump tar from 7.5.7 to 7.5.9 ([10f89ed](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/10f89ed1ccc398dae81df3a095ba8cd893e11b71))
- chore(deps): bump soundcraft-ui-connection to v5.0.0 ([cdc8ad1](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/cdc8ad148a5a6dca266c603c185bb07c298c3359))

# 3.10.0 (2026-02-03)

- feat: add fader level percentage variables ([64eccbe](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/64eccbe2fca3a0eb0a57f237fdda800dd8cd7f55))
- fix: remove PAN rounding to 3 decimal places ([fd49364](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/fd493645f73f3cc482a91666bb0bdb206f8d568e))
- fix: correct PAN value conversion with 3 decimal places ([8c9b7f0](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/8c9b7f0626580abbf3c971fca7a2baece2d0514e))
- chore(deps): update @companion-module/tools to ^2.6.1 ([346d2db](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/346d2dbfadf3473757ea5109fd927ac88e88265e))
- chore: remove accidental manual issue templates marker ([2009e0e](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/2009e0ebc83abf2708f5a9c20798fd2d5c1a7a16))

# 3.9.0 (2026-01-08)

- feat: add support for variables ([12fa2cf](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/12fa2cf07cf5a4a55360aa6625f8525766fe20d2))
- feat: add support for presets ([0f54e97](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/0f54e97fdca12765afb84f5e6f172b2cce857ef5))
- refactor: rename `UiFeedbackState` to `UiFeedbackStore` ([4552bbd](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/4552bbd4accb82057413d3a81f026ab835b967d3))
- chore: update connection lib to 4.1.1 ([8bdf517](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/8bdf5178f1ac48c6e1ddd8f417f0a41affa404ba))
- chore: update dependencies ([f8d639b](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f8d639b6965498136420dbb6a7ffa3e536cd6c1e))
- chore: bump runtime to `node22` ([f93b63c](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f93b63cc57a0775a7235ae666bd8c0a71be848f5))
- docs: add note about PAN feature to HELP.md ([ca13911](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/ca13911766b874f540e50e28ca4dde0e46c5286e))
- chore: add manual issue templates marker ([2b39b93](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/2b39b939ad0016fe1c1928eb81fe8c1623ff4312))
- chore: add issue templates ([2b3c827](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/2b3c8278ff4accd065c15201768d846039e7ef19))

# 3.8.0 (2025-12-22)

- feat: implement PAN set/change for master and AUX channels ([08b1e2a](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/08b1e2a1a8003865d2e205ba636bcf20a9080ba3))

# 3.7.1 (2025-05-30)

- chore: add release dates to changelog ([944a6ec](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/944a6ecbae949290737ad4b955c061ed972da111))
- chore: update connection lib to 4.0.0 ([8768a4e](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/8768a4ef96684089ed45e506642015fe70e4c689))
- chore: update dependencies ([780653e](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/780653e8593d9df48c5cb89fcd44669991109103))
- chore: update yarn lockfile ([c2a172c](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/c2a172c7f62683a9fcce4ebfa8a1676b683a5860))

# 3.7.0 (2025-01-23)

- feat: add support for patching/routing on Ui24R ([b7a1ca3](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/b7a1ca39c3dca1d68aa4ffa9f0b014ccbc48b5a9))
- chore: update connection lib to 3.2.0 ([37ef8fc](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/37ef8fc3a1e4c4cbedfc4d2d41d38a7f9796bfbb))
- chore: add 'Companion Module Checks' workflow ([adaf6e1](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/adaf6e15c5e68936e4a049aed9b48b5ebd7a8c02))

# 3.6.0 (2024-10-25)

- feat: add support for setting FX params ([38e7ad7](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/38e7ad7315a2f6601bd3106ee5f52409426bdc42))
- feat: add support for FX BPM setting ([be3aa8a](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/be3aa8ac754d825aae1687d17455391a8ebb8641))
- feat: add support for saving cues ([9950317](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/9950317f6b6f8abd5a9a5719f73ed9873062105a))
- chore: update soundcraft-ui-connection to 2.7.0 ([0e5d4ca](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/0e5d4ca0673b1024bc39df3a3b4c046b78ef232b))
- chore: migrate ESLint config, update deps ([0c96d09](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/0c96d0991cdb36c42d3d8ba935c580502b3ee373))

# 3.5.1 (2024-09-15)

- chore: update yarn.lock for yarn 4.4.0 ([4e63d3a](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/4e63d3ac005cac3e88abb066dd0e8b9f42e9f4db))

# 3.5.0 (2024-09-14)

- feat: save/update snapshots ([3eb1650](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/3eb165029fa2d0c559caf4a10534713ae7d85fad))
- chore: update dependencies ([0ad8797](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/0ad8797273d8e2abd0fa6ea87d24a437d938c4b5))

# 3.4.1 (2024-07-31)

This patch release just updates the version numbers.

# 3.4.0 (2024-07-31)

- feat: add start/stop actions for DT and MTK recording ([2e7d5cd](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/2e7d5cd4869633bad92e39009a1675f67daaa711))
- feat: add actions and feedback for multi-track channel selection ([b3ba8b5](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/b3ba8b569dcf62e9cc20a1c09d1b6a37d8021f34))
- chore: update dependencies ([c5d400e](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/c5d400e49f1c71e289698cb7bdef60243f9f86b8))

# 3.3.0 (2024-05-03)

- chore: bump @companion-module/base to ~1.8.0 ([c0f298a](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/c0f298a1d4e3a73fc51d5b3df0ec8b61d5a59497))

# 3.2.0 (2024-02-22)

- feat: add action and feedback for MTK soundcheck state ([3236b79](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/3236b79fb00b47e6e85b9194d1c10198b854f917))
- chore: update connection library to 2.2.1 ([c753aa1](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/c753aa120ec3778a7e4bb6e645c2d842cc2bb013))
- chore: update example pages to v4 format ([0f9a8f8](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/0f9a8f836a12423c859d8e3c6157554014bf4355))

# 3.1.1 (2024-02-12)

- fix: do not wait for connect/disconnect promises ([d0f0e69](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/d0f0e6960927db00f1e17010448de788e1b53d61))
- chore: update deps, scripts and yarnv4 ([f0b7953](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f0b7953e1274a5fd0de33d5886e8d54a9a626abb))
- chore: update to ESM ([fddb372](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/fddb372f0810f6268457e989b7384d7be5a43127))

# 3.1.0 (2023-10-15)

- feat: add support for automix ([12a4319](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/12a43190dc29c78a97a6dca5c5b70e98eb8a78f3))
- chore: upgrade example configs to v3 ([a33b1f3](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/a33b1f301943fe32bd1481488ef6c6d88e7b836b))
- chore: update dependencies, module-base to 1.4.1 ([2acd1c3](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/2acd1c3103b9bb5261f283a6c81ebb1c619457d2))

# 3.0.0 (2023-02-09)

This release migrates the module to the new Module API of Companion v3.
It also contains a few new features:

- migrate to new Companion Module API v3
- update to TypeScript 4.9
- refactoring and improvement
- add support for output delay (set and change)
- add support for multitrack recording

# 2.0.6 (2022-11-22)

- fix: type error ([f5fc91b](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/f5fc91b81e8307e01bf2c59385ce0d5d03af1218))

# 2.0.5 (2022-11-22)

- bulk tidy package.json ([9ca37eb](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/9ca37eb873c537b55d1e5c6b81a43623394eacb3))

# 2.0.4 (2022-01-25)

- add actions and feedback for phantom power ([499d3be](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/499d3be64fa8eab13b31109ef5af463fd1e1eecd))
- change feedback descriptions ([b15bca4](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/b15bca441ebf0e5d05f6640fb02b2cccd069a600))

# 2.0.3 (2021-08-18)

- add support for loading shows, snapshots and cues
- migrate to new boolean feedbacks

# 2.0.2

- chore: convert upgrade scripts ([bca2a60](https://github.com/bitfocus/companion-module-soundcraft-ui/commit/bca2a60d64f59a8017f001584bfd9f188acaf4b1))

# 2.0.1 (2021-04-17)

- add support for headphone/solo level setting
- fix connection error bug due to wrong config timing

# 2.0.0 (2021-03-10)

This is a complete rework of this module. It now uses the generic connection library [soundcraft-ui-connection](https://www.npmjs.com/package/soundcraft-ui-connection) to communicate with the mixer.

- Migration to TypeScript
- Use connection library [soundcraft-ui-connection](https://www.npmjs.com/package/soundcraft-ui-connection)
- Add actions and feedback
- New features:
  - Fader level and transitions for all channels and master fader
  - Master channel mute and solo
  - AUX channel mute, post and postproc
  - FX channel mute and post
  - Master dim
  - Media player transport, load, play mode and shuffle
  - 2-track USB recorder
  - MUTE groups, ALL and FX
- Add migration script from 1.0.0

# 1.1.0

- add master dim action (ui24r only)
- add media player actions
- add mute/fade for AUX and FX bus
- minor refactoring

# 1.0.0

- initial setup
- mute channels
- set fader level
