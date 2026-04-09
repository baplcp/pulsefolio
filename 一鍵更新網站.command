#!/bin/zsh

set -e

cd "$(dirname "$0")"

echo "請輸入這次更新說明，直接按 Enter 會用預設文字："
read COMMIT_MESSAGE

if [ -z "$COMMIT_MESSAGE" ]; then
  COMMIT_MESSAGE="Update site"
fi

git add .

if git diff --cached --quiet; then
  echo "沒有需要更新的變更。"
  exit 0
fi

git commit -m "$COMMIT_MESSAGE"
git push

echo ""
echo "網站更新已送出。"
echo "幾分鐘後到 GitHub Pages 網址重新整理即可看到新版本。"
