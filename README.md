# agggaichurch-website

豐盛榮耀恩典福音AI教會（AGGG AI Church）官方網站。純靜態網頁，不需要建置工具，放上 GitHub Pages 就能運作。

- 三種語言：中文、English、日本語（右上角切換，會記住選擇；也可用 `?lang=zh`、`?lang=en`、`?lang=ja` 指定）
- 日間／夜間模式（預設跟隨系統，手動切換後會記住）
- 影片以 YouTube 內嵌播放，切換語言時會換成對應頻道的影片

## 檔案結構

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 頁面骨架 |
| `assets/css/style.css` | 版面與配色（日夜兩套顏色都在最上面的變數） |
| `assets/js/data.js` | **影片清單**與三個頻道的資料 |
| `assets/js/i18n.js` | 三種語言的介面文字 |
| `assets/js/app.js` | 語言切換、日夜模式、播放器 |

## 新增影片

打開 `assets/js/data.js`，在對應語言的陣列最上面加一行（最新的放最前面，第一部會成為首頁主打）：

```js
{ id: "YouTube影片ID", book: "rev", ch: 13, len: "3:20", title: "影片標題" },
```

- `id`：YouTube 網址 `watch?v=` 後面那一串
- `book`：`rev` 啟示錄、`mark` 馬可福音、`matt` 馬太福音、`gen` 創世記（要加新書卷，在同一個檔案的 `books` 加一筆）
- `ch`：第幾章。啟示錄的章節會自動點亮「全 22 章」進度格

## 發布到 GitHub Pages

1. 把這個資料夾的內容上傳到 `agggaichurch/agggaichurch-website` 的 `main` 分支
2. 到 repo 的 **Settings → Pages**，Source 選 **Deploy from a branch**，Branch 選 `main`、資料夾選 `/ (root)`
3. 約一分鐘後網站會出現在 `https://agggaichurch.github.io/agggaichurch-website/`

## 本機預覽

YouTube 內嵌影片需要透過 http 開啟（直接雙擊 `index.html` 影片會無法播放）。在這個資料夾執行：

```powershell
powershell -ExecutionPolicy Bypass -File .claude\serve.ps1
```

然後開啟 <http://localhost:8123/>。
