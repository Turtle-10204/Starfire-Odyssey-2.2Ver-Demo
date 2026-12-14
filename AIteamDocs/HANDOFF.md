# Starfire Odyssey

使用 **p5.js** 製作的 2D
橫向捲軸平台跳躍網頁遊戲，支援電腦鍵盤與手機／平板觸控。

## 專案狀態

-   目前基準版本：**2.11（拆檔版）**；下一個開發目標：**2.2**。
-   2.11 是「純拆檔」版本：由 2.1 的 `sketch.js`（約 6,916 行）依功能拆成 19 個檔案，**邏輯未改動**。使用者已實機測試，回報功能保留、無新增 Bug（測試裝置與瀏覽器待補充）。
-   2.1 玩家測試回報：第一關、死亡／復活、手機操作均正常。此為使用者回報，不代表所有關卡與裝置都已測試。
-   2.1 單檔版倉庫僅供歷史對照，不再修改。
-   未經最新程式碼或實機驗證的資訊，一律標示「待確認」。

## 技術概況

-   使用 p5.js；純前端，沒有 npm、打包工具或 ES Modules。
-   JavaScript 透過 `index.html` 的 `<script>`
    依序載入，共用全域作用域。
-   可直接用瀏覽器開啟 `index.html`；若圖片載入失敗，改用本機伺服器。
-   文字與註解以繁體中文為主。

## 遊戲內容

  --------------------------------------------------------------------------------------------------
  世界                    關卡                          說明
  ----------------------- ----------------------------- --------------------------------------------
  World 1 草原            1-1 草原起點、1-2             1-4 為魔王關，通關後轉場前往世界 2
                          地下洞穴（含水管入口）、1-3   
                          黃昏浮島、1-4 熔岩魔王城      

  World 2 沙漠            2-0 岔路、2-SHOP 補給屋、2-1  2-4
                          黃沙綠洲、2-2 無盡流沙海、2-3 解鎖後，魔王關節點會由「2-4」改名為「2-5」
                          太陽神殿、2-4                 
                          幽暗古礦坑（隱藏路線）、2-5   
                          沙暴巨蟲巢穴                  
  --------------------------------------------------------------------------------------------------

道具：超級蘑菇、火焰花、羽翼披風、疾風加速菇、仙人掌刺甲菇、時光沙漏菇、無敵星星、1UP。擊敗沙暴巨蟲可解鎖第二位角色「沙漠遊俠」。

## 原創世界觀名詞對照（2026-12-05 定稿，玩家看得到的文字一律使用右欄）

為符合競賽規程第十條（不得使用未經授權素材），遊戲內顯示文字已全面改用原創名詞。程式內部的變數與種類名稱（例如 `goomba`、`mushroom`）玩家看不到，維持不變，以免影響存檔與編輯器。

| 舊稱／程式內部 | 遊戲內名稱 |
|---|---|
| 主角 | 星火使者・艾莉亞（Aria） |
| 第二角色（沙漠遊俠，2-5 救出、按 C 切換） | 星跡學者・萊昂（Leon） |
| 大金幣 Star Coin | 星火碎片（Starfire Shards） |
| 超級蘑菇 `mushroom` | 星火餘燼（Star Ember） |
| 火焰花 `fire` | 星火聖焰（Sacred Starflame） |
| 羽翼披風 `feather` | 星翼披風（Starwing Cape） |
| 疾風加速菇 `speed` | 疾風星屑（Gale Stardust） |
| 仙人掌刺甲菇 `cactus` | 砂岩棘晶（Sandstone Spine Crystal） |
| 時光沙漏菇 `chrono` | 時之沙漏（Hourglass of Eternity） |
| 無敵星星 `star` | 星耀護符（Star Aegis） |
| 1UP 綠蘑菇 | 生命星露 1UP |
| 1-4 熔岩魔王城／魔王 | 星蝕先鋒要塞／星海先鋒將領（外觀：履帶重甲指揮官，`enemy_art.js`） |
| 栗寶寶 `goomba` | 蝕影小妖（Eclipse Imp，暫定名） |
| 綠龜 `koopa`／龜殼 `shell` | 晶殼甲蟲（Crystal Beetle，暫定名）／晶殼 |
| 飛天紅龜 `parakoopa` | 飛翼晶甲蟲（Winged Crystal Beetle，暫定名） |
| ? 磚／空磚 | 星火匣／熄滅的星火匣（`scene_art.js`） |
| 磚塊 | 星岩磚（洞窟關卡為藍色版） |
| 水管 | 星脈導管 |
| 金幣 | 星火幣 |
| 1-4 斧頭 | 星核開關 |
| 奇諾比奧帳篷（2-SHOP） | 旅商帳篷 |
| AXE CLEAR! ／ BOSS DEFEATED! ／ ALL COURSES CLEAR! | CORE RESTORED! ／ COMMANDER DEFEATED! ／ STARFIRE VICTORY! |

