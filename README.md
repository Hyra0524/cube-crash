# 큐브 크래시 (CUBE CRASH) — 누구나 참여하는 실시간 랭킹 켜기

이 폴더를 GitHub에 올리고 무료 랭킹 서버(Firebase)를 연결하면,
링크만 있으면 **누구나** 게임을 하고 랭킹에 점수를 올릴 수 있어요.
비용은 들지 않아요 (Firebase 무료 요금제 Spark, GitHub Pages 무료).

## 폴더 안 파일

| 파일 | 하는 일 |
|---|---|
| `index.html` | 게임 본체 |
| `firebase-config.js` | 내 랭킹 서버 주소를 붙여넣는 곳 (3단계) |
| `firestore.rules` | 랭킹 보안 규칙: 각자 자기 기록만, 점수는 올라가기만 (4단계) |

---

## 1단계. Firebase 프로젝트 만들기

1. https://console.firebase.google.com 에 구글 계정으로 들어가요.
2. **프로젝트 추가**를 눌러요.
3. 프로젝트 이름에 `cube-crash`를 입력하고 **계속**을 눌러요.
4. Google 애널리틱스는 **사용 안 함**으로 끄고 **프로젝트 만들기**를 눌러요.

## 2단계. 익명 로그인 켜기 (회원가입 없이 랭킹 참여)

1. 왼쪽 메뉴에서 **빌드 → Authentication**을 누르고 **시작하기**를 눌러요.
2. **로그인 방법** 탭에서 **익명**을 눌러요.
3. **사용 설정** 스위치를 켜고 **저장**을 눌러요.

## 3단계. 웹 앱 등록하고 설정값 복사하기

1. 왼쪽 위 **프로젝트 개요** 옆 톱니바퀴 → **프로젝트 설정**을 눌러요.
2. 아래쪽 **내 앱**에서 `</>`(웹) 아이콘을 눌러요.
3. 앱 닉네임에 `cube-crash-web`을 입력하고 **앱 등록**을 눌러요.
   (Firebase 호스팅 체크박스는 체크하지 않아요.)
4. 화면에 나오는 `const firebaseConfig = { ... };`에서 **중괄호 `{ ... }` 부분**을 복사해요.
5. `firebase-config.js`를 열고 `window.FIREBASE_CONFIG = null;`의 `null`을 복사한 중괄호 부분으로 바꿔요.

   ```js
   window.FIREBASE_CONFIG = {
     apiKey: "AIza....",
     authDomain: "cube-crash-xxxx.firebaseapp.com",
     projectId: "cube-crash-xxxx",
     storageBucket: "cube-crash-xxxx.appspot.com",
     messagingSenderId: "1234567890",
     appId: "1:1234567890:web:abcdef"
   };
   ```

## 4단계. 랭킹 데이터베이스 만들고 보안 규칙 넣기

1. 왼쪽 메뉴 **빌드 → Firestore Database** → **데이터베이스 만들기**를 눌러요.
2. 위치는 **asia-northeast3 (서울)**을 고르고 **다음**을 눌러요.
3. **프로덕션 모드에서 시작**을 고르고 **만들기**를 눌러요.
4. 위쪽 **규칙** 탭을 눌러요.
5. 안에 있는 글을 전부 지우고, `firestore.rules` 파일 내용을 통째로 붙여넣은 뒤 **게시**를 눌러요.

## 5단계. GitHub에 올리고 링크 만들기 (GitHub Pages)

1. https://github.com 에 로그인하고 오른쪽 위 **+ → New repository**를 눌러요.
2. Repository name에 `cube-crash`를 입력하고, **Public**을 고르고 **Create repository**를 눌러요.
3. 만들어진 화면에서 **uploading an existing file** 링크를 눌러요.
4. 이 폴더의 파일 4개(`index.html`, `firebase-config.js`, `firestore.rules`, `README.md`)를 끌어다 놓고 **Commit changes**를 눌러요.
5. 저장소 위쪽 **Settings → 왼쪽 Pages**를 눌러요.
6. **Branch**를 `main`, 폴더를 `/ (root)`로 고르고 **Save**를 눌러요.
7. 1~2분 뒤 같은 화면 위쪽에 게임 주소가 나와요:
   `https://내아이디.github.io/cube-crash/`

## 6단계. 랭킹 서버에 내 게임 주소 허락하기

1. Firebase 콘솔 → **Authentication → 설정 → 승인된 도메인**을 눌러요.
2. **도메인 추가**를 누르고 `내아이디.github.io`를 입력해 **추가**해요.

이제 게임 주소를 친구들에게 보내면 돼요.
게임 → **랭킹** 버튼 → 닉네임을 정하면, 판이 끝날 때마다 최고 점수가 자동으로 올라가고
모든 사람의 화면에 실시간으로 바로 반영돼요.

---

## 잘 되는지 확인하기

- 랭킹 창 위쪽에 초록 점과 **"실시간 · N명"**이 보이면 연결된 거예요.
- **"랭킹을 불러오지 못했어요"**가 보이면 이 셋을 다시 확인해요.
  - 2단계: 익명 로그인을 켰는지
  - 3단계: `firebase-config.js`에 설정값을 붙여넣었는지 (쉼표·따옴표 빠짐 주의)
  - 6단계: 승인된 도메인에 `내아이디.github.io`를 추가했는지
- 기록은 Firebase 콘솔 → **Firestore Database → 데이터** 탭의 `scores`에서 볼 수 있어요.
  이상한 기록은 여기서 직접 지울 수 있어요.

## 나중에 앱스토어 앱으로 낼 때

이 폴더를 그대로 Capacitor 같은 도구로 감싸면 iOS·Android 앱으로 만들 수 있어요.
랭킹 서버는 같은 Firebase 프로젝트를 그대로 쓰면 돼요.

Made by Instagram @m_1xun
