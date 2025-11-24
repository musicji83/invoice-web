# 📱 Slack Webhook 설정 가이드

Claude Code에서 Slack으로 실시간 알림을 받기 위한 완벽한 설정 가이드입니다.

## 🎯 목표

1. **권한 요청 알림**: Claude Code가 파일 수정 등의 권한을 요청할 때 Slack으로 알림
2. **작업 완료 알림**: 작업이 완료되었을 때 Slack으로 요약 전송

---

## 📋 단계별 설정 가이드

### 1단계: Slack Incoming Webhook 생성

#### 1.1 Slack 워크스페이스 접속
1. 웹 브라우저에서 [Slack API](https://api.slack.com/apps) 접속
2. **"Create New App"** 클릭
3. **"From scratch"** 선택

#### 1.2 앱 생성
1. **App Name**: `Claude Code Notifications` (원하는 이름)
2. **Pick a workspace**: 알림을 받을 워크스페이스 선택
3. **"Create App"** 클릭

#### 1.3 Incoming Webhook 활성화
1. 좌측 메뉴에서 **"Incoming Webhooks"** 클릭
2. 우측 상단의 토글을 **"On"**으로 변경
3. 하단의 **"Add New Webhook to Workspace"** 클릭
4. 알림을 받을 채널 선택 (예: `#claude-code-alerts`)
5. **"허용"** 버튼 클릭

#### 1.4 Webhook URL 복사
1. 생성된 Webhook URL을 복사합니다
   ```
   https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXX
   ```
2. 이 URL은 **절대 공개하지 마세요!** (GitHub에 올리면 안 됩니다)

---

### 2단계: 환경 변수 설정

#### 2.1 .env 파일 생성
프로젝트 루트에 `.env.local` 파일을 만들어 Webhook URL을 저장합니다.

```bash
# .env.local
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

**⚠️ 중요**: `.gitignore`에 `.env*.local`이 포함되어 있는지 확인하세요!

#### 2.2 전역 설정 (선택사항)
여러 프로젝트에서 사용하려면 홈 디렉토리에 저장:

```bash
# ~/.claude/.env
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

---

### 3단계: Slack 메시지 테스트

간단한 curl 명령으로 Slack 알림이 제대로 작동하는지 테스트:

```bash
curl -X POST \
  -H 'Content-Type: application/json' \
  -d '{
    "text": "🤖 Claude Code 알림 테스트입니다!",
    "blocks": [
      {
        "type": "section",
        "text": {
          "type": "mrkdwn",
          "text": "*테스트 알림*\n이 메시지가 보인다면 설정이 성공적입니다! ✅"
        }
      }
    ]
  }' \
  https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

모바일 Slack 앱에서 알림이 와야 합니다!

---

## 📱 Slack 메시지 포맷 가이드

### 기본 메시지
```json
{
  "text": "간단한 텍스트 메시지"
}
```

### 리치 메시지 (Block Kit)
```json
{
  "text": "Fallback text for notifications",
  "blocks": [
    {
      "type": "header",
      "text": {
        "type": "plain_text",
        "text": "🤖 Claude Code 알림"
      }
    },
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": "*작업*: 파일 수정\n*파일*: `src/app/page.tsx`"
      }
    },
    {
      "type": "divider"
    },
    {
      "type": "context",
      "elements": [
        {
          "type": "mrkdwn",
          "text": "📅 2025-11-24 | ⏰ 오후 3:45"
        }
      ]
    }
  ]
}
```

### 색상 구분 (Attachments)
```json
{
  "text": "권한 요청 알림",
  "attachments": [
    {
      "color": "#FFA500",
      "text": "⚠️ Claude가 다음 작업에 대한 권한을 요청합니다",
      "fields": [
        {
          "title": "작업",
          "value": "파일 쓰기",
          "short": true
        },
        {
          "title": "파일",
          "value": "src/components/button.tsx",
          "short": true
        }
      ]
    }
  ]
}
```

**색상 코드**:
- 🟢 성공: `#36A64F`
- 🟡 경고: `#FFA500`
- 🔴 에러: `#DC3545`
- 🔵 정보: `#2196F3`

---

## 🔧 Hook 스크립트에서 사용하는 방법

