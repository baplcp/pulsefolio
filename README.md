# Pulsefolio 上線說明

這個專案是純靜態網站，不需要後端，也不需要資料庫。
只要把目前資料夾內的檔案公開部署出去，別人就能直接用網址看到。

## 專案結構

- `index.html`：首頁
- `styles.css`：樣式
- `script.js`：互動邏輯
- `app-icon.svg`：網站圖示

## 本機預覽

在這個資料夾內執行：

```bash
python3 -m http.server 8000
```

然後打開：

```text
http://localhost:8000
```

## 最簡單上線方式

### 方案 1：Vercel

最適合這個專案，幾乎不用設定。

1. 把這個資料夾上傳到 GitHub repository。
2. 到 Vercel 建立帳號並連接 GitHub。
3. 選這個 repository 匯入。
4. Framework Preset 選 `Other` 或保持自動偵測。
5. Build Command 留空。
6. Output Directory 留空。
7. 按 `Deploy`。

部署完成後，Vercel 會給你一個公開網址。

### 方案 2：Netlify

1. 把這個資料夾上傳到 GitHub repository。
2. 到 Netlify 選 `Add new site`。
3. 匯入 GitHub repository。
4. Build command 留空。
5. Publish directory 設成 `/` 或留空讓它直接用根目錄。
6. 按 `Deploy site`。

### 方案 3：GitHub Pages

如果你只想免費展示，也很合適。

1. 建立 GitHub repository。
2. 把 `index.html`、`styles.css`、`script.js`、`app-icon.svg` 推上去。
3. 到 repository 的 `Settings > Pages`。
4. Source 選 `Deploy from a branch`。
5. Branch 選你的主分支，資料夾選 `/ (root)`。
6. 儲存後等待幾分鐘。

完成後網址通常會像：

```text
https://你的帳號.github.io/你的專案名/
```

## 如果你要「真的像產品一樣正式」

目前可以上線，但它還是展示型靜態網站。若你要更正式，下一步通常是：

- 把資料從寫死在 `script.js` 改成接 API
- 加登入功能
- 加資料庫儲存使用者投資資料
- 綁定自己的網域
- 接分析工具，例如 Google Analytics 或 Plausible

## 建議你現在直接走的路

如果你的目標是先讓別人看得到：

1. 先上 GitHub
2. 用 Vercel 部署
3. 拿到網址後分享

如果你的目標是讓每個人都能輸入自己的資料使用，那就不是只部署靜態頁面，還要加後端與資料庫。

## GitHub Pages 更新方式

你現在也可以直接用專案裡的：

- `一鍵更新網站.command`

使用方式：

1. 先讓我幫你改網站內容
2. 雙擊 `一鍵更新網站.command`
3. 輸入這次更新說明，例如 `修改首頁文案`
4. 等它跑完

如果電腦跳出 GitHub 登入或 token 驗證，照提示登入即可。
