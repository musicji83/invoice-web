# ✅ Claude Code Slack 알림 설정 완료!

축하합니다! Claude Code와 Slack 웹훅 연동이 모두 완료되었습니다! 🎉

## 📦 설치된 구성 요소

### 1. Hook 스크립트 (3개)
- ✅ `~/.claude/hooks/notify-permission-request.sh` - 권한 요청 알림
- ✅ `~/.claude/hooks/notify-task-completion.sh` - 작업 완료 알림
- ✅ `~/.claude/hooks/notify-session-summary.sh` - 세션 종료 요약

### 2. 설정 파일
- ✅ `.claude/settings.json` - Hook 이벤트 등록
- ✅ `~/.claude/.env` - 환경 변수 (Webhook URL)

### 3. 문서
- ✅ `.claude/SLACK_WEBHOOK_SETUP.md` - Slack 설정 가이드
- ✅ `.claude/HOOKS_SETUP_COMPLETE.md` - 이 문서

---

## 🚀 시작하기 (3단계만!)

### 1단계: Slack Webhook URL 생성

1. [Slack API](https://api.slack.com/apps) 접속
2. **"Create New App"** → **"From scratch"**
3. 앱 이름: `Claude Code Notifications`
4. 워크스페이스 선택
5. **Incoming Webhooks** → **On** 토글
6. **Add New Webhook to Workspace**
7. 알림 받을 채널 선택 (예: `#claude-code`)
8. **Webhook URL 복사**

### 2단계: Webhook URL 설정

아래 파일을 열어서 `YOUR_SLACK_WEBHOOK_URL_HERE` 부분을 복사한 URL로 교체:

```bash
# 파일 위치
~/.claude/.env
```

**변경 전:**
```bash
SLACK_WEBHOOK_URL=YOUR_SLACK_WEBHOOK_URL_HERE
```

**변경 후:**
```bash
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXX
```

**또는 명령어로 바로 설정:**
```bash
echo "SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL" > ~/.claude/.env
```

### 3단계: 테스트

간단한 테스트 명령으로 Slack 알림 확인:

```bash
# Webhook URL 환경 변수 설정
export SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL

# 테스트 메시지 전송
curl -X POST \
  -H 'Content-Type: application/json' \
  -d '{"text":"🎉 Claude Code 알림 설정 완료!"}' \
  $SLACK_WEBHOOK_URL
```

모바일 Slack 앱에서 알림이 오면 성공! ✅

---

## 📱 알림 동작 방식

### 🔔 입력 대기 알림 (Notification)
Claude Code가 알림을 보낼 때 Slack 알림 (예: 사용자 입력 대기, 권한 대기):
- ⏳ 사용자 입력 대기
- 🔐 권한 요청 대기
- ⚠️ 중요한 알림

**Hook 이벤트**: `Notification`

**알림 예시:**
```
🔔 Claude Code 알림
━━━━━━━━━━━━━━━━━━━━━
Claude가 입력을 기다리고 있습니다
프로젝트: claude-nextjs-starters
━━━━━━━━━━━━━━━━━━━━━
⏳ 컴퓨터로 돌아가서 응답해주세요!
```

### ✅ 작업 완료 알림 (Stop)
Claude가 응답을 마치고 작업을 완료했을 때 Slack 알림:
- 🎉 모든 요청 처리 완료
- ✅ 응답 생성 완료
- 🏁 작업 마무리

**Hook 이벤트**: `Stop`

**알림 예시:**
```
✅ 작업 완료!
━━━━━━━━━━━━━━━━━━━━━
Claude가 응답을 완료했습니다
프로젝트: claude-nextjs-starters
━━━━━━━━━━━━━━━━━━━━━
🎉 작업이 성공적으로 완료되었습니다!
```

### 🏁 세션 종료 요약 (SessionEnd)
Claude Code 세션이 종료될 때 전체 요약:
- 📊 수정/생성된 파일 수
- 📖 읽은 파일 수
- 🔧 총 도구 사용 횟수

**알림 예시:**
```
🏁 세션 종료
━━━━━━━━━━━━━━━━━━━━━
프로젝트: claude-nextjs-starters
세션 ID: abc12345

📊 세션 요약
📝 수정/생성된 파일: 5개
📖 읽은 파일: 12개
🔧 총 도구 사용: 23회
━━━━━━━━━━━━━━━━━━━━━
💡 세션이 정상적으로 종료되었습니다
```

---

## ⚙️ 고급 설정

### Hook 활성화/비활성화

특정 Hook을 끄고 싶다면 `.claude/settings.json`에서 해당 이벤트를 주석 처리하거나 삭제:

```json
{
  "hooks": {
    // 입력 대기 알림 끄기 (주석 처리)
    // "Notification": [...],

    // 작업 완료 알림은 유지
    "Stop": [...],

    // 세션 종료 요약도 유지
    "SessionEnd": [...]
  }
}
```

### 프로젝트별 설정

각 프로젝트마다 다른 Slack 채널로 알림을 보내려면:

1. 각 프로젝트 루트에 `.env.local` 생성:
```bash
# 프로젝트 A
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/PROJECT_A/WEBHOOK/URL

# 프로젝트 B
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/PROJECT_B/WEBHOOK/URL
```

2. Hook 스크립트가 자동으로 프로젝트별 설정을 우선 사용합니다!

**환경 변수 우선순위**:
1. 프로젝트 루트의 `.env.local` (최우선)
2. 전역 `~/.claude/.env` (fallback)
3. 환경 변수 `$SLACK_WEBHOOK_URL`

### 알림 필터링

알림이 너무 많다면 조건을 추가할 수 있습니다:

**예시 1: 중요한 이벤트만 알림**
```json
{
  "hooks": {
    // Notification 알림 끄기 (입력 대기 알림 제거)
    // "Notification": [...],

    // Stop과 SessionEnd만 유지 (작업 완료와 세션 요약만)
    "Stop": [...],
    "SessionEnd": [...]
  }
}
```

**예시 2: Hook 스크립트에서 조건 추가**
```bash
# notify-task-completion.sh에 추가
# 작업 시간대 필터링 (오전 9시~오후 6시만 알림)
hour=$(date +%H)
if [[ $hour -lt 9 ]] || [[ $hour -gt 18 ]]; then
  exit 0  # 업무 시간 외에는 알림 안 보냄
fi
```

---

## 🧪 테스트 및 디버깅

### Hook이 실행되는지 확인

Claude Code를 디버그 모드로 실행:
```bash
claude --debug
```

Hook 실행 로그를 확인할 수 있습니다.

### Hook 스크립트 직접 테스트

```bash
# 테스트 JSON 생성
cat > /tmp/test-input.json <<EOF
{
  "tool_name": "Edit",
  "session_id": "test-session",
  "cwd": "$PWD",
  "tool_input": {
    "file_path": "test.tsx",
    "description": "테스트 파일 수정"
  }
}
EOF

# Hook 스크립트 실행
cat /tmp/test-input.json | ~/.claude/hooks/notify-task-completion.sh
```

### Slack에 알림이 안 오는 경우

1. **Webhook URL 확인**
   ```bash
   cat ~/.claude/.env
   ```

2. **환경 변수 로드**
   ```bash
   source ~/.claude/.env
   echo $SLACK_WEBHOOK_URL
   ```

3. **직접 curl 테스트**
   ```bash
   curl -X POST \
     -H 'Content-Type: application/json' \
     -d '{"text":"테스트"}' \
     $SLACK_WEBHOOK_URL
   ```

4. **Hook 스크립트 실행 권한**
   ```bash
   ls -la ~/.claude/hooks/
   # 모든 .sh 파일이 -rwx------ (700) 권한이어야 함
   ```

5. **jq 설치 확인** (JSON 파싱에 필요)
   ```bash
   which jq || brew install jq  # macOS
   ```

---

## 🔐 보안 주의사항

### ✅ 반드시 지켜야 할 것

1. **Webhook URL 비공개**
   - GitHub에 절대 업로드 금지
   - `.gitignore`에 `.env*` 포함 확인

2. **환경 변수 파일 권한**
   ```bash
   chmod 600 ~/.claude/.env
   ```

3. **Hook 스크립트 권한**
   ```bash
   chmod 700 ~/.claude/hooks/
   chmod 700 ~/.claude/hooks/*.sh
   ```

### ❌ 하지 말아야 할 것

- Webhook URL을 코드에 하드코딩
- 공개 저장소에 `.env` 파일 커밋
- Webhook URL을 다른 사람과 공유

### 🔄 Webhook URL 재생성 (유출 시)

1. [Slack API 앱 설정](https://api.slack.com/apps)
2. 기존 Webhook 삭제
3. 새 Webhook 생성
4. `~/.claude/.env` 업데이트

---

## 📊 알림 커스터마이징

### Slack 메시지 디자인

[Slack Block Kit Builder](https://app.slack.com/block-kit-builder)를 사용하면 시각적으로 메시지를 디자인할 수 있습니다!

1. Block Kit Builder 접속
2. 원하는 디자인 작성
3. JSON 코드 복사
4. Hook 스크립트에 붙여넣기

### 알림 색상 변경

Hook 스크립트의 색상 변수를 수정:

```bash
# notify-permission-request.sh
COLOR_INFO="#2196F3"     # 파란색
COLOR_WARNING="#FFA500"  # 주황색
COLOR_SUCCESS="#36A64F"  # 초록색
COLOR_ERROR="#DC3545"    # 빨간색
```

### 알림 빈도 조절

너무 많은 알림이 오면:

1. **권한 요청 알림 끄기**: `.claude/settings.json`에서 `PermissionRequest` 제거
2. **중요한 작업만 알림**: matcher를 `"Write"` (생성만) 또는 `"MultiEdit"` (대량 수정만)로 변경
3. **세션 종료 요약만 받기**: 다른 Hook 모두 제거

---

## 🎓 다음 단계

### 더 고급 기능 추가하기

1. **에러 알림**
   - Hook 실행 실패 시 Slack 알림
   - Git 충돌 감지 및 알림

2. **통계 대시보드**
   - 세션별 통계 누적
   - 주간/월간 리포트 생성

3. **인터랙티브 버튼**
   - Slack에서 직접 승인/거부 버튼
   - Webhook 대신 Slack App 사용

4. **다중 채널**
   - 에러는 `#alerts`로
   - 일반 알림은 `#claude-code`로
   - 요약은 `#dev-summary`로

---

## 📚 참고 자료

- [Claude Code Hooks 문서](https://docs.anthropic.com/claude-code/hooks)
- [Slack Incoming Webhooks](https://api.slack.com/messaging/webhooks)
- [Slack Block Kit](https://api.slack.com/block-kit)
- [jq Manual](https://stedolan.github.io/jq/manual/)

---

## 💡 문제 해결 체크리스트

- [ ] Slack Webhook URL 생성 완료
- [ ] `~/.claude/.env` 파일에 URL 설정
- [ ] Hook 스크립트 실행 권한 확인 (`chmod +x`)
- [ ] jq 설치 확인 (`which jq`)
- [ ] curl 테스트 성공
- [ ] Claude Code 재시작
- [ ] 실제 작업으로 테스트

모든 항목에 체크했다면 완벽합니다! 🎉

---

**🎉 이제 Claude Code가 작업할 때마다 모바일 Slack으로 실시간 알림을 받을 수 있습니다!**

문제가 생기면 위의 "문제 해결" 섹션을 참고하거나, Hook 스크립트의 주석을 읽어보세요.

Happy coding! 🚀
