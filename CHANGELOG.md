# Changelog

## Unreleased

- G210: `make check-environment` runs on a Windows without a POSIX shell: its index check is the node script `scripts/check-environment.mjs`, and every recipe of the Makefile runs node, pnpm, git or sok without shell syntax (`scripts/make-steps.mjs`).
- G209: The registry lists soksak-plugin-agents-clubhouse 0.0.36.
- G208: The tests and the checks of the registry pass on Windows: the validation reads changed paths with `/`, tar takes release files by relative name, and every checkout holds LF line ends.
- G207: The registry lists the sidecar vt-alacritty 0.0.57 with its `windows-x64` release.
- G206: The registry lists the sidecar alacritty 0.0.14 with its `windows-x64` release.
- G205: The registry lists terminal 0.0.68.
- G204: The registry lists the sidecars vt-alacritty 0.0.56 and files 0.0.17 with their `windows-x64` releases.
- G203: The registry lists agent-gui 0.0.8.
- G202: The registry lists agents 0.0.22.
- G201: The registry lists terminal 0.0.67.
- G200: The registry lists the sidecars vt-alacritty 0.0.55 and files 0.0.16.
- G199: The registry lists core 0.0.76, and the workflows use core v0.0.76.
- G196: The registry lists the sidecar vt-alacritty 0.0.54.
- G195: The registry lists agent-gui 0.0.7.
- G194: The registry lists core 0.0.75, and the workflows use core v0.0.75.
- G193: The registry lists agents 0.0.21.
- G192: The registry lists agents 0.0.20.
- G191: The registry lists core 0.0.73, and the workflows use core v0.0.73.
- G190: The registry lists agents 0.0.19.
- G189: The registry lists the sidecar vt-alacritty 0.0.53 and terminal 0.0.66.
- G188: The registry lists agent-gui 0.0.6.
- G187: The registry lists agent-gui 0.0.5.
- G186: The registry lists agents 0.0.18.
- G185: The registry lists core 0.0.72, and the workflows use core v0.0.72.
- G184: The registry lists terminal 0.0.65.
- G183: The registry lists agent-gui 0.0.4.
- G182: The registry lists core 0.0.71, and the workflows use core v0.0.71.
- G181: The registry lists the sidecars files 0.0.15 and vt-alacritty 0.0.52 with their `darwin-arm64` and `linux-x64` releases, so the starter pack installs on Linux x64.
- G180: The registry lists agents 0.0.17.
- G178: The registry lists agents 0.0.16.
- G179: The registry lists agent-gui 0.0.3.
- G175: The registry lists agents 0.0.15.
- G174: The registry lists core 0.0.69, and the workflows use core v0.0.69.
- G173: The registry lists agents 0.0.14.
- G172: The registry lists terminal 0.0.64 and clubhouse 0.0.35.
- G171: The registry lists core 0.0.67, and the workflows use core v0.0.67.
- G170: The registry lists core 0.0.66, and the workflows use core v0.0.66.
- G169: The registry lists core 0.0.65, and the workflows use core v0.0.65.
- G168: The workflows run no install check; the check of G167 contradicted the registry contract of core.
- G167: Publish and the pull request check install each offered plugin with the sok of the core release.
- G166: The registry lists core 0.0.64, terminal 0.0.62 and clubhouse 0.0.34, withdraws terminal 0.0.61 and clubhouse 0.0.33, and the workflows use core v0.0.64.
- G164: The registry lists core 0.0.63, and the workflows use core v0.0.63.
- G163: The registry lists harness 0.0.5 and withdraws harness 0.0.4, whose range is open.
- G162: The build steps of the workflows pass `GITHUB_TOKEN`, which sok reads for the download counts of the releases.
- G161: The registry lists core 0.0.61 and 0.0.62, the sidecar files 0.0.14 and the releases with `maker` of the 13 listed plugins, and the workflows use core v0.0.62.
- G131: Publish and the pull request check pass the published index as `--previous`, so a release that the index lists is carried and not downloaded again; `make build PREVIOUS=` runs a first build.
- G159: The registry lists core 0.0.60 and clubhouse 0.0.32.
- G158: The registry lists core 0.0.58 and 0.0.59, agents 0.0.10 and 0.0.11, and clubhouse 0.0.29 to 0.0.31.
- G157: The registry lists core 0.0.57.
- G156: The registry lists core 0.0.56.
- G155: The registry lists the VT sidecar 0.0.50 and 0.0.51 and terminal 0.0.59.
- G154: The registry lists terminal 0.0.58 and term 0.0.19.
- G153: The publication deploys the uploaded artifact by its id, so a deployment no longer fails when the artifact list of the run is not yet updated or holds two artifacts after a re-run.
- G152: The registry lists core 0.0.55, agents 0.0.7 to 0.0.9, agents-clubhouse 0.0.27 and 0.0.28, git 0.0.2, the VT sidecar 0.0.49 and the alacritty sidecar 0.0.13.
- G151: The registry lists core 0.0.54, agents 0.0.6 and agents-clubhouse 0.0.26.
- G150: The registry lists core 0.0.52 and 0.0.53, agents 0.0.5, moai 0.0.6 and git 0.0.1.
- G149: The registry lists core 0.0.51 and the plugin and sidecar releases that require it.
- G148: The registry lists terminal 0.0.56.
- G147: The registry lists agents-clubhouse 0.0.23.
- G146: The registry lists agents-clubhouse 0.0.21 and 0.0.22.
- G145: The registry lists agents-clubhouse 0.0.20.
- G144: The registry lists agents-clubhouse 0.0.18 and 0.0.19.
- G143: The registry lists core 0.0.50 with the release of each host, the mygo host included (G101).
- G142: The registry lists agents-clubhouse 0.0.17.
- G141: The registry lists terminal 0.0.54, which watches `core.tab.role` on the surface of its tab.
- G140: The registry lists agents-clubhouse 0.0.16.
- G139: The registry lists vt-alacritty 0.0.45.
- G138: The registry lists vt-alacritty 0.0.44.
- G137: The registry lists vt-alacritty 0.0.43.
- G136: The registry lists terminal 0.0.53, agents-clubhouse 0.0.13 and 0.0.14, and vt-alacritty 0.0.42.
- G135: The registry lists agents 0.0.2 and 0.0.3, moai 0.0.3, 0.0.4 and 0.0.5, and harness 0.0.2 and 0.0.3.
- G134: The registry lists agents-clubhouse 0.0.12, superpowers 0.0.2, terminal 0.0.52 and vt-alacritty 0.0.41.
- G133: The registry lists agents 0.0.1, moai 0.0.2, harness 0.0.1, vt-alacritty 0.0.33 and 0.0.34, and files 0.0.12 and 0.0.13.
- G132: The index is built in `format` 2 with the `sok` of core 0.0.47, and `add-version.mjs` records only sidecar dependencies in `sidecars`.
- G130: The registry lists editor 0.0.30.
- G129: The registry lists core 0.0.46, vt-alacritty 0.0.32, alacritty 0.0.10, term 0.0.18 and terminal 0.0.51.
- G128: The registry lists vt-alacritty 0.0.31 and alacritty 0.0.9 for darwin-arm64.
- G127: The registry lists terminal 0.0.49.
- G126: The registry revokes terminal 0.0.48, whose `plugin.json` core refuses at install.
- G125: The registry lists terminal 0.0.48.
- G124: The registry lists vt-alacritty 0.0.29.
- G121: The registry lists terminal 0.0.47.
- G123: The registry lists core 0.0.43.
- G122: The registry lists vt-alacritty 0.0.28.
- G120: The registry lists vt-alacritty 0.0.27.
- G119: The registry lists core 0.0.42, and its workflows validate against v0.0.42.
- G118: The registry lists terminal 0.0.46.
- G117: The registry lists browser 0.0.29, editor 0.0.29, files 0.0.29, hwp 0.0.26 and term 0.0.16.
- G116: The registry lists terminal 0.0.45.
- G115: The registry lists browser 0.0.28, editor 0.0.28, files 0.0.28, hwp 0.0.25 and term 0.0.15.
- G114: The registry lists term 0.0.14.
- G113: The registry lists core 0.0.41, browser 0.0.27, editor 0.0.27, files 0.0.27 and hwp 0.0.24.
- G112: The listed core check no longer reads the plugin releases that a listed core installs; it checks only that no unrevoked plugin range contains a core newer than the newest listed core.
- G111: Core 0.0.40 is listed, and the workflows check against v0.0.40.
- G110: The plugin releases for core 0.0.40 are listed: browser 0.0.26, editor 0.0.26, files 0.0.26, hwp 0.0.23, term 0.0.13 and terminal 0.0.44.
- G109: `make test` runs `node --test` with the runner limit `--test-timeout=120000`, so the runner fails a test that does not end with its name, and no test sets a time limit of its own; a test requires both.
- G107: The listed core check admits the later 0.0 cores that a caret range of a 0.0 version, or such a part of a union range, contains, because a patch release of core is a compatible release.
- G106: The push check and CI run the commit message check and the checklist history check `sok-check docs --range` of kit 0.0.14 on the pushed range.
- G105: The changelog records the retirement of G10, which left the checklist without a record.
- Retired checklist entry `G10`: a checklist entry holds project work, and this entry held the application of a record rule.
- G104: A test pins that the listed core check passes the declared contract copies of a plugin release to `checkPluginRepository` of each listed core and reports a differing copy with that core.
- G102: The released manifest check is removed with its core 0.0.20 fixture, because no listed plugin version has a range that contains 0.0.20 and the listed core check checks each listed core with its own plugin API.
- G103: The candidate manifest check is removed: the target `candidate-manifest-check`, its script, its test, its fixture and its section of `CONTRIBUTING.md`, because no workflow or other target calls it.
- F497-registry: Core 0.0.39 and its plugin releases are listed.
- F494-registry: Core 0.0.38 and its plugin releases are listed.
- F479-registry: Core 0.0.37 and its plugin releases are listed.
- F474-registry: Core 0.0.36, its plugin releases and the sidecar releases with the current executable names are listed.
- F460-registry: `.gitignore` names the local output folder `/build/`.
- F475-registry: The publish check reads `./exposure-check` of each listed core release.
- F472-registry: The names of the commands state what they do, and `sok-check commands` holds them.
- F468-registry: The repository runs `soksak-check docs` of the kit.
- F466-registry: The repository pins the kit release that reports a citation of a local build log or a temporary log.
- F467-registry: The repository pins `@soksak/kit`.
- G83: The registry uses the checks kit and its one executable `soksak-check`.
- G82: Core 0.0.35 and the plugin releases for it are listed.
- G79: The candidate release path is removed, because every release lists its entries directly.
- G81: Core 0.0.34, VT 0.0.25, the sidecar alacritty 0.0.6 and the plugin releases for them are listed.
- G80: Core 0.0.33, VT 0.0.24, the sidecar alacritty 0.0.5 and the plugin releases for them are listed.
- G78: The plugin browser 0.0.18 is listed. G3 and G53.3 are closed and G5 and G53 are complete, because their conditions passed.
- G77: VT 0.0.23, the sidecar alacritty 0.0.4, the plugin terminal 0.0.35 and the plugin term 0.0.4 are listed.
- G76: The sidecar alacritty 0.0.3 and the plugin term 0.0.3 are listed.
- G75: The sidecar alacritty 0.0.2 and the plugin term 0.0.2 are listed.
- G74: The sidecar alacritty 0.0.1 and the plugin term 0.0.1 are listed.
- G73: The validator and `add-version.mjs` use the release file names that plugins and sidecars publish.
- G72: Core 0.0.32 and its plugins are listed.
- G71: Core 0.0.31 and its plugins are listed.
- G70: VT 0.0.22 and terminal 0.0.32 are listed.
- G69: VT 0.0.21 and terminal 0.0.31 are listed.
- G68: Core 0.0.30, VT 0.0.20 and the plugins for core 0.0.30 are listed.
- G67: The registry lists core 0.0.29 and its plugin releases.
- G66: The registry lists core 0.0.28 and the plugin releases for core 0.0.27 and 0.0.28.
- G65: The registry lists terminal 0.0.27 with VT `^0.0.19`.
- G64: The registry lists the sidecar releases files 0.0.10 and VT 0.0.19.
- G62: The registry lists core 0.0.27 with browser 0.0.12, editor 0.0.12, files 0.0.13, hwp 0.0.10 and terminal 0.0.26, and the workflows use `CORE_RELEASE` `v0.0.27`.
- G61: The listed core check runs `checkPluginRepository` of the plugin API release of each listed core on the extracted plugin releases that it installs, so a plugin repository checks its exposed names against core declarations without pinning a core release. Red: `each listed core version checks the exposure names of the plugin releases that it installs with its own SDK` failed. Green: it passes, and the check of the published index passes.
- G60: The registry lists core 0.0.26 and the releases of the `pnpm pack` and `npm pack` form that it installs: browser 0.0.11, editor 0.0.11, files 0.0.12, hwp 0.0.9, terminal 0.0.25, files sidecar 0.0.9 and VT 0.0.18. The earlier releases and their revoked entries are removed, because core 0.0.26 does not install their form; a core before 0.0.26 updates to 0.0.26. The workflows use the `sok` of the core release v0.0.26 and the plugin API release file of each listed core instead of a core checkout.
- G59: The listed core check fails on an unrevoked plugin version whose range contains a core newer than the newest listed core, and `revoked.json` withdraws the 22 such versions, which core 0.0.24 refuses.
- G58: The registry lists core 0.0.24 and the plugin releases browser 0.0.8 and 0.0.9, editor 0.0.8 and 0.0.9, files 0.0.9 and 0.0.10, hwp 0.0.6 and 0.0.7, and terminal 0.0.22 and 0.0.23.
- G57: The registry no longer lists core 0.0.21, because it does not start with an installed sidecar of the earlier `sidecar.json` form.
- G56: The registry lists the core release 0.0.21.
- G54: The registry lists browser 0.0.7, editor 0.0.7, files 0.0.8, hwp 0.0.5, terminal 0.0.21, sidecar-files 0.0.8 and sidecar-vt 0.0.17 with the release asset and `sha256` of each published release.
- G54.1: The release boundary of sidecar-files 0.0.8 and sidecar-vt 0.0.17 is recorded: both are listed unchanged; on core 0.0.20 a fresh files sidecar selection fails with `sidecar.json: unknown field displayName`, which the release notes state as a named exception, and vt 0.0.17 is never selected there.
- G55: The pull request check and the publication check, for each listed core version, the plugin versions that installation selects for it with the SDK of that core release.
- G53.5 updates the candidate SDK source revision and API tree after the
  package changed. The earlier eight-test run included seven passing behavior
  tests and one data-only mirror assertion, which was removed because it
  duplicated the declaration. This metadata update changes no behavior and
  does not claim public fetchability; no candidate artifact was generated or
  published.
- G53.4 preserves the current optional core revocation list shape. The
  projection accepts an omitted list, treats its empty list as equivalent to
  the index builder's canonical omission, and rejects loss of nonempty core
  revocations. The seven candidate-release owner tests pass; the registry
  schema and public data do not change.
- G53.3 defines a private candidate index and proof from one registry
  declaration. The proof requires the candidate SDK API tree to match both
  its declared source commit and the current checkout, and records an exact
  nonempty replacement-plugin compatibility check. The five owning tests
  pass, including cases for source drift, empty projections and extra checks.
  Candidate artifact generation and publication remain pending.
- G54 continues to wait for component publications. Its candidate projection lists
  browser 0.0.7, editor 0.0.7, files 0.0.8, hwp 0.0.5, terminal 0.0.21,
  sidecar-files 0.0.8 and sidecar-vt 0.0.17. No registry entry or published
  state changed.
- G176: The registry lists agent-gui 0.0.2.