開場故事 5 幕在 `ui_startup.js` 的 `INTRO_STORY_PAGES`。

## 操作

  功能                 電腦           手機
  -------------------- -------------- --------------------
  移動                 方向鍵／A、D   虛擬方向鍵
  跳躍                 空白鍵／W／↑   JUMP
  蹲下                 ↓／S           ▼
  射擊                 F              FIRE
  加速／時間領域開關   Ctrl／Shift    DASH（點一下鎖定）
  空投備用道具         B              點上方道具框
  插火把（僅 2-4）     E 或 T         點火把框
  切換角色（解鎖後）   C              ---
  返回大地圖           M              右上角「地圖」
  設定                 O              右上角「設定」
  大地圖道具箱         I              Items 按鈕

其他按鍵（如 1、2、U、P、R）請查看 `keyPressed()`；用途待確認。

## 檔案結構（2.11 拆檔版）

```
index.html            依序載入所有腳本（載入順序很重要）
style.css  jsconfig.json
libraries/            p5.min.js、p5.sound.min.js
action/  new/         舊角色精靈圖（新圖沒載入時的退路）與特效素材；special_effects/ 的 muzzle_flash.png、hit_effect.png 是 12/6 總製作人提供的新特效
characters/           原創角色精靈圖：aria_small（艾莉雅小）、aria_big（艾莉雅覺醒）、leon（萊昂），每個動作一張橫條圖；Gemini 繪製、Claude 統一比例與切格
ui_art/               標題 logo（logo.png）與數字字型（digits.png：0～9、-、+ 共 12 格同寬）；道具圖 item_*.png（星火碎片＋藍色收集過版、星火餘燼、星火聖焰、星翼披風、疾風星屑）；總製作人 12/6 提供，Claude 重新去背
AIteamDocs/           團隊文件（README、PROJECT_CONTEXT、GAME_DESIGN、BUG_TRACKER、CHANGELOG、AI_TEAM_RULES、HANDOFF）
world_maps.js         世界 2 關卡地圖生成器
config.js             常數：影格數、碰撞盒、TILE_SIZE、道具圖鑑文字（POWERUP_GUIDE_DB）
state.js              核心共用狀態（主角物理、遊戲流程、實體陣列、計時器）
assets.js             圖片載入、精靈圖量測、材質包（preload、measureSpriteMetrics、buildTexturePack）
audio.js              8-bit 音效與 BGM（initAudioEngine、playTone、playSFX、updateBGM）
maps_world1.js        世界 1 地圖字串、flagCol、loadLevelMap
level_tiles.js        碰撞、磚塊、水管、旗桿、移動平台、地圖繪製（checkCollision、drawMap 等）
entities.js           敵人、道具、金幣、浮動文字（攻擊效果集中判定 getEnemyHitResponse）
miniboss_knight.js    黑曜石騎士（小魔王）：三招、喘息時才能踩傷、小魔王房門 J、星火大碎片獎勵、血條
mimic_cactus.js       擬態仙人掌 mimiccactus：偽裝成地圖仙人掌、玩家走過才現身、每 2 秒射追蹤刺針（前 3 格追蹤）、離開 12 格縮回
bomb_beetle.js        炸彈甲蟲 bombbeetle：巡邏、被玩家的光照到就預警衝刺、撞牆／撞人／被打中爆炸（4×4 去角 12 格、炸磚塊）
sandstorm.js          沙暴系統：關卡設定 hasSandstorm／sandstormWind，平靜 8 秒 → 預警 1.5 秒 → 沙暴 5 秒，推主角與飛行物、沙霧與飛沙
prologue_script.js    序章劇本：每段的 CG 編號與台詞（想改台詞直接改這個檔）
prologue.js           序章狀態機（開新遊戲時播）：開場 → 星夜家園（可操作）→ 長椅對話 → 前傳回憶 → 侵略爆發 → 深林逃亡（可操作、追兵）→ 密室覺醒 → 標題 logo → 1-1
prologue_music.js     序章配樂：6 首 8-bit 合成；prologue/music/<名稱>.mp3 放了檔案就改播檔案
dialog_voice.js       對話說話聲（像 Undertale 的嗶嗶聲）：每個角色一種聲音，序章、騎士、飛船結尾對話共用
level_music.js        關卡、大地圖、標題配樂（18 首）＋過關／死掉／Game Over 短樂句，8-bit 合成；music/<名稱>.mp3＋清單 LEVEL_MUSIC_FILES 就改播檔案
music/                關卡配樂音樂檔資料夾（目前只有說明檔）
level_backdrops.js    關卡三層背景圖（遠景／中景／近景）：視差、翻轉拼接、對齊地面、加霧調色；清單 LEVEL_BACKDROPS_READY 裡的關卡才換圖
backdrops/            關卡背景圖：每關一個資料夾（far.jpg、mid.webp、near.webp），共 11 組
sandworm/             2-5 沙暴巨蟲新造型：頭 4 張、盾 4 張、身體 2 張、尾巴、背鰭（world2_sandworm.js 讀）
ending/               結尾素材：a/、b/ 各 30 張 CG（cg01～cg30.jpg，1600×900）、thankyou.webp（ending.js 讀）
prologue/             序章素材：cg/（23 張 CG）、bg/（兩個可操作段落各 3 層背景）、sprites/（奶奶坐姿、追兵影魂與影獵犬）、music/（放音樂檔換掉合成配樂）
mine_lights.js        2-4 礦坑光源：岩漿（相連一段合成一個光）、火球、爆炸會在暗幕上發光；炸彈甲蟲不算光源
airship_level.js      騎士飛船關（內部 1-5，大地圖在 1-2 與 1-3 之間）：地圖、甲板畫法、打倒騎士後的爆炸＋對話＋白畫面、大地圖飛船降落與跳下飛船
maps_test.js          測試地圖 2-test（大地圖第二大關正下方獨立節點，點擊進入；替換 MAP_2_test 與 LEVEL_ENEMIES["2-test"] 即可更新）
enemy_art.js          原創敵人外觀（星蝕軍團）：蝕影小妖、晶殼甲蟲、飛翼晶甲蟲、晶殼、星海先鋒將領（履帶）、星蝕火球；換圖接口
character_sprites.js  角色精靈圖載入與比例統一；缺的動作暫時用其他動作代替（艾莉雅小：蹲下、蹲走、前跳、死亡；萊昂：前跳、死亡）
worldmap_art.js       大地圖美術（像素風）：世界 1 草原→峽谷浮島→星蝕要塞；世界 2 沙漠捲軸地圖（寬 2.4 個畫面，鏡頭跟著主角捲動）
scene_art.js          原創場景外觀：星火匣（? 磚）、星岩磚（磚塊，含洞窟版）、星脈導管（水管）、星火幣（金幣）、星核開關（1-4 斧頭）
player.js             受傷／死亡、時光倒流、火球、仙人掌飛針
boss_castle.js        1-4 魔王城：火棒、魔王、斧頭、橋崩塌
world2_miner.js       2-4 礦坑：頭燈、火把、黑暗遮罩、補給室狀態（saved2_4MainState）
world2_sandworm.js    2-5 沙暴巨蟲 BOSS；擊倒後吐出黑曜石騎士的過場（12/11 起取代舊的救出萊昂過場）
ending.js             2-5 通關結尾：CG 劇情 A（大艾莉亞）／B（小艾莉亞）各 30 張、CG30 上捲工作人員名單、THANK YOU 從中間展開＋3.0 COMING SOON、回大地圖（台詞、名單直接改這個檔）
world2_atmosphere.js  世界 2 背景與地標
ui_hud.js             HUD、角色頭像、道具圖示
ui_modals.js          彈窗：首次道具說明、設定（含回主選單）、離開確認、沙漠補給屋、ESC 回主選單／退出遊戲確認、圖鑑（星火碎片收集＋道具圖鑑）
ui_screens.js         裝置選擇、關卡開場、Game Over
ui_startup.js         啟動流程：開場故事（可跳過）→ 標題 logo → 標題演示 → 存檔選擇（INTRO_STORY_PAGES 放開場文案）
ui_worldmap.js        大地圖節點（mapNodesData）、繪製、游標、進入關卡；角色沿道路走到關卡（走路動畫、轉向、腳後粉塵）
input.js              鍵盤、觸控、虛擬按鍵、點擊分派（keyPressed、handlePointerTap）
save_system.js        3 槽存檔（localStorage）：讀寫、自動存檔、存檔摘要（存檔選擇畫面在 ui_startup.js）
level_flow.js         startLevel、exitToWorldMapRestoreEntry
sketch.js             p5 入口：setup() 與 draw() 主迴圈（draw 約 1,260 行）
```

