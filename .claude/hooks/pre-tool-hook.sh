#!/bin/bash

# 🔔 권한 요청 시 알림 - 권한이 필요한 도구 사용 시 Slack 알림 발송
# 도구명, 파라미터, 프로젝트 경로 포함

set -euo pipefail

# 📥 Hook 입력 데이터 읽기
input=$(cat)

# 🔍 JSON에서 정보 추출
tool_name=$(echo "$input" | jq -r '.tool_name // "Unknown"')
session_id=$(echo "$input" | jq -r '.session_id // "Unknown"')
cwd=$(echo "$input" | jq -r '.cwd // "Unknown"')
hook_event=$(echo "$input" | jq -r '.hook_event_name // "Unknown"')

# 도구별 파라미터 추출
file_path=$(echo "$input" | jq -r '.tool_input.file_path // "N/A"')
command=$(echo "$input" | jq -r '.tool_input.command // "N/A"')
description=$(echo "$input" | jq -r '.tool_input.description // "N/A"')

# 📦 Slack Webhook URL 가져오기
if [[ -z "${SLACK_WEBHOOK_URL:-}" ]]; then
  if [[ -f "$cwd/.env" ]]; then
    SLACK_WEBHOOK_URL=$(grep -E "^SLACK_WEBHOOK_URL=" "$cwd/.env" | cut -d '=' -f2-)
  elif [[ -f "$cwd/.env.local" ]]; then
    SLACK_WEBHOOK_URL=$(grep -E "^SLACK_WEBHOOK_URL=" "$cwd/.env.local" | cut -d '=' -f2-)
  fi
fi

# Webhook URL이 없으면 종료
if [[ -z "${SLACK_WEBHOOK_URL:-}" ]] || [[ ! "$SLACK_WEBHOOK_URL" =~ ^https://hooks\.slack\.com/ ]]; then
  exit 0
fi

# ⏰ 현재 시간
timestamp=$(date '+%Y-%m-%d %H:%M:%S')

# 🎨 도구별 아이콘
case "$tool_name" in
  Write) icon="📝" action="파일 생성" ;;
  Edit) icon="✏️" action="파일 수정" ;;
  Read) icon="📖" action="파일 읽기" ;;
  Bash) icon="💻" action="명령 실행" ;;
  Delete) icon="🗑️" action="파일 삭제" ;;
  *) icon="🔧" action="도구 사용" ;;
esac

# 📊 파라미터 정보 생성
params_info=""
if [[ "$file_path" != "N/A" ]]; then
  params_info+="📂 *파일*: \`${file_path}\`\n"
fi
if [[ "$command" != "N/A" ]]; then
  # 명령어가 너무 길면 자르기
  if [[ ${#command} -gt 100 ]]; then
    short_cmd="${command:0:97}..."
  else
    short_cmd="$command"
  fi
  params_info+="💻 *명령*: \`${short_cmd}\`\n"
fi
if [[ "$description" != "N/A" ]]; then
  params_info+="📝 *설명*: ${description}\n"
fi

# 프로젝트명 추출
project_name="${cwd##*/}"

# 📤 Slack 메시지 생성 및 전송
curl -X POST \
  -H 'Content-Type: application/json' \
  -d "{
    \"channel\": \"#claude-code\",
    \"username\": \"Claude Code Bot\",
    \"icon_emoji\": \":robot_face:\",
    \"text\": \"${icon} 권한 요청: ${action}\",
    \"attachments\": [
      {
        \"color\": \"#FFA500\",
        \"fields\": [
          {
            \"title\": \"도구\",
            \"value\": \"${tool_name}\",
            \"short\": true
          },
          {
            \"title\": \"프로젝트\",
            \"value\": \"${project_name}\",
            \"short\": true
          }
        ],
        \"text\": \"${params_info}\",
        \"footer\": \"Claude Code Hook\",
        \"footer_icon\": \"https://avatars.githubusercontent.com/u/33428738\",
        \"ts\": $(date +%s)
      }
    ]
  }" \
  "$SLACK_WEBHOOK_URL" \
  --silent \
  --output /dev/null \
  --max-time 5

exit 0
