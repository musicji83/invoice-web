# 🧪 Claude Code Hook 테스트 가이드

## ✅ 설정 완료!

이미지에 나온 대로 Hook이 모두 설정되었습니다!

---

## 📦 설치된 Hook

### 1. pre-tool-hook.sh (권한 요청 시 알림)
- **이벤트**: PreToolUse
- **트리거**: Write, Edit, Bash, Delete 도구 사용 전
- **알림 내용**:
  - 도구명
  - 파라미터 (파일 경로, 명령어 등)
  - 프로젝트 경로

### 2. post-tool-hook.sh (작업 완료 시 알림)
- **이벤트**: PostToolUse
- **트리거**: Write, Edit, Bash, Delete 도구 사용 후
- **알림 내용**:
  - 성공/실패 상태
  - 실행 시간
  - 파일 크기 및 줄 수 (파일 작업 시)

---

## 🎯 현재 설정

### settings.json
```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit|Bash|Delete",
        "hooks": [
          {
            "type": "command",
            "command": "$CLAUDE_PROJECT_DIR/.claude/hooks/pre-tool-hook.sh",
            "timeout": 10
          }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Write|Edit|Bash|Delete",
        "hooks": [
          {
            "type": "command",
            "command": "$CLAUDE_PROJECT_DIR/.claude/hooks/post-tool-hook.sh",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

### 환경 변수 (.env 및 .env.local)
```bash
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

**Slack 채널**: #claude-code

---

## 🧪 테스트 결과

### ✅ pre-tool-hook.sh
- JSON 파싱 정상
- Slack 메시지 전송 성공
- 도구명, 파라미터, 프로젝트 정보 포함

### ✅ post-tool-hook.sh
- JSON 파싱 정상
- Slack 메시지 전송 성공
- 작업 완료 정보 전송

---

## 📱 알림 예시

### 권한 요청 알림 (PreToolUse)
```
📝 권한 요청: 파일 수정

도구: Edit
프로젝트: claude-nextjs-starters

📂 파일: src/app/page.tsx
📝 설명: 테스트 파일 수정
```

### 작업 완료 알림 (PostToolUse)
```
✏️ 작업 완료: 파일 수정 완료

도구: Edit
프로젝트: claude-nextjs-starters

📂 파일: src/app/page.tsx
📏 크기: 2.3K | 줄 수: 87
```

---

## 🔧 동작 방식

1. **Claude Code가 도구 사용 시**:
   - PreToolUse Hook 실행 → Slack 알림 (권한 요청)
   - 도구 실행
   - PostToolUse Hook 실행 → Slack 알림 (작업 완료)

2. **프로젝트별 환경 변수**:
   - 프로젝트 루트의 `.env` 또는 `.env.local` 자동 감지
   - `$CLAUDE_PROJECT_DIR` 변수로 프로젝트 경로 참조

3. **도구 필터링**:
   - Write, Edit, Bash, Delete만 알림
   - Read는 너무 많아서 제외 (post-tool-hook.sh에서 자동 스킵)

---

## 🎮 실제 사용 예시

### 예시 1: 파일 수정 요청
```
사용자: "src/app/page.tsx 파일을 수정해줘"

→ 1️⃣ pre-tool-hook 실행
   Slack 알림: "📝 권한 요청: 파일 수정"

→ 2️⃣ Claude가 파일 수정

→ 3️⃣ post-tool-hook 실행
   Slack 알림: "✏️ 작업 완료: 파일 수정 완료"
```

### 예시 2: Bash 명령 실행
```
사용자: "npm install을 실행해줘"

→ 1️⃣ pre-tool-hook 실행
   Slack 알림: "💻 권한 요청: 명령 실행"
   명령: npm install

→ 2️⃣ Claude가 명령 실행

→ 3️⃣ post-tool-hook 실행
   Slack 알림: "💻 작업 완료: 명령 실행 완료"
```

---

## 🛠️ 커스터마이징

### 알림 메시지 변경
Hook 스크립트를 직접 편집:
```bash
vim .claude/hooks/pre-tool-hook.sh
vim .claude/hooks/post-tool-hook.sh
```

### 다른 도구 추가
settings.json의 matcher 수정:
```json
"matcher": "Write|Edit|Bash|Delete|Read|Glob|Grep"
```

### 알림 끄기
특정 Hook 제거:
```json
{
  "hooks": {
    // PreToolUse만 유지, PostToolUse 제거
    "PreToolUse": [...]
  }
}
```

---

## 🔍 디버깅

### Hook이 실행되지 않을 때
```bash
# 1. 실행 권한 확인
ls -la .claude/hooks/

# 2. JSON 구문 확인
cat .claude/settings.json | jq .

# 3. 환경 변수 확인
cat .env | grep SLACK_WEBHOOK_URL

# 4. 수동 테스트
cat > /tmp/test.json <<'EOF'
{
  "tool_name": "Edit",
  "cwd": "$PWD",
  "tool_input": {"file_path": "test.txt"}
}
EOF

cat /tmp/test.json | .claude/hooks/pre-tool-hook.sh
```

### Slack 알림이 안 올 때
```bash
# 직접 curl 테스트
curl -X POST \
  -H 'Content-Type: application/json' \
  -d '{
    "channel": "#claude-code",
    "text": "테스트 메시지"
  }' \
  https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

---

## 📊 Hook 실행 흐름

```
사용자 입력
    ↓
Claude Code 도구 선택
    ↓
PreToolUse Hook 실행 ──────→ Slack 알림 (권한 요청)
    ↓
도구 실행 (Write/Edit/Bash/Delete)
    ↓
PostToolUse Hook 실행 ─────→ Slack 알림 (작업 완료)
    ↓
결과 반환
```

---

## ✨ 주요 특징

1. **프로젝트별 설정**: 각 프로젝트의 .env 파일 자동 감지
2. **실시간 알림**: 작업 전후로 즉시 Slack 알림
3. **상세 정보**: 도구명, 파라미터, 파일 경로, 크기 등 포함
4. **자동 필터링**: Read 작업은 자동으로 스킵
5. **안전한 실행**: 10초 timeout, 에러 안전 처리

---

## 🎉 완료!

이제 Claude Code를 사용할 때마다 Slack #claude-code 채널로 실시간 알림을 받습니다!

**테스트 방법**: Claude Code에서 파일을 수정하거나 명령을 실행하면 자동으로 Slack 알림이 옵니다.