### 載入順序（index.html 已排好）

`world_maps.js` → `config.js` → `state.js` → `assets.js` → `character_sprites.js` → `audio.js` → `maps_world1.js` → `maps_test.js` → 玩法模組（`level_tiles`、`entities`、`player`、`boss_castle`、`world2_*`）→ UI 與輸入（`ui_*`；`worldmap_art.js` 在 `ui_worldmap.js` 之前；`input.js`）→ `save_system.js` → `level_flow.js` → **`sketch.js`（永遠最後）**。

函式可跨檔案互相呼叫（執行期才解析）；順序只影響檔案最上層 `let`／`const` 的初始化。新增檔案時要同步更新 `index.html` 與本節。

### 高風險共用區

`state.js`、`config.js`、`sketch.js` 的 `draw()`、`level_tiles.js` 的 `checkCollision()`（只回傳有無碰撞，不分方向，沒有單向平台概念）、`input.js` 的 `handlePointerTap()`／`keyPressed()`、`index.html`。修改前須先經審查。

> 行號：2.11 各檔案的行號與 2.1 單檔版不同，文件中不再記載行號，請以檔名＋函式名稱定位。

## 架構重點

-   共用全域作用域，沒有類別或模組封裝。
-   關卡識別用 `currentWorld`（1／2）與 `currentLevel`（1～5）。不可只用
    `currentLevel === 4` 判斷世界 1 魔王城或世界 2 礦坑，兩邊都是 4。
