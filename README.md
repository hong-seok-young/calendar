# calendar

Google 캘린더와 연동되는 단일 파일(`index.html`) 캘린더입니다. 서버 없이 브라우저에서 Google 계정으로 로그인해 일정을 불러오고 수정합니다.

## 기능

- **일 · 주 · 월 · N일 보기**, 미니 캘린더, 오늘 표시선, 지난 일정 흐리게
- **드래그로 일정 만들기** (시간 칸·종일 칸·월간 칸), **끌어서 옮기기**, **아래 끝을 끌어 길이 조절**
- 오른쪽 **상세 패널**: 제목·시간·종일·반복·캘린더·색상·장소·설명·참석자 편집, Google Meet 링크 생성/참가
- **초대 응답**(참석/미정/불참), 응답 대기 일정은 빗금으로 표시
- **반복 일정**: "이 일정만 / 모든 반복 일정" 선택, 참석자가 있으면 알림 여부 선택
- **명령 팔레트** (`Ctrl/⌘ + K`): 일정 검색, 날짜 이동(`12/25`, `다음주 금요일`, `내일`), 명령 실행
- **키보드 단축키**: `C` 새 일정, `T` 오늘, `J/K` 앞뒤, `D/W/M` 보기, `2–9` N일 보기, `Delete` 삭제, `Ctrl/⌘ + Z` 실행 취소, `?` 도움말
- **다음 일정** 카드(남은 시간 + 회의 참가 버튼), **보조 시간대**, **빈 시간 복사**(근무 시간 기준), 라이트/다크 테마
- 캘린더별 표시/숨김 (Alt+클릭으로 그 캘린더만 보기), 45초마다 자동 동기화

## 처음 설정 (한 번만)

1. [Google Cloud 콘솔](https://console.cloud.google.com/projectcreate)에서 프로젝트를 만듭니다.
2. [Google Calendar API](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com)를 **사용 설정**합니다.
3. OAuth 동의 화면(Google 인증 플랫폼)을 **외부**로 만들고, **테스트 사용자**에 내 Google 계정을 추가합니다.
4. **클라이언트 → 클라이언트 만들기 → 웹 애플리케이션**을 고르고, **승인된 JavaScript 원본**에 페이지 주소를 넣습니다.
   - GitHub Pages: `https://hong-seok-young.github.io`
   - 로컬: `http://localhost:8123`
5. 만들어진 클라이언트 ID(`….apps.googleusercontent.com`)를 연결 화면에 붙여넣고 **Google 계정으로 연결**을 누릅니다.
   - 매번 입력하기 싫으면 `index.html` 위쪽의 `DEFAULT_CLIENT_ID`에 넣어 두면 됩니다. 클라이언트 ID는 공개돼도 되는 값입니다.

요청하는 권한은 `calendar.readonly`(캘린더 목록 읽기)와 `calendar.events`(일정 읽기·쓰기)입니다.

## 실행

Google 로그인은 `file://`에서는 동작하지 않으므로 http(s) 주소로 열어야 합니다.

```powershell
python -m http.server 8123
```

브라우저에서 `http://localhost:8123`을 엽니다. 또는 저장소 설정에서 GitHub Pages를 켜면 `https://hong-seok-young.github.io/calendar/`로 열 수 있습니다.

Google 계정 없이 둘러보려면 연결 화면에서 **데모 데이터로 둘러보기**를 누르세요. 데모 데이터는 그 브라우저에만 저장됩니다.

## 알아둘 점

- 서버가 없는 방식이라 로그인 토큰이 1시간마다 만료됩니다. 만료되면 위쪽 배너의 **다시 연결**을 누르면 이어서 동기화합니다.
- 토큰과 설정은 브라우저 `localStorage`에 저장됩니다. 공용 PC에서는 설정 → **Google 연결 해제**로 지워 주세요.
- OAuth 앱이 "테스트" 상태면 테스트 사용자로 등록한 계정만 로그인할 수 있습니다.
- claude.ai 아티팩트 안에서 열면 Google Calendar 커넥터로 자동 연결됩니다. 이때는 Meet·참석자·색상·반복 만들기 기능이 빠집니다.
