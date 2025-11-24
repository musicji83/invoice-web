#!/bin/bash

# ✅ 작업 완료 시 알림 - 도구 실행 완료 후 결과 알림
# 성공/실패 상태, 실행 시간 표시

set -euo pipefail

# 📥 Hook 입력 데이터 읽기
input=$(cat)

# 🔍 JSON에서 정보 추출
tool_name=$(echo "$input" | jq -r '.tool_name // "Unknown"')
session_id=$(echo "$input" | jq -r '.session_id // "Unknown"')
cwd=$(echo "$input" | jq -r '.cwd // "Unknown"')

# 도구 실행 결과
file_path=$(echo "$input" | jq -r '.tool_input.file_path // "N/A"')
command=$(echo "$input" | jq -r '.tool_input.command // "N/A"')
description=$(echo "$input" | jq -r '.tool_input.description // "N/A"')

# 실행 시간 (tool_result에서 추출 시도)
execution_time=$(echo "$input" | jq -r '.tool_result.execution_time // "N/A"')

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

# 🎨 도구별 아이콘 및 색상
case "$tool_name" in
  Write)
    icon="📝"
    action="파일 생성 완료"
    color="#36A64F"
    ;;
  Edit)
    icon="✏️"
    action="파일 수정 완료"
    color="#36A64F"
    ;;
  Read)
    # 읽기는 알림 건너뛰기 (너무 많음)
    exit 0
    ;;
  Bash)
    icon="💻"
    action="명령 실행 완료"
    color="#2196F3"
    ;;
  Delete)
    icon="🗑️"
    action="파일 삭제 완료"
    color="#DC3545"
    ;;
  *)
    icon="✅"
    action="작업 완료"
    color="#36A64F"
    ;;
esac

# 📊 결과 정보 생성
result_info=""
if [[ "$file_path" != "N/A" ]]; then
  result_info+="📂 *파일*: \`${file_path}\`\n"

  # 파일이 존재하면 크기 정보 추가
  if [[ -f "$file_path" ]]; then
    file_size=$(du -h "$file_path" 2>/dev/null | cut -f1 || echo "N/A")
    line_count=$(wc -l < "$file_path" 2>/dev/null | tr -d ' ' || echo "N/A")
    result_info+="📏 *크기*: ${file_size} | *줄 수*: ${line_count}\n"
  fi
fi

if [[ "$command" != "N/A" ]]; then
  if [[ ${#command} -gt 100 ]]; then
    short_cmd="${command:0:97}..."
  else
    short_cmd="$command"
  fi
  result_info+="💻 *명령*: \`${short_cmd}\`\n"
fi

if [[ "$execution_time" != "N/A" ]]; then
  result_info+="⏱️ *실행 시간*: ${execution_time}\n"
fi

# 프로젝트명 추출
project_name="${cwd##*/}"

# 📤 Slack 메시지 생성 및 전송
curl -X POST \
  -H 'Content-Type: application/json' \
  -d "{
    \"channel\": \"#claude-code\",
    \"username\": \"Claude Code Bot\",
    \"icon_emoji\": \":white_check_mark:\",
    \"text\": \"${icon} 작업 완료: ${action}\",
    \"attachments\": [
      {
        \"color\": \"${color}\",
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
        \"text\": \"${result_info}\",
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
