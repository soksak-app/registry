# 변경 기록

## 미출시

- G210: `make check-environment`가 POSIX shell이 없는 Windows에서 실행된다. index 검사는 node script `scripts/check-environment.mjs`이고, Makefile의 모든 recipe는 shell 문법 없이 node, pnpm, git, sok를 실행한다(`scripts/make-steps.mjs`).
- G208: registry의 test와 검사가 Windows에서 통과한다. validation은 바뀐 경로를 `/`로 읽고, tar는 release 파일을 상대 이름으로 받으며, 모든 checkout은 LF 줄 끝을 가진다.
- G207: registry는 `windows-x64` release를 가진 sidecar vt-alacritty 0.0.57을 올린다.
- G206: registry는 `windows-x64` release를 가진 sidecar alacritty 0.0.14를 올린다.
- G205: registry는 terminal 0.0.68을 올린다.
- G204: registry는 `windows-x64` release를 가진 sidecar vt-alacritty 0.0.56과 files 0.0.17을 올린다.
- G203: registry는 agent-gui 0.0.8을 올린다.
- G202: registry는 agents 0.0.22를 올린다.
- G201: registry는 terminal 0.0.67을 올린다.
- G200: registry는 sidecar vt-alacritty 0.0.55와 files 0.0.16을 올린다.
- G199: registry는 core 0.0.76을 올리고, workflow는 core v0.0.76을 쓴다.
- G196: registry는 sidecar vt-alacritty 0.0.54를 올린다.
- G195: registry는 agent-gui 0.0.7을 올린다.
- G194: registry는 core 0.0.75를 올리고, workflow는 core v0.0.75를 쓴다.
- G193: registry는 agents 0.0.21을 올린다.
- G192: registry는 agents 0.0.20을 올린다.
- G191: registry는 core 0.0.73을 올리고, workflow는 core v0.0.73을 쓴다.
- G190: registry는 agents 0.0.19를 올린다.
- G189: registry는 sidecar vt-alacritty 0.0.53과 terminal 0.0.66을 올린다.
- G188: registry는 agent-gui 0.0.6을 올린다.
- G187: registry는 agent-gui 0.0.5를 올린다.
- G186: registry는 agents 0.0.18을 올린다.
- G185: registry는 core 0.0.72를 올리고, workflow는 core v0.0.72를 쓴다.
- G184: registry는 terminal 0.0.65를 올린다.
- G183: registry는 agent-gui 0.0.4를 올린다.
- G182: registry는 core 0.0.71을 올리고, workflow는 core v0.0.71을 쓴다.
- G181: registry는 sidecar files 0.0.15와 vt-alacritty 0.0.52를 `darwin-arm64`와 `linux-x64` release와 함께 올리므로 starter pack이 Linux x64에 설치된다.
- G180: registry는 agents 0.0.17을 올린다.
- G178: registry는 agents 0.0.16을 올린다.
- G179: registry는 agent-gui 0.0.3을 올린다.
- G175: registry는 agents 0.0.15를 올린다.
- G174: registry는 core 0.0.69를 올리고, workflow는 core v0.0.69를 쓴다.
- G173: registry는 agents 0.0.14를 올린다.
- G172: registry는 terminal 0.0.64와 clubhouse 0.0.35를 올린다.
- G171: registry는 core 0.0.67을 올리고, workflow는 core v0.0.67을 쓴다.
- G170: registry는 core 0.0.66을 올리고, workflow는 core v0.0.66을 쓴다.
- G169: registry는 core 0.0.65를 올리고, workflow는 core v0.0.65를 쓴다.
- G168: workflow는 설치 검사를 실행하지 않는다. G167의 검사는 core의 registry 계약과 어긋났다.
- G167: 게시와 pull request 검사는 core release의 sok으로 내놓은 각 plugin을 설치한다.
- G166: registry는 core 0.0.64, terminal 0.0.62, clubhouse 0.0.34를 올리고, terminal 0.0.61과 clubhouse 0.0.33을 철회하며, workflow는 core v0.0.64를 쓴다.
- G164: registry는 core 0.0.63을 올리고, workflow는 core v0.0.63을 쓴다.
- G163: registry는 harness 0.0.5를 올리고, 범위가 열린 harness 0.0.4를 철회한다.
- G162: workflow의 build 단계는 sok이 release의 download 수를 읽는 데 쓰는 `GITHUB_TOKEN`을 넘긴다.
- G161: registry는 core 0.0.61과 0.0.62, sidecar files 0.0.14, 목록의 plugin 13개의 `maker` 있는 release를 올리고, workflow는 core v0.0.62를 쓴다.
- G131: publish와 pull request 검사가 게시된 index를 `--previous`로 넘긴다. 그래서 index에 나열된 release는 다시 내려받지 않고 이어 쓴다. `make build PREVIOUS=`는 첫 build를 실행한다.
- G159: registry가 core 0.0.60과 clubhouse 0.0.32를 나열한다.
- G158: registry가 core 0.0.58과 0.0.59, agents 0.0.10과 0.0.11, clubhouse 0.0.29부터 0.0.31까지를 나열한다.
- G157: registry가 core 0.0.57을 나열한다.
- G156: registry가 core 0.0.56을 나열한다.
- G155: registry가 VT sidecar 0.0.50과 0.0.51, terminal 0.0.59를 나열한다.
- G154: registry가 terminal 0.0.58과 term 0.0.19를 등록해요.
- G153: 게시가 upload한 artifact를 그 id로 배포해요. 그래서 run의 artifact 목록이 아직 갱신되지 않았거나 다시 실행 뒤 둘을 담아도 배포가 실패하지 않아요.
- G152: registry가 core 0.0.55, agents 0.0.7~0.0.9, agents-clubhouse 0.0.27과 0.0.28, git 0.0.2, VT sidecar 0.0.49, alacritty sidecar 0.0.13을 등록해요.
- G151: registry가 core 0.0.54, agents 0.0.6, agents-clubhouse 0.0.26을 등록해요.
- G150: registry는 core 0.0.52와 0.0.53, agents 0.0.5, moai 0.0.6, git 0.0.1을 올린다.
- G149: registry는 core 0.0.51과 그것을 요구하는 plugin, sidecar release를 올린다.
- G148: registry가 terminal 0.0.56을 나열한다.
- G147: registry가 agents-clubhouse 0.0.23을 나열한다.
- G146: registry가 agents-clubhouse 0.0.21과 0.0.22를 나열한다.
- G145: registry가 agents-clubhouse 0.0.20을 나열한다.
- G144: registry가 agents-clubhouse 0.0.18과 0.0.19를 나열한다.
- G143: registry가 mygo host를 포함한 각 host의 release와 함께 core 0.0.50을 나열한다(G101).
- G142: registry가 agents-clubhouse 0.0.17을 나열한다.
- G141: registry가 `core.tab.role`을 자기 탭의 surface에서 watch하는 terminal 0.0.54를 나열한다.
- G140: registry가 agents-clubhouse 0.0.16을 나열한다.
- G139: registry가 vt-alacritty 0.0.45를 나열한다.
- G138: registry가 vt-alacritty 0.0.44를 나열한다.
- G137: registry가 vt-alacritty 0.0.43을 나열한다.
- G136: registry가 terminal 0.0.53, agents-clubhouse 0.0.13과 0.0.14, vt-alacritty 0.0.42를 나열한다.
- G135: registry가 agents 0.0.2와 0.0.3, moai 0.0.3, 0.0.4, 0.0.5, harness 0.0.2와 0.0.3을 나열한다.
- G134: registry가 agents-clubhouse 0.0.12, superpowers 0.0.2, terminal 0.0.52, vt-alacritty 0.0.41을 나열한다.
- G133: registry가 agents 0.0.1, moai 0.0.2, harness 0.0.1, vt-alacritty 0.0.33과 0.0.34, files 0.0.12와 0.0.13을 나열한다.
- G132: index를 core 0.0.47의 `sok`로 `format` 2로 build하고, `add-version.mjs`는 `sidecars`에 sidecar dependency만 기록한다.
- G130: registry가 editor 0.0.30을 나열한다.
- G129: Registry가 core 0.0.46, vt-alacritty 0.0.32, alacritty 0.0.10, term 0.0.18, terminal 0.0.51을 나열한다.
- G128: registry가 darwin-arm64의 vt-alacritty 0.0.31과 alacritty 0.0.9를 올린다.
- G127: registry가 terminal 0.0.49를 올린다.
- G126: registry가 core가 설치할 때 `plugin.json`을 거절하는 terminal 0.0.48을 철회한다.
- G125: registry가 terminal 0.0.48을 올린다.
- G124: registry가 vt-alacritty 0.0.29를 올린다.
- G121: registry가 terminal 0.0.47을 올린다.
- G123: registry가 core 0.0.43을 등록한다.
- G122: registry가 vt-alacritty 0.0.28을 등록한다.
- G120: registry가 vt-alacritty 0.0.27을 올린다.
- G119: registry가 core 0.0.42를 올리고, workflow가 v0.0.42로 검증한다.
- G118: registry가 terminal 0.0.46을 올린다.
- G117: registry가 browser 0.0.29, editor 0.0.29, files 0.0.29, hwp 0.0.26 and term 0.0.16를 올린다.
- G116: registry가 terminal 0.0.45를 올린다.
- G115: registry가 browser 0.0.28, editor 0.0.28, files 0.0.28, hwp 0.0.25, term 0.0.15를 올린다.
- G114: registry가 term 0.0.14를 올린다.
- G113: registry가 core 0.0.41, browser 0.0.27, editor 0.0.27, files 0.0.27, hwp 0.0.24를 올린다.
- G112: listed core 검사가 listed core가 설치하는 plugin release를 더 읽지 않고, 철회되지 않은 plugin 범위가 가장 새 listed core보다 새 core를 포함하지 않는지만 검사한다.
- G111: core 0.0.40이 올라가고, workflow가 v0.0.40을 기준으로 검사한다.
- G110: core 0.0.40용 plugin release가 올라간다: browser 0.0.26, editor 0.0.26, files 0.0.26, hwp 0.0.23, term 0.0.13, terminal 0.0.44.
- G109: `make test` 가 runner 한도 `--test-timeout=120000` 으로 `node --test` 를 실행해 runner 가 끝나지 않는 test 를 이름과 함께 실패시키고, 어떤 test 도 자기 시간 한도를 두지 않는다. test 가 둘 다 요구한다.
- G107: listed core 검사가 0.0 version의 caret 범위나 합집합 범위의 그런 부분이 포함하는 이후 0.0 core를 받아들인다. core의 patch release는 호환 release이기 때문이다.
- G106: push check와 CI가 push 범위에 kit 0.0.14의 commit message 검사와 체크리스트 이력 검사 `sok-check docs --range`를 실행한다.
- G105: changelog가 기록 없이 체크리스트에서 빠진 G10의 폐기를 기록한다.
- 체크리스트 항목 `G10` 폐기: 체크리스트 항목은 프로젝트 작업을 담는데, 이 항목은 record 규칙의 적용을 담았다.
- G104: listed core 검사가 plugin release의 선언된 contract 사본을 각 listed core의 `checkPluginRepository`에 넘기고, 다른 사본을 그 core와 함께 보고함을 test로 고정했다.
- G102: core 0.0.20 fixture와 함께 released manifest check를 지웠다. 범위가 0.0.20을 포함하는 올린 plugin version이 없고, listed core 검사가 각 listed core를 그 core의 plugin API로 검사하기 때문이다.
- G103: candidate manifest 검사를 제거했다. target `candidate-manifest-check`, 그 script, test, fixture와 `CONTRIBUTING.md`의 해당 절이다. 어떤 workflow나 다른 target도 이 검사를 부르지 않기 때문이다.
- F497-registry: core 0.0.39와 그 plugin release를 올린다.
- F494-registry: core 0.0.38과 그 plugin release를 올린다.
- F479-registry: core 0.0.37과 그 plugin release를 올린다.
- F474-registry: core 0.0.36, 그 plugin release, 현재 실행 파일 이름을 쓰는 sidecar release를 올린다.
- F460-registry: `.gitignore`가 local 출력 폴더 `/build/`를 지정한다.
- F475-registry: publish 검사가 등록된 각 core release의 `./exposure-check`를 읽는다.
- F472-registry: 명령 이름이 하는 일을 말하고, `sok-check commands`가 이를 강제한다.
- F468-registry: 저장소가 kit의 `soksak-check docs`를 실행한다.
- F466-registry: 저장소가 local build log와 임시 log의 인용을 보고하는 kit release를 pin한다.
- F467-registry: 저장소가 `@soksak/kit`을 pin한다.
- G83: registry가 checks kit과 실행 파일 하나 `soksak-check`를 쓴다.
- G82: core 0.0.35와 그에 맞는 plugin release를 올린다.
- G79: 모든 release가 항목을 직접 올리므로 candidate release 경로를 제거했다.
- G81: core 0.0.34, VT 0.0.25, sidecar alacritty 0.0.6과 그에 맞는 plugin release를 올린다.
- G80: core 0.0.33, VT 0.0.24, sidecar alacritty 0.0.5와 그에 맞는 plugin release를 올린다.
- G78: plugin browser 0.0.18을 등록했다. 조건이 이미 지나갔으므로 G3과 G53.3을 닫고 G5와 G53을 완료했다.
- G77: VT 0.0.23, sidecar alacritty 0.0.4, plugin terminal 0.0.35, plugin term 0.0.4를 올렸다.
- G76: sidecar alacritty 0.0.3과 plugin term 0.0.3을 올렸다.
- G75: sidecar alacritty 0.0.2와 plugin term 0.0.2를 등록했다.
- G74: sidecar alacritty 0.0.1과 plugin term 0.0.1을 등록했다.
- G73: validator와 `add-version.mjs`는 plugin과 sidecar가 게시하는 release 파일 이름을 쓴다.
- G72: core 0.0.32와 그 plugin을 올린다.
- G71: core 0.0.31과 그 plugin을 올린다.
- G70: VT 0.0.22와 terminal 0.0.32를 올린다.
- G69: VT 0.0.21과 terminal 0.0.31을 올린다.
- G68: core 0.0.30, VT 0.0.20과 core 0.0.30을 위한 plugin을 나열한다.
- G67: registry는 core 0.0.29와 그 plugin release를 올린다.
- G66: registry는 core 0.0.28과 core 0.0.27, 0.0.28용 plugin release를 올린다.
- G65: registry는 VT `^0.0.19`와 함께 terminal 0.0.27을 올린다.
- G64: registry는 sidecar release files 0.0.10과 VT 0.0.19를 올린다.
- G62: registry는 browser 0.0.12, editor 0.0.12, files 0.0.13, hwp 0.0.10, terminal 0.0.26과 함께 core 0.0.27을 올리고, workflow는 `CORE_RELEASE` `v0.0.27`을 쓴다.
- G61: listed core 검사는 각 listed core의 plugin API release의 `checkPluginRepository`를 그것이 설치하는 plugin release를 푼 폴더에 실행하므로, plugin repository는 core release를 pin하지 않고 exposed 이름을 core 선언과 비교받는다. Red: `each listed core version checks the exposure names of the plugin releases that it installs with its own SDK`가 실패했다. Green: 통과하고, 게시된 index의 검사가 통과한다.
- G60: registry는 core 0.0.26과 그것이 설치하는 `pnpm pack`, `npm pack` 형태의 release를 적는다: browser 0.0.11, editor 0.0.11, files 0.0.12, hwp 0.0.9, terminal 0.0.25, files sidecar 0.0.9, VT 0.0.18. 이전 release와 그 revoked 항목은 지웠다. core 0.0.26이 그 형태를 설치하지 않기 때문이다. 0.0.26 이전 core는 0.0.26으로 update한다. workflow는 core checkout 대신 core release v0.0.26의 `sok`와 각 listed core의 plugin API release 파일을 쓴다.
- G59: listed core 검사가 범위가 가장 새 listed core보다 새 core를 포함하는 철회되지 않은 plugin version에서 실패하고, `revoked.json`이 core 0.0.24가 거부하는 그런 version 22개를 철회한다.
- G58: registry가 core 0.0.24와 plugin release browser 0.0.8과 0.0.9, editor 0.0.8과 0.0.9, files 0.0.9와 0.0.10, hwp 0.0.6과 0.0.7, terminal 0.0.22와 0.0.23을 올린다.
- G57: registry가 core 0.0.21을 더는 올리지 않는다. 이전 `sidecar.json` 형식의 sidecar가 설치돼 있으면 시작하지 않기 때문이다.
- G56: registry가 core release 0.0.21을 올린다.
- G54: registry가 browser 0.0.7, editor 0.0.7, files 0.0.8, hwp 0.0.5, terminal 0.0.21, sidecar-files 0.0.8, sidecar-vt 0.0.17을 게시된 각 release의 asset과 `sha256`으로 올린다.
- G54.1: sidecar-files 0.0.8과 sidecar-vt 0.0.17의 release 경계를 기록했다. 둘 다 바꾸지 않고 올린다. core 0.0.20에서 files sidecar를 새로 선택하면 `sidecar.json: unknown field displayName`으로 실패하며 release note가 이를 이름 붙은 예외로 밝힌다. vt 0.0.17은 그곳에서 선택되지 않는다.
- G55: pull request 검사와 게시는 올린 core version마다 설치가 고르는 plugin version을 그 core release의 SDK로 검사한다.
- G53.5는 package 변경 후 candidate SDK source revision과 API tree를 갱신한다.
  이전 8-test 실행에는 통과한 동작 test 7개와 declaration을 복사한 data-only
  mirror assertion 1개가 포함됐다. 중복 assertion은 제거했다. Metadata 갱신은
  동작을 바꾸지 않고 public fetchability를 주장하지 않는다. Candidate artifact를
  생성하거나 게시하지 않았다.
- G53.4는 선택적인 core revocation 목록 형식을 보존한다. Projection은
  목록 생략을 허용하고, 빈 목록은 index builder의 정규 생략 형식과 같게
  처리하며, 비어 있지 않은 core revocation이 사라지는 것은 거부한다.
  Candidate-release owner test 7개가 통과하고 registry schema와 public data는 바뀌지 않는다.
- G53.3은 하나의 registry 선언에서 비공개 candidate index와 proof를 만든다.
  Proof는 candidate SDK API tree가 선언된 source commit 및 현재 checkout과
  모두 일치하는지, 대체 plugin 호환성 검사가 비어 있지 않고 정확한지 요구한다.
  source drift, 빈 projection, 초과 검사 사례를 포함한 owning test 5개가 통과한다.
  Candidate artifact 생성과 게시는 대기 중이다.
- G54는 component 게시를 계속 기다린다. Candidate projection은 browser 0.0.7,
  editor 0.0.7, files 0.0.8, hwp 0.0.5, terminal 0.0.21, sidecar-files
  0.0.8, sidecar-vt 0.0.17을 기록한다. Registry entry나 게시 상태는 바뀌지 않았다.
- G176: registry는 agent-gui 0.0.2를 올린다.
