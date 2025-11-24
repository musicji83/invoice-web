# 🚀 Claude Code Slack 알림 빠른 시작 가이드

3단계만 따라하면 모바일에서 Claude Code 알림을 받을 수 있어요! 📱

---

## ✨ 1단계: Slack Webhook 생성 (5분)

### 1. Slack API 사이트 접속
👉 [https://api.slack.com/apps](https://api.slack.com/apps)

### 2. 새 앱 만들기
1. **"Create New App"** 버튼 클릭
2. **"From scratch"** 선택
3. 다음 정보 입력:
   - **App Name**: `Claude Code` (원하는 이름)
   - **Workspace**: 알림 받을 워크스페이스 선택
4. **"Create App"** 클릭

### 3. Webhook 활성화
1. 좌측 메뉴에서 **"Incoming Webhooks"** 클릭
2. 우측 상단 토글을 **"On"**으로 변경
3. 아래로 스크롤해서 **"Add New Webhook to Workspace"** 버튼 클릭
4. 알림을 받을 채널 선택 (예: `#claude-code`)
5. **"허용"** 버튼 클릭

### 4. Webhook URL 복사
생성된 URL을 복사하세요:
```
https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXX
```

⚠️ **이 URL은 비밀입니다!** 절대 공유하지 마세요!

---

## 🔧 2단계: Webhook URL 설정 (1분)

### 방법 1: 명령어로 바로 설정 (추천)

**프로젝트 루트에서** 다음 명령어 실행 (복사한 URL로 교체):

```bash
echo "SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL" > .env.local
```

### 방법 2: 파일 직접 수정

1. 프로젝트 루트의 `.env.local` 파일 열기:
   ```bash
   open .env.local
   ```

2. `YOUR_SLACK_WEBHOOK_URL_HERE` 부분을 복사한 URL로 교체:
   ```bash
   SLACK_WEBHOOK_URL=https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXX
   ```

3. 저장하고 닫기

💡 **참고**: 프로젝트별로 다른 Webhook URL을 사용할 수 있어요!

---

## 🧪 3단계: 테스트 (1분)

**프로젝트 루트에서** 터미널 명령어 실행:

```bash
# 환경 변수 로드
source .env.local

# 테스트 메시지 전송
curl -X POST \
  -H 'Content-Type: application/json' \
  -d '{"text":"🎉 Claude Code 알림 설정 완료!"}' \
  $SLACK_WEBHOOK_URL
```

**모바일 Slack 앱에서 알림이 오면 성공!** ✅

---

## 🎉 완료!

이제 Claude Code를 사용할 때마다 Slack으로 알림을 받을 수 있어요!

### 📱 어떤 알림을 받나요?

1. **🔔 입력 대기 알림 (Notification)** - Claude가 사용자 입력이나 권한을 기다릴 때
2. **✅ 작업 완료 알림 (Stop)** - Claude가 응답을 마치고 작업을 완료했을 때
3. **🏁 세션 종료 요약 (SessionEnd)** - 세션이 끝났을 때 전체 통계 요약

---

## 🆘 문제가 생겼나요?

### Slack에 알림이 안 와요
```bash
# 1. Webhook URL 확인 (프로젝트 루트에서)
cat .env.local

# 2. 환경 변수가 제대로 로드되었는지 확인
source .env.local
echo $SLACK_WEBHOOK_URL

# 3. 직접 curl로 테스트
curl -X POST \
  -H 'Content-Type: application/json' \
  -d '{"text":"테스트"}' \
  $SLACK_WEBHOOK_URL
```

### Hook이 실행되지 않아요
```bash
# 1. 실행 권한 확인
ls -la ~/.claude/hooks/

# 2. jq 설치 확인
which jq || brew install jq

# 3. Claude Code 디버그 모드로 실행
claude --debug
```

---

## 📚 더 자세한 내용은?

- **상세 설정**: `.claude/SLACK_WEBHOOK_SETUP.md`
- **설치 완료 가이드**: `.claude/HOOKS_SETUP_COMPLETE.md`

---

**💡 팁**: Slack 모바일 앱의 알림 설정을 확인하세요!

**설정 → 알림 → 채널별 알림**에서 선택한 채널의 알림이 켜져 있어야 합니다.