-   地圖是字串陣列，每個字元代表一種磚塊或物件，字元意義要查 `level_tiles.js` 的 `drawMap()`
    與 `checkCollision()`。
-   精靈圖是每個動作一張橫向影格條，影格數定義在 `config.js` 的
    `*_FRAME_COUNT`，換圖時要同步確認。
-   大地圖節點資料在 `mapNodesData`，節點含
    `unlocked`、`cleared`、`nextNormal`、`nextSecret`、`neighbors`。
-   解鎖的新角色「沙漠遊俠」目前是程式繪製（非精靈圖），由
    `activeCharacterId` 切換。

### gameState 狀態機

目前出現的狀態：

`INTRO_ANIM`（開機第一站）、`TITLE_DEMO`、`DEVICE_SELECT`、`SAVE_SELECT`、`WORLD_MAP`、`LEVEL_INTRO`、`PLAYING`、`ITEM_GUIDE`、`TRANSFORM_FREEZE`、`FLAG_SLIDE`、`WALK_TO_CASTLE`、`ENTERING_PIPE`、`ENTERING_SUPPLY_PIPE`、`EXITING_SUPPLY_PIPE`、`ENTERING_QUICKSAND`、`BOSS_DEFEAT_CUTSCENE`、`ALL_CLEAR`、`GAME_OVER`。

