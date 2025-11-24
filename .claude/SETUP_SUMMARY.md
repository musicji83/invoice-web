# ✅ Claude Code + Slack 알림 설정 요약

## 🎯 설정 완료!

Claude Code와 Slack 웹훅 연동이 완료되었습니다. 이제 3단계만 진행하면 모바일로 실시간 알림을 받을 수 있어요!

---

## 📦 설치된 구성 요소

### 1. Hook 스크립트 (3개)
```
~/.claude/hooks/
├── notify-permission-request.sh    # Notification 이벤트 (입력 대기)
├── notify-task-completion.sh       # Stop 이벤트 (작업 완료)
└── notify-session-summary.sh       # SessionEnd 이벤트 (세션 요약)
```

### 2. 설정 파일
```
프로젝트 루트/
├── .claude/settings.json           # Hook 이벤트 등록
├── .env.local                      # Webhook URL (설정 필요!)
└── .env.example                    # 환경 변수 예시
```

### 3. 문서
```
.claude/
├── QUICK_START.md                  # ⭐ 3단계 빠른 시작
├── SLACK_WEBHOOK_SETUP.md          # 상세 Slack 설정
├── HOOKS_SETUP_COMPLETE.md         # 완전한 가이드
└── SETUP_SUMMARY.md                # 이 문서
```

---

## 🚀 시작하기 (3단계)

### 1️⃣ Slack Webhook URL 생성
1. [https://api.slack.com/apps](https://api.slack.com/apps) 접속
2. "Create New App" → "From scratch"
3. "Incoming Webhooks" → On
4. "Add New Webhook to Workspace"
5. Webhook URL 복사

### 2️⃣ URL 설정 (프로젝트 루트에서)
```bash
echo "SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL" > .env.local
```

### 3️⃣ 테스트
```bash
source .env.local
curl -X POST -H 'Content-Type: application/json' \
  -d '{"text":"🎉 설정 완료!"}' $SLACK_WEBHOOK_URL
```

---

## 📱 Hook 이벤트 설명

| Hook 이벤트 | 트리거 시점 | 알림 내용 |
|------------|-----------|---------|
| **Notification** | Claude가 알림을 보낼 때 | 입력 대기, 권한 대기 |
| **Stop** | Claude가 응답 완료 시 | 작업 완료 알림 |
| **SessionEnd** | 세션 종료 시 | 전체 통계 요약 |

---

## ⚙️ 현재 설정

### `.claude/settings.json`
```json
{
  "hooks": {
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "~/.claude/hooks/notify-permission-request.sh",
            "timeout": 10
          }
        ]
      }
    ],
    "Stop": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "~/.claude/hooks/notify-task-completion.sh",
            "timeout": 10
          }
        ]
      }
    ],
    "SessionEnd": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "~/.claude/hooks/notify-session-summary.sh",
            "timeout": 10
          }
        ]
      }
    ]
  }
}
```

### 환경 변수 우선순위
1. **프로젝트 `.env.local`** (최우선) ← 여기에 설정하세요!
2. 전역 `~/.claude/.env` (fallback)
3. 환경 변수 `$SLACK_WEBHOOK_URL`

---

## 🔧 커스터마이징

### 알림 끄기
`.claude/settings.json`에서 해당 이벤트 제거:

```json
{
  "hooks": {
    // Notification 알림 끄기
    // "Notification": [...],

    // Stop과 SessionEnd만 유지
    "Stop": [...],
    "SessionEnd": [...]
  }
}
```

### 프로젝트별 다른 채널
각 프로젝트마다 다른 `.env.local` 설정:

```bash
# 프로젝트 A의 .env.local
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/PROJECT_A/URL

# 프로젝트 B의 .env.local
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/PROJECT_B/URL
```

---

## 🆘 문제 해결

### Slack 알림이 안 와요
```bash
# 1. URL 확인
cat .env.local

# 2. 환경 변수 로드
source .env.local
echo $SLACK_WEBHOOK_URL

# 3. curl 테스트
curl -X POST -H 'Content-Type: application/json' \
  -d '{"text":"테스트"}' $SLACK_WEBHOOK_URL
```

### Hook이 실행되지 않아요
```bash
# 1. 실행 권한 확인
ls -la ~/.claude/hooks/

# 2. jq 설치 확인
which jq || brew install jq

# 3. Claude Code 디버그 모드
claude --debug
```

---

## 📚 더 알아보기

- **빠른 시작**: `.claude/QUICK_START.md`
- **Slack 설정**: `.claude/SLACK_WEBHOOK_SETUP.md`
- **완전 가이드**: `.claude/HOOKS_SETUP_COMPLETE.md`

---

## ✨ 주요 변경 사항 (참고용)

### Hook 이벤트
- ❌ ~~PermissionRequest~~ → ✅ **Notification** (알림 이벤트)
- ❌ ~~PostToolUse~~ → ✅ **Stop** (응답 완료 이벤트)
- ✅ **SessionEnd** (그대로 유지)

### 환경 변수
- ✅ **프로젝트 `.env.local`** 우선 사용 (권장)
- ✅ 전역 `~/.claude/.env` fallback
- ✅ `.gitignore`에 `.env*.local` 추가 완료

---

**🎉 이제 모바일 Slack으로 Claude Code 알림을 받을 준비가 완료되었습니다!**

**다음 단계**: `.claude/QUICK_START.md` 파일을 열고 3단계를 따라하세요! 🚀
