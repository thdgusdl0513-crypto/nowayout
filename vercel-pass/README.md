# 조퇴 · 외출 신청 (Vercel 배포용)

학생이 보는 **신청 화면**과 **모바일 조퇴증 티켓**을 Vercel에서 띄웁니다.
구글 Apps Script 주소와 연동 암호는 **서버(Vercel) 안에만** 있고 학생 화면에는 보이지 않습니다.

```
vercel-pass/
├─ index.html      ← 학생 신청 화면 (주소: https://○○.vercel.app/)
├─ t.html          ← 조퇴증 티켓     (주소: https://○○.vercel.app/t/번호)
├─ vercel.json     ← /t/번호 주소 설정
└─ api/
   ├─ ask.js       ← 신청 받기
   ├─ mine.js      ← 내 내역 보기
   ├─ pass.js      ← 조퇴증 내용 읽기
   ├─ check.js     ← 설정이 맞는지 점검 (/api/check)
   └─ _gs.js       ← 구글 Apps Script 중계
```

## 1. 올리기 (5분)

1. 깃허브에서 **New repository** → 이름(예: `jotwejeung`) → Create
2. **uploading an existing file** 로 이 폴더의 **내용물 전부**(폴더 자체가 아니라 안의 파일들)를 끌어다 놓고 Commit
3. <https://vercel.com> 에 깃허브 계정으로 로그인 → **Add New… → Project** → 방금 만든 저장소 **Import**
4. **Environment Variables** 에 두 개를 넣습니다. (Deploy 전에 넣어야 편합니다)

   | Name (Key) | Value |
   |---|---|
   | `GS_URL` | 동기화용 Apps Script 웹 앱 주소 (`https://script.google.com/macros/s/…/exec`) |
   | `GS_TOKEN` | 그 코드 맨 위 `SYNC_TOKEN` 에 적은 값 |

   (Key 칸에 이름, Value 칸에 값입니다. 주소를 Key에 넣으면 오류가 납니다)

5. **Deploy** → 1분 뒤 `https://○○.vercel.app` 이 열립니다.

## 2. Apps Script에 주소 알려주기

`gyomu-sync-sheet.gs` 맨 위의

```js
const SITE_URL = '';
```

를 방금 받은 주소로 바꿉니다. (끝에 `/` 없이)

```js
const SITE_URL = 'https://○○.vercel.app';
```

저장 → **배포 → 배포 관리 → ✏️ → 버전: 새 버전 → 배포**

이제 선생님이 승인할 때 만들어지는 링크가 `https://○○.vercel.app/t/…` 로 바뀌고,
교무실 앱의 **📲 학생 신청 주소 복사** 도 이 Vercel 주소를 내놓습니다.

## 3. 확인

가장 먼저 **`https://○○.vercel.app/api/check`** 를 열어 보세요. 설정이 맞는지 한눈에 알려 줍니다.

```json
{"ok":true,"선생님수":1,"점검":[{"id":"default","결과":"연결됨 ✅","기다리는_신청":0}]}
```

- `연결됨 ✅` 이면 끝. 바로 신청해 보셔도 됩니다.
- `구글이 거절 ⚠️ · 연동 암호가 맞지 않습니다` → `GS_TOKEN` 이 Apps Script의 `SYNC_TOKEN` 과 다릅니다.
- `연결 실패 ⚠️ · … <html>…` → 주소가 틀렸거나 배포 설정이 **실행 사용자: 나 / 액세스 권한: 모든 사용자** 가 아닙니다.
- `환경변수가 없습니다` → Vercel Settings → Environment Variables 에 넣고 **Redeploy**.
- `구글이 거절 ⚠️` 인데 암호는 맞다면, Apps Script를 **새 버전으로 다시 배포**했는지 확인하세요(예전 코드엔 이 기능이 없습니다).



- `https://○○.vercel.app/` → 신청 화면이 보이면 성공
- 신청 후 선생님이 승인 → 나온 링크를 열면 티켓이 보입니다
- 티켓이 "열 수 없는 조퇴증 / 확인할 수 없음" 이면 `GS_URL`·`GS_TOKEN` 을 다시 확인하세요
  (Vercel → 프로젝트 → Settings → Environment Variables → 고친 뒤 **Redeploy**)

## 왜 Vercel을 거치나요?

- 주소가 짧고 깔끔해집니다 (`script.google.com/macros/s/AKfycb…` 대신)
- 구글 로그인 화면을 거치지 않아 **휴대폰에서 멈추는 일이 줄어듭니다**
- 웹 앱 주소와 연동 암호가 학생에게 보이지 않습니다
- 문제가 생기면 Vercel에서 이전 배포로 한 번에 되돌릴 수 있습니다