啟動流程：`INTRO_ANIM` → `TITLE_DEMO` → `DEVICE_SELECT` → `SAVE_SELECT` → `WORLD_MAP`，除了 `DEVICE_SELECT`（仍在 `ui_screens.js`）以外，啟動畫面都在 `ui_startup.js`，由 `drawStartupScreens()`、`handleStartupKey()`、`handleStartupPointer()` 三個函式接入 `draw()` 與輸入。

新增或修改狀態時，必須檢查 `draw()` 內所有相關判斷，以及
`keyPressed()`、`handlePointerTap()` 的按鍵與點擊分派。

## 已知問題（Claude 於 2.11 靜態確認程式碼存在，尚未實機重現）

詳細記錄見 `BUG_TRACKER.md`。修改前仍須重新檢查最新程式碼並嘗試重現。

1.  **補給室返回可能當機**：`sketch.js` 的 `draw()` 在 `ENTERING_SUPPLY_PIPE` 處理把 `saved2_4MainState` 存成 `{map, x, y}`；`EXITING_SUPPLY_PIPE` 處理卻讀 `.mapStrings`、`.platformSpawns`、`.enemySpawns`。`level_flow.js` 的 `startLevel` 存的才是完整格式。可能導致 `loadLevelMap(undefined)`。
2.  **BGM 與部分地磚／材質只看 `currentLevel === 4`**：`audio.js`（`updateBGM`）、`level_tiles.js`（`drawMap`）。（魔王與火棒在 `startLevel` 會重設，影響較小。）
3.  `sketch.js` 的 `draw()` 內 `isExitingPipe` 處理出現兩段；另有一段使用不存在的 `"PIPE_ENTER"`／`"PIPE_EXIT"`，實際狀態是 `ENTERING_PIPE`。
4.  `sketch.js` 的 `FLAG_SLIDE` 區塊中 `let flagCol` 遮蔽 `maps_world1.js` 的全域 `flagCol`。
5.  `ui_hud.js` 的電腦版底部提示 `1-${currentLevel}` 寫死世界 1，世界 2 會顯示錯誤。

## 開發與測試守則

完整規則見 `AI_TEAM_RULES.md`，以下為摘要：

-   不要改成 `import`／`export` 或加入打包工具，除非整個專案明確決定遷移。
-   不要隨意重新命名全域函式或變數；改名前先全專案搜尋。
-   `preload()`、`setup()`、`draw()` 只能各定義一次。
-   新增全域變數：單一模組用的放該檔開頭，跨模組共用的放 `state.js`，常數放 `config.js`。
-   交付方式：檔案不大時交付整個檔案；較大的檔案（例如 `sketch.js`）交付整個函式的替換版本，並標明檔名與函式名稱。
-   同一時間只有一個 AI 修改同一個檔案；每次修改都要在 `HANDOFF.md` 留下交接摘要。
-   修改後依範圍做回歸測試；至少保留開始畫面、大地圖、1-1、道具、通關、1-2 水管、手機虛擬按鍵、世界 2 補給屋與 2-4 水管。
-   iOS Safari 音訊需要使用者互動後才能啟動（見 `initAudioEngine`）。
-   完成後更新 `CHANGELOG.md`、`BUG_TRACKER.md`。

## 交接紀錄：2026-12-14 鏡頭精修（高塔頂端鏡頭衝出地圖頂端）