### Bash 스크립트 예시
```bash
#!/bin/bash

# 환경 변수에서 Webhook URL 가져오기
SLACK_WEBHOOK_URL="${SLACK_WEBHOOK_URL:-$(grep SLACK_WEBHOOK_URL ~/.claude/.env | cut -d '=' -f2)}"

# JSON 메시지 생성
message=$(cat <<EOF
{
  "text": "🤖 Claude Code 알림",
  "blocks": [
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": "*작업이 완료되었습니다!*"
      }
    }
  ]
}
EOF
)

# Slack으로 전송
curl -X POST \
  -H 'Content-Type: application/json' \
  -d "$message" \
  "$SLACK_WEBHOOK_URL" \
  -s > /dev/null
```

### Python 스크립트 예시
```python
#!/usr/bin/env python3
import os
import json
import requests

# Webhook URL 가져오기
webhook_url = os.getenv('SLACK_WEBHOOK_URL')

# 메시지 생성
message = {
    "text": "🤖 Claude Code 알림",
    "blocks": [
        {
            "type": "section",
            "text": {
                "type": "mrkdwn",
                "text": "*작업이 완료되었습니다!*"
            }
        }
    ]
}

# Slack으로 전송
requests.post(webhook_url, json=message)
```

---

## 🔐 보안 주의사항

### ✅ 해야 할 것
- Webhook URL을 환경 변수에 저장
- `.env*.local` 파일을 `.gitignore`에 추가
- 개인 프로젝트에서만 사용

### ❌ 하지 말아야 할 것
- Webhook URL을 코드에 하드코딩
- GitHub 등 공개 저장소에 Webhook URL 업로드
- Webhook URL을 여러 사람과 공유

### 🔄 Webhook URL 재생성 (유출 시)
1. Slack API 앱 설정 페이지 이동
2. "Incoming Webhooks" 섹션
3. 기존 Webhook 삭제
4. 새 Webhook 생성

---

## 📊 알림 예시

### 권한 요청 알림
```
🔔 Claude Code 권한 요청
━━━━━━━━━━━━━━━━━━━━━
📝 작업: 파일 수정
📂 파일: src/app/page.tsx
📏 크기: 1.2 KB
━━━━━━━━━━━━━━━━━━━━━
⏰ 2025-11-24 오후 3:45
```

### 작업 완료 알림
```
✅ 작업 완료!
━━━━━━━━━━━━━━━━━━━━━
📊 요약
• 수정된 파일: 3개
• 추가된 줄: 127줄
• 삭제된 줄: 45줄
━━━━━━━━━━━━━━━━━━━━━
⏱️ 소요 시간: 2분 34초
📅 2025-11-24 오후 4:12
```

---

## 🧪 문제 해결

### 알림이 오지 않는 경우

1. **Webhook URL 확인**
   ```bash
   echo $SLACK_WEBHOOK_URL
   ```

2. **curl 테스트**
   ```bash
   curl -X POST -H 'Content-Type: application/json' \
     -d '{"text":"테스트"}' \
     $SLACK_WEBHOOK_URL
   ```

3. **Slack 앱 알림 설정 확인**
   - 모바일 앱 → 설정 → 알림
   - 채널 알림이 켜져 있는지 확인

4. **방해 금지 모드 확인**
   - Slack의 방해 금지 모드가 꺼져 있는지 확인

### 스크립트 실행 오류

1. **실행 권한 확인**
   ```bash
   chmod +x ~/.claude/hooks/your-script.sh
   ```

2. **환경 변수 로드 확인**
   ```bash
   source ~/.claude/.env
   echo $SLACK_WEBHOOK_URL
   ```

3. **스크립트 디버깅**
   ```bash
   bash -x ~/.claude/hooks/your-script.sh
   ```

---

## 📚 다음 단계

설정이 완료되었다면:
1. ✅ Hook 스크립트 작성 (`notify-permission.sh`, `notify-completion.sh`)
2. ✅ Claude Code 설정 파일 구성 (`.claude/settings.json`)
3. ✅ 실제 작업에서 테스트

---

## 🎓 학습 리소스

- [Slack Block Kit Builder](https://app.slack.com/block-kit-builder) - 메시지 디자인 도구
- [Slack API 문서](https://api.slack.com/messaging/webhooks) - Webhook 공식 문서
- [Claude Code Hooks 가이드](https://docs.anthropic.com/claude-code/hooks) - Hook 시스템 문서

---

**💡 팁**: Block Kit Builder를 사용하면 시각적으로 메시지를 디자인하고 JSON 코드를 자동 생성할 수 있어요!
