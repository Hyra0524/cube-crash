# 큐브 크래시 — APK(안드로이드) · IPA(아이폰) 만들기

내 컴퓨터에 아무것도 설치하지 않고, 깃허브가 대신 앱 파일을 만들어 줘요 (GitHub Actions, 무료).
지금 쓰는 저장소 `Hyra0524/cube-crash`에 이 폴더의 파일을 추가하기만 하면 돼요.

## 1단계. 파일 올리기

이 폴더(cube-crash-app) 안에 있는 것들을 저장소에 그대로 추가해요.

| 올릴 것 | 하는 일 |
|---|---|
| `package.json` | 앱 포장 도구(Capacitor) 목록 |
| `capacitor.config.json` | 앱 이름 "Cube Crash", 앱 ID `com.m1xun.cubecrash` |
| `scripts/prepare-web.js` | 게임 파일을 앱 안으로 복사 |
| `assets/` 폴더 (그림 5개) | 앱 아이콘 · 시작 화면 |
| `.github/workflows/build-apps.yml` | APK · IPA 자동 제작 설정 |
| `.gitignore` | 올리지 않을 파일 목록 |

**올리는 방법 (웹에서)**
1. 저장소 첫 화면 → **Add file(파일 추가) → Upload files(파일 업로드)**
2. 이 폴더 **안의 파일과 폴더를 전부** 선택해서 끌어다 놓아요.
   (`assets`, `scripts`, `.github` 폴더도 폴더째로 끌어다 놓으면 돼요.)
3. **Commit changes**를 눌러요.

> `.github` 폴더가 안 보이거나 안 올라가면:
> **Add file → Create new file** → 파일 이름 칸에 `.github/workflows/build-apps.yml`을 그대로 입력
> → `build-apps.yml` 내용을 통째로 붙여넣기 → **Commit changes**

## 2단계. 앱 만들기 시작

1. 저장소 위쪽 **Actions(액션)** 탭을 눌러요.
2. 처음이면 초록 버튼 **"I understand my workflows, go ahead and enable them"**을 눌러요.
3. 왼쪽 **Build apps (APK + IPA)** → 오른쪽 **Run workflow → Run workflow**를 눌러요.
   (파일을 올리기만 해도 자동으로 시작될 수 있어요.)
4. 노란 동그라미가 초록 체크로 바뀔 때까지 기다려요 (안드로이드 약 5분, 아이폰 약 10분).

## 3단계. 파일 받기

1. 초록 체크가 된 실행 기록을 눌러요.
2. 맨 아래 **Artifacts**에서
   - **CubeCrash-android-apk** → 받아서 압축 풀면 `CubeCrash.apk`
   - **CubeCrash-ios-ipa** → 받아서 압축 풀면 `CubeCrash-unsigned.ipa`

## 4단계. 휴대폰에 설치하기

### 안드로이드 (APK)
1. `CubeCrash.apk`를 휴대폰으로 옮겨요 (카톡 나에게 보내기, 구글 드라이브 등).
2. 파일을 누르면 "출처를 알 수 없는 앱" 경고가 나와요 → **설정 → 이 출처 허용** 켜기.
3. **설치**를 누르면 끝이에요.

### 아이폰 (IPA)
아이폰은 애플 서명이 없는 앱을 바로 설치할 수 없어요. 그래서 IPA는 **서명 전 파일**로 만들어져요.
- **무료로 내 아이폰에만 깔기:** PC에 **Sideloadly**(또는 AltStore)를 설치 → 아이폰을 케이블로 연결
  → `CubeCrash-unsigned.ipa`를 끌어다 놓고 내 Apple ID로 로그인 → Start.
  무료 Apple ID로는 **7일마다 다시 설치**해야 하고, 아이폰 **설정 → 일반 → VPN 및 기기 관리**에서 개발자를 신뢰해 줘야 해요.
- **다른 사람에게 배포 / 앱스토어 출시:** Apple Developer Program(연 129,000원 정도) 가입이 필요해요.
  가입하면 서명된 IPA를 만들어 TestFlight·앱스토어에 올리는 설정을 추가할 수 있어요.

## 참고

- 게임을 고치면 `index.html`만 다시 올리면 돼요. 깃허브 페이지와 앱이 **둘 다** 자동으로 새로 만들어져요.
- 앱 안에서도 같은 Firebase 실시간 랭킹을 써요.
- 지금 APK는 "테스트용(debug)"이에요. 구글 플레이에 올리려면 서명 키를 만든 "출시용(release)" 빌드가 필요해요. 그 단계가 되면 설정을 추가하면 돼요.

Made by Instagram @m_1xun