-   基準版本：GitHub `main` `dd01742`（2026-12-14 16:55 Update world_maps.js），`git ls-remote` 於 2026-12-14 17:29（台北時間）確認。
-   修改檔案：只有 `sketch.js`（鏡頭三個函式），沒有新增 JS 檔、沒有動關卡地圖、碰撞、角色物理或跳躍參數。
-   現象（總製作人實機錄影 16-28-43 約 0:53、16-32-25 約 0:39～0:47）：2-2 站上約 12 格高的高塔、2-5 站上約 16 格高的高柱後，鏡頭衝到地圖頂端上面很高的地方（只剩背景天空），離開塔頂踏上平台後也沒收回。
-   原因：12/12 的「鏡頭可不可以高過地圖頂端」規則用「落腳處比站過的地面高幾格」判斷；但塔頂很寬、或周圍是階梯時，塔頂本身會被判成「地面」（`cameraGroundCache.ref` 變成塔頂、`standH`＝0），規則就以為人還在地面附近，整段放行。
-   修正：
    -   `getCameraGroundTopY(col, span)`：多一個可選參數 `span`（預設照舊 `CAMERA_GROUND_SPAN`＝6）。
    -   `updateCameraGroundRef()`：站在地面更新 `ref` 時，順便記下 `refAboveBase`＝這塊地面比「左右各 `CAMERA_BASE_SPAN`（24）欄地面的中位數」高幾格。
    -   `updateCameraPosition()`：判斷高度時改用 `standH + refAboveBase`。一般地面 `refAboveBase`＝0，行為跟原本完全一樣。
    -   換地圖（換關、死亡重生、進出密室）時 `cameraGroundCache` 整個重建，`refAboveBase` 自然清掉。
-   刻意保留（總製作人設計決策）：角色跳到畫面上方暫時出畫面不修；平地兩格地板構圖不變；從地面起跳的鏡頭不變；鏡頭最高照舊到地圖頂端。
-   受影響範圍（程式掃描）：世界一 1-1～1-4、2-4 沒有任何地面會被判成高塔；2-1 只有 1 欄剛好 4 格（不收回）；只有 2-2、2-3、2-5 的高塔／高柱頂端會改變。
-   測試（12/14 第一包）：新增 `camera_tower_test.py`（6/6）；重跑 `camera_ground`（10/10）、`camera_ceiling`（6/6）、`fixes_1211`（5/5）、`sandworm`（15/15）、`airship`（34/34）、`final_cleanup`（7/7）。靜態：`node --check sketch.js` 通過。實機：尚未。
-   未修（記錄備查）：下墜預看（`camLead`）重生時不歸零（約半秒內自然消失）；炸彈甲蟲炸掉磚塊後地面高度表不重算（只影響連到地面的磚塊，罕見）。

## 交接紀錄：2026-12-14 鏡頭精修（二）流沙瀑布

-   基準版本：GitHub `main` `ce2be93`（2026-12-14 17:40 Update sketch.js，已含上一包的高塔修正），`git ls-remote` 於 2026-12-14 17:49（台北時間）確認。
-   注意：上一包的 `HANDOFF.md` 沒有上傳，這份已包含上一包的交接紀錄。
-   修改檔案：只有 `sketch.js` 的 `cameraCanGoAboveMapTop()`（1 行邏輯＋註解）。
-   現象（總製作人實機截圖）：2-2 流沙瀑布（地圖最上面一排就是流沙 `Q`，往下流）旁的台子上，鏡頭高過地圖頂端，瀑布上端在半空中斷掉。
-   原因：「畫面裡最上面一排有實心方塊就不准高過地圖頂端」只看會擋人的方塊；流沙 `Q` 不擋人，所以沒算到。
-   修正：最上面一排有流沙 `Q` 也算。全部地圖只有 2-2 的最上面一排有 `Q`（兩道瀑布，第 49～53 欄、第 143～144 欄），其他關卡不受影響。
-   測試：`camera_tower_test.py` 加 K6（7/7）；重跑 `camera_ground`（10/10）、`camera_ceiling`（6/6）、`fixes_1211`（5/5）、`sandworm`（15/15）、`final_cleanup`（7/7）。舊版跑 K6：瀑布旁台子鏡頭高出地圖頂端約 7 格（失敗，確認重現）。靜態：`node --check sketch.js` 通過。實機：尚未。

## 交接紀錄：2026-12-14 鏡頭精修（三）基準地面：土丘不凸出、站越高畫面不會越低

