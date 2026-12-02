# 조퇴 · 외출 신청 (Vercel 배포용)

학생이 보는 **신청 화면**과 **모바일 조퇴증 티켓**을 Vercel에서 띄웁니다.
구글 Apps Script 주소와 연동 암호는 **서버(Vercel) 안에만** 있고 학생 화면에는 보이지 않습니다.

```
vercel-pass/
├─ index.html      ← 학생 신청 화면 (주소: https://○○.vercel.app/)
├─ t.html          ← 조퇴증 티켓     (주소: https://○○.vercel.app/t/번호)
├─ vercel.json     ← /t/번호 주소 설정
├─ TEACHERS-예시.json · TEACHERS-한줄.txt · 선생님별-링크.md  ← 선생님별로 나눠 둔 목록
└─ api/
   ├─ ask.js       ← 신청 받기
   ├─ mine.js      ← 내 내역 보기
   ├─ pass.js      ← 조퇴증 내용 읽기
   └─ _gs.js       ← 구글 Apps Script 중계
```

## 1. 올리기 (5분)

1. 깃허브에서 **New repository** → 이름(예: `jotwejeung`) → Create
2. **uploading an existing file** 로 이 폴더의 **내용물 전부**(폴더 자체가 아니라 안의 파일들)를 끌어다 놓고 Commit
3. <https://vercel.com> 에 깃허브 계정으로 로그인 → **Add New… → Project** → 방금 만든 저장소 **Import**
4. **Environment Variables** 에 두 개를 넣습니다. (Deploy 전에 넣어야 편합니다)

   **혼자 쓰실 때**

   | Name | Value |
   |---|---|
   | `GS_URL` | 동기화용 Apps Script 웹 앱 주소 (`https://script.google.com/macros/s/…/exec`) |
   | `GS_TOKEN` | 그 코드 맨 위 `SYNC_TOKEN` 에 적은 값 |

   **여러 선생님이 함께 쓰실 때** — 위 두 개 대신 `TEACHERS` 하나만 넣습니다. (한 줄 JSON)

   ```json
   [{"id":"song","label":"김송현 선생님","url":"https://script.google.com/macros/s/AAA/exec","token":"김샘연동암호"},
    {"id":"park","label":"박○○ 선생님","url":"https://script.google.com/macros/s/BBB/exec","token":"박샘연동암호"}]
   ```

   선생님마다 **자기 구글 시트 · 자기 Apps Script**를 쓰고, 주소와 암호는 Vercel 안에만 있습니다.
   선생님을 추가할 때는 이 목록에 한 줄 더 넣고 **Redeploy** 만 하면 됩니다.

5. **Deploy** → 1분 뒤 `https://○○.vercel.app` 이 열립니다.

## 1-2. 선생님마다 쓰는 주소

| 주소 | 하는 일 |
|---|---|
| `https://○○.vercel.app/` | 학생이 **선생님을 골라서** 신청 |
| `https://○○.vercel.app/s/song` | **그 선생님 전용** 신청 주소 (미리 골라져 있음) |
| `https://○○.vercel.app/s/song/t/번호` | 그 선생님 반 학생의 조퇴증 티켓 |

전용 주소(`/s/아이디`)를 각 선생님이 자기 반 단톡방에 올리면, 학생이 고를 일도 없습니다.

## 1-3. 선생님별로 나눠 두기

`TEACHERS-예시.json` 에 **선생님 자리 다섯 개**가 비어 있습니다. (`선생님별-링크.md` 는 주소 표)

- `id` 는 영문·숫자로 아무렇게나 정하면 되고, 그대로 주소가 됩니다. (`song` → `/s/song`)
- `label` 은 학생에게 보이는 이름입니다. (`김송현 선생님`)
- **주소(`url`)와 암호(`token`)가 비어 있는 줄은 학생 화면에 뜨지 않습니다.** 미리 적어 두어도 괜찮아요.
- 환경변수 `TEACHERS` 에는 **한 줄 JSON**을 넣습니다. `TEACHERS-한줄.txt` 를 복사해 쓰세요.
- 선생님이 두 분 이상이면 신청 화면에 "어느 선생님께 신청하나요?" 선택 칸이 뜨고, 한 분이면 안 뜹니다.
  전용 주소(`/s/song`)로 들어오면 선택 칸 없이 바로 신청 화면입니다.

```json
[{"id":"song","label":"김송현 선생님","url":"https://script.google.com/macros/s/AAA/exec","token":"김샘암호"},
 {"id":"teacher2","label":"○○○ 선생님","url":"","token":""}]
```

## 2. Apps Script에 주소 알려주기

`gyomu-sync-sheet.gs` 맨 위의

```js
const SITE_URL = '';
```

를 방금 받은 주소로 바꿉니다. (끝에 `/` 없이)

```js
const SITE_URL = 'https://○○.vercel.app';            // 혼자 쓰실 때
const SITE_URL = 'https://○○.vercel.app/s/song';     // 여러 선생님이 함께 쓸 때 (자기 아이디)
```

> 선생님마다 **자기 코드의 SITE_URL** 에 자기 아이디를 넣습니다. 그래야 학생에게 나가는 링크가 자기 주소가 됩니다.

저장 → **배포 → 배포 관리 → ✏️ → 버전: 새 버전 → 배포**

이제 선생님이 승인할 때 만들어지는 링크가 `https://○○.vercel.app/t/…` 로 바뀌고,
교무실 앱의 **📲 학생 신청 주소 복사** 도 이 Vercel 주소를 내놓습니다.

## 3. 확인

가장 먼저 **`https://○○.vercel.app/api/check`** 를 열어 보세요. 설정이 맞는지 한눈에 알려 줍니다.

```json
{"ok":true,"선생님수":1,"점검":[{"id":"song","결과":"연결됨 ✅","기다리는_신청":0}]}
```

- `연결됨 ✅` 이면 끝. 바로 신청해 보셔도 됩니다.
- `구글이 거절 ⚠️ · 연동 암호가 맞지 않습니다` → `GS_TOKEN`(또는 TEACHERS의 token)이 Apps Script의 `SYNC_TOKEN` 과 다릅니다.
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