-   基準版本：GitHub `main` `23ef516`（2026-12-14 17:54，已含前兩包），`git ls-remote` 於 2026-12-14 18:26（台北時間）確認。
-   修改檔案：只有 `sketch.js` 的鏡頭部分（`updateCameraGroundRef()`、`getCameraGroundCap()`、`updateCameraPosition()`，以及常數）。
-   現象（總製作人實機截圖）：
    1.  2-2 站上約 4 格高的階梯土丘頂端，畫面整個往上凸出去。
    2.  1-1 站上水管 → 高處磚塊、1-1 終點前大階梯 → 磚塊：站越高，畫面反而越低（地板露出越多）。
-   原因：
    1.  站在地面時，鏡頭以「腳下這塊地面」露出兩格地板；土丘、階梯頂、高塔頂都算地面，所以鏡頭跟著往上。
    2.  12/12 晚的規則「落腳處越高，鏡頭越往地圖頂端收回」：1-1 這種比畫面矮的地圖，一般站姿本來就高過地圖頂端，收回就是往下。
-   修正（總製作人 12/14 決定，取代 12/12 晚的收回規則）：
    -   新增「基準地面」＝站在地面時，左右各 `CAMERA_BASE_SPAN`（24）欄地面高度的中位數（存在 `cameraGroundCache.base`）。
    -   `getCameraGroundCap()`：站過的地面比基準地面高時，照基準地面算；比基準地面低時照舊（往下走、掉坑照樣跟）。
    -   `updateCameraPosition()`：鏡頭最高停在「地圖頂端」和「基準地面露出兩格地板的位置」兩者較高的那個；刪掉 12/12 晚的收回（`CAMERA_ABOVE_TOP_FULL／NONE`、`standH`＋`refAboveBase` 判斷），上一包的 `refAboveBase` 也一併拿掉。
    -   流沙瀑布、天花板規則（`cameraCanGoAboveMapTop()`）不變。
-   刻意保留：角色跳到畫面上方暫時出畫面不修；一般地面兩格地板不變；從地面起跳的鏡頭不變；往下走、掉坑鏡頭照樣往下跟。
-   需求變更造成的測試修改：`camera_ground_test.py` 的 G9 原本要求「站越高越往地圖頂端收回」，改成「站多高都停在站在地面時的位置」（差異見 `camera_ground_test.diff`）。
-   測試：`camera_tower_test.py` 改寫為 8 項（8/8；舊版跑 K5「站越高畫面越低」失敗、確認重現）；`camera_ground`（10/10，G9 已依新需求修改）、`camera_ceiling`（6/6）、`fixes_1211`（5/5）、`sandworm`（15/15）、`airship`（34/34）、`final_cleanup`（7/7）。靜態：`node --check sketch.js` 通過。實機：尚未。

## 交接紀錄：2026-12-14 鏡頭精修（四）流沙池裡一沉一跳鏡頭上下晃

-   基準版本：GitHub `main` `d225e99`（2026-12-14 18:32，已含前三包），`git ls-remote` 於 2026-12-14 19:04（台北時間）確認。
-   修改檔案：只有 `sketch.js` 的 `getCameraGroundCap()`。
-   現象（總製作人實機錄影 18-35-07）：2-2 高塔右邊的流沙池裡一沉一跳，鏡頭跟著上下晃約 2 格。
-   原因：流沙不算地面，沉下去時被當成「往下走、掉坑」，鏡頭照 12/12 的規則加速往下跟（1.6 倍）；跳起來又拉回去，每跳一次晃一次。此問題在前三包之前就存在，不是前幾包造成的。
-   修正：腳在流沙池裡（不含從地圖頂端流下來的流沙瀑布）時，以流沙表面當地面：不算「往下走」，鏡頭照「露出兩格」停在流沙表面，並把流沙表面記成站過的地面（跳起來還沒落回去時也照這個高度）。
-   測試：`camera_tower_test.py` 加 K8（9/9；舊版跑 K8 鏡頭晃 96px，失敗、確認重現）；`camera_ground`（10/10）、`camera_ceiling`（6/6）、`fixes_1211`（5/5）、`sandworm`（15/15）、`airship`（34/34）、`final_cleanup`（7/7）。靜態：`node --check sketch.js` 通過。實機：尚未。
