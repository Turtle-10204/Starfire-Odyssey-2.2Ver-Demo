// =====================================================================
// ending.js — 2-5 通關結尾（12/11，總製作人需求）
//   沙蟲被擊倒、吐出黑曜石騎士、畫面漸暗（world2_sandworm.js）→ 這裡：
//   CG 劇情（A＝擊倒巨蟲時是大艾莉亞、B＝小艾莉亞；各 30 張）→ CG30 上捲工作人員名單
//   → 「THANK YOU FOR PLAYING」從中間往左右展開、左下角浮現「3.0 COMING SOON」→ 漸暗 → 回到選擇世界的大地圖
//   劇情右上角跟序章同一組按鈕：自動 ▶／跳過本段 ▶／全部跳過 ▶▶（prologue.js 的 getStoryButtonRects 等）
//   鍵盤：任意鍵往下、A＝自動、S＝跳過本段、ESC＝全部跳過
//   圖檔：ending/a、ending/b 的 cg01～cg30.jpg（Gemini 原圖 2688×1512，Claude 縮成 1600×900）、ending/thankyou.webp（去掉透明邊）
//   劇本：總製作人的「結尾劇本A／B」，一字不改；【】外面的動作說明不顯示，對話中間較長的內心話（例如騎士的心聲）用括號顯示
// =====================================================================
const ENDING_FOLDER = "ending";
const ENDING_TYPE_MS = 38;               // 逐字出現：每個字幾毫秒（跟序章一樣）
const ENDING_XFADE_MS = 550;             // CG 換頁交叉淡入
const ENDING_CREDITS_SPEED = 0.055;      // 工作人員名單上捲速度（畫面高度／秒的比例：0.055＝每秒捲過 5.5% 的畫面高）
const ENDING_THANKS_REVEAL_MS = 2600;    // THANK YOU 從中間往兩邊展開
const ENDING_COMING_SOON_AT_MS = 3000;   // 3.0 COMING SOON 什麼時候開始浮現
const ENDING_THANKS_HOLD_MS = 9000;      // 停多久後自動漸暗（展開完按任意鍵可以提早）
const ENDING_OUT_MS = 1500;              // 最後漸暗
const ENDING_PRELOAD_AHEAD = 2;          // 12/11（GPT 複審）：CG 只預載「目前這張＋後面 2 張」，不再一次載 30 張（一張解碼後約 5.5 MiB）
// 跳過本段用的分段（從第幾張 CG 開始）
const ENDING_PARTS = [
  { name: "騎士認輸", from: 1 }, { name: "牢裡的少年", from: 7 }, { name: "萊昂的冒險", from: 13 },
  { name: "星火共鳴", from: 24 }, { name: "啟程", from: 30 }
];
const ENDING_SPEAKER_COLORS = { "艾莉亞": "#FFB86B", "萊昂": "#8FC3FF", "？？？": "#C8D0DC", "黑曜石騎士": "#C59BFF" };
// 工作人員名單（最上面是標題）。總製作人的名字改這裡
const ENDING_CREDITS = [
  ["STARFIRE ODYSSEY", "title"], ["星火奧德賽", "sub"], ["", ""],
  ["總製作人", "role"], ["沙龜", "name"], ["", ""],
  ["程式", "role"], ["Claude（Anthropic）", "name"], ["", ""],
  ["美術／CG", "role"], ["Gemini（Google）", "name"], ["", ""],
  ["程式審查", "role"], ["ChatGPT（OpenAI）", "name"], ["", ""],
  ["技術顧問／製作助理", "role"], ["DeepSeek", "name"], ["", ""],
  ["Special Thanks", "role"], ["所有遊玩的你", "name"]
];
// 每頁：{ cg, lines: [[說話的人, 台詞, 內心話=1]] }
const ENDING_SCRIPTS = {
  A: [
    { cg: 1, lines: [["旁白", "在艾莉亞擊敗巨蟲後，黑曜石騎士慢慢從巨口中爬出"]] },
    { cg: 2, lines: [["黑曜石騎士", "該死，我還在戰鬥前放了狠話呀！"], ["黑曜石騎士", "怎麼可以因為被偷襲而敗北..."]] },
    { cg: 3, lines: [["黑曜石騎士", "是你...！"], ["黑曜石騎士", "（我在被吃掉前還在對她叫囂呢，不知道她現在怎麼想的，想取我性命嗎？）", 1], ["黑曜石騎士", "哀...我認輸，要殺要剮隨便你"], ["艾莉亞", "別勉強起身，你的盔甲已經破損得很嚴重了。既然戰鬥已經結束，沒必要再為舊命令拼命。"], ["黑曜石騎士", "...！"], ["艾莉亞", "你說...要殺要剮隨便我？"], ["艾莉亞", "我才不會做這種事呢"], ["黑曜石騎士", "……或許，真正值得守護的並不是那道命令，而是妳手中的這道光。"]] },
    { cg: 4, lines: [["黑曜石騎士", "這份『冰霜卷軸』裡面標示的是下一份星火碎片的所在地，也是你們接下來要去的地方，這卷軸原本由我負責看守。現在我將它交與你，就當是償還這份人情了"]] },
    { cg: 5, lines: [["旁白", "他所拿著的卷軸表面凝結著刺骨寒霜，北境雪山的幻影與古老符文在空氣中緩緩浮現，指引著通往極北的航向。"]] },
    { cg: 6, lines: [["？？？", "喂——！等一下啊！你走之前至少把牢門鑰匙留下來再走吧？！"], ["黑曜石騎士", "哈哈哈，抓你進來的人又不是我，我哪有鑰匙啊！"], ["黑曜石騎士", "那位少女會幫助你的，我走啦"], ["黑曜石騎士", "下回，下回我一定會擊敗你的(悄悄話)"]] },
    { cg: 7, lines: [["？？？", "那…那邊那位少女請留步！妳、妳就是剛才打倒那頭巨型沙蟲的人嗎？！拜託快幫我打開這道鐵門，我已經被關在這裡好久了！"]] },
    { cg: 8, lines: [["艾莉亞", "別擔心，我這就過去！這道鎖看起來已經生鏽了，你先往後退開幾步，小心別被火花濺到！"], ["？？？", "等等，你好像..."]] },
    { cg: 9, lines: [["旁白", "艾莉亞高舉手中的星火提燈，一道熾熱的金橘光束精準擊中厚重的鐵鎖，伴隨火花與白煙，鎖芯應聲熔斷！"]] },
    { cg: 10, lines: [["？？？", "啊！！！！"], ["艾莉亞", "怎麼了？！燙到你了嗎？！"], ["？？？", "沒有燙到，可是..."]] },
    { cg: 11, lines: [["？？？", "金色的長髮、星紋白斗篷，還有那盞散發溫暖光芒的提燈……跟小時候童話故事書裡畫的『星火聖女』一模一樣！妳、妳難道就是傳說中的星火聖女嗎？！"]] },
    { cg: 12, lines: [["艾莉亞", "童話故事書……？星火聖女......？"], ["艾莉亞", "我叫艾莉亞，我自己也還不太清楚過去的事，只知道必須帶著這盞提燈前進。"], ["艾莉亞", "話說回來，一直聽你說童話書和星火，我還不知道你的名字呢！你怎麼會一個人被關在這座沙漠洞窟裡？"], ["？？？", "嘿嘿，謝謝妳救了我，艾莉亞！既然問到我的來歷，那可就說來話長了——！"]] },
    { cg: 13, lines: [["萊昂", "聽好了！我的名字叫做萊昂，是將來研究世界的學者！"]] },
    { cg: 14, lines: [["萊昂", "我是看了有關星火的故事書之後決定自己出來探險的！其內容寫著，從前有一位劍士，名為星火。"], ["艾莉亞", "那她長甚麼樣子呀？"], ["萊昂", "書裡並沒有強調她的樣子，只說她是一名女性。"], ["萊昂", "書中還說她用劍守護了地球100年的和平！不覺得很帥嗎？"], ["萊昂", "我就是受她的帥氣啟發，而才夢想成為學者的喔！"], ["萊昂", "離家前媽媽把這根家傳法杖交給我，叮囑我一個人出門在外一定要小心。雖然我天生沒有星火魔力、沒辦法發動魔法，但我還是靠著雙腳一路追蹤遺跡來到這片沙漠！"], ["艾莉亞", "沒有魔力卻能一個人橫越沙漠……好厲害，不過在野外生活應該很辛苦吧？"]] },
    { cg: 15, lines: [["萊昂", "不辛苦不辛苦！反正這根傳家法杖也放不出魔法，我就拿它來當野外求生的萬用工具——像晚上露營的時候，只要把它架在火堆上，就能一次烤好幾串肉串啦！"], ["艾莉亞", "等、等一下！那不是你媽媽託付給你的傳家寶法杖嗎？！怎麼拿來當烤肉架了？！"]] },
    { cg: 16, lines: [["萊昂", "妳不知道，這顆星象儀的金屬環縫隙拿來塞煤炭超方便的！火力集中、受熱又均勻，拿來煎帶骨肉排簡直是絕品——"], ["艾莉亞", "把煤炭塞進法杖的縫隙裡……這、這樣折騰真的沒問題嗎……"]] },
    { cg: 17, lines: [["萊昂", "而且遇到魔物時它也是超順手的鈍器！像碰到藍色史萊姆，只要雙手握緊法杖當斧頭往下一劈——『POW！』一擊就能敲暈！"], ["艾莉亞", "法杖……在沒有魔力的人手裡原來是鈍器嗎……？"]] },
    { cg: 18, lines: [["萊昂", "敲暈魔物之後還能順便生火加菜，這就是我萊昂流派的完美冒險學！"], ["艾莉亞", "雖然用法很亂來，但能把傳家寶發揮得這麼淋漓盡致，也算是另一種才能吧。"]] },
    { cg: 19, lines: [["萊昂", "原本旅途都順風順水的，直到我前幾天走進這座洞窟……結果轉角就撞見了一整排從沒見過、身著漆黑裝甲的士兵！"], ["艾莉亞", "身著漆黑裝甲的士兵……！ 會不會是剛剛那位騎士的同伴呢？"]] },
    { cg: 20, lines: [["萊昂", "我想說他們跟一般的魔物一樣，於是我就跟往常一樣拿法杖敲他們。"], ["艾莉亞", "竟然正面用法杖去敲……！那後來呢？！"]] },
    { cg: 21, lines: [["萊昂", "結果法杖直接被震開，他甚至還毫髮無傷！"], ["萊昂", "那個漆黑裝甲士兵當場氣炸、殺氣騰騰地瞪著我，嚇得我腿都軟了！"], ["艾莉亞", "噗……隨便拿法杖去敲別人的頭盔，任誰都會生氣的吧！"]] },
    { cg: 22, lines: [["萊昂", "我連逃跑的機會都沒有，就被他像拎小貓一樣單手抓著後衣領提了起來，雙腳在空中亂踢都碰不到地板……"], ["艾莉亞", "哈哈，畫面感太強烈了，完全想像得出來！"]] },
    { cg: 23, lines: [["萊昂", "最後我就『砰』一聲被順手丟進那間鐵牢裡關起來，直到今天遇見妳為止。這就是我全部的冒險經過啦！"], ["艾莉亞", "雖然過程有點波折，但你沒受傷真是太好了。"]] },
    { cg: 24, lines: [["旁白", "就在兩人交談之際，提燈中的金橘星火與萊昂手中的傳家法杖竟同時產生劇烈共鳴，兩道光旋在洞窟中交織盤旋！"], ["艾莉亞", "提燈的光……突然變得好溫暖！你的法杖也在發光？！"], ["萊昂", "咦？！這根傳家法杖從來沒有亮過，怎麼會突然有反應？！"]] },
    { cg: 25, lines: [["萊昂", "這股溫暖的能量正順著掌心流進來……原來不是我沒有魔力，而是這根法杖一直在等著與『星火』共鳴的這一刻！"]] },
    { cg: 26, lines: [["萊昂", "艾莉亞……妳身後那位銀白短髮、身披藍玫瑰鎧甲的劍士虛影是……！跟故事書裡寫的守護劍士『星火』一模一樣！妳真的是星火意志的繼承者！"], ["艾莉亞", "這股熟悉的溫暖……雖然記憶還沒完全回來，但我能感覺到，她正把守護的力量託付給我。"]] },
    { cg: 27, lines: [["艾莉亞", "他交給我的卷軸..."], ["艾莉亞", "那看來我的下一步路就是北方的極寒之境了呢..."]] },
    { cg: 28, lines: [["艾莉亞", "前方的北境之路必定充滿未知與險阻。萊昂，你願意與我同行，一起去尋找星火的真相嗎？"]] },
    { cg: 29, lines: [["萊昂", "當然願意！我的傳家法杖終於派上用場了——無論是尋找星火碎片還是野外烤肉，全都交給我吧！"], ["艾莉亞", "嘿嘿，謝謝你"], ["艾莉亞", "雖然不知道那邊的氣溫能不能生火就是了，哈哈"], ["旁白", "金橘與星藍的光粒在緊握的掌心交匯，屬於兩人的誓約於此刻正式締結。"]] },
    { cg: 30, lines: [["旁白", "幽暗的洞窟被留在了身後，熾烈的朝陽灑滿無垠沙海。在遠方北境雪山的見證下，少女與少年的『星火奧德賽』，故事還在繼續——"]] },
  ],
  B: [
    { cg: 1, lines: [["旁白", "在艾莉亞擊敗巨蟲後，黑曜石騎士慢慢從巨口中爬出。"]] },
    { cg: 2, lines: [["黑曜石騎士", "該死，我還在戰鬥前放了狠話呀！"], ["黑曜石騎士", "怎麼可以因為被偷襲而敗北……"]] },
    { cg: 3, lines: [["黑曜石騎士", "是妳……！看來你也經歷了一番苦戰啊……"], ["黑曜石騎士", "（我在被吃掉前還在對她叫囂呢，不知道她現在怎麼想的，想取我性命嗎？）", 1], ["黑曜石騎士", "唉……我認輸，要殺要剮隨便妳。"], ["艾莉亞", "別勉強起身，你的盔甲已經破損得很嚴重了。既然戰鬥已經結束，沒必要再為舊命令拼命。"], ["黑曜石騎士", "……！"], ["艾莉亞", "你說……要殺要剮隨便我？"], ["艾莉亞", "我才不會做這種事呢。"], ["黑曜石騎士", "……或許，真正值得守護的並不是那道命令，而是妳手中的這道光。"]] },
    { cg: 4, lines: [["黑曜石騎士", "這份『冰霜卷軸』裡面標示的是下一份星火碎片的所在地，也是你們接下來要去的地方，這卷軸原本由我負責看守。現在我將它交與妳，就當是償還這份人情了。"]] },
    { cg: 5, lines: [["旁白", "他所拿著的卷軸表面凝結著刺骨寒霜，北境雪山的幻影與古老符文在空氣中緩緩浮現，指引著通往極北的航向。"]] },
    { cg: 6, lines: [["？？？", "喂——！等一下啊！你走之前至少把牢門鑰匙留下來再走吧？！"], ["黑曜石騎士", "哈哈哈，抓你進來的人又不是我，我哪有鑰匙啊！"], ["黑曜石騎士", "那位少女會幫助你的，我走啦。"], ["黑曜石騎士", "下回，下回我一定會擊敗妳的（悄悄話）。"]] },
    { cg: 7, lines: [["？？？", "那……那邊那位少女請留步！妳、妳就是剛才打倒那頭巨型沙蟲的人嗎？！拜託快幫我打開這道鐵門，我已經被關在這裡好久了！"]] },
    { cg: 8, lines: [["艾莉亞", "別擔心，我這就過去！這道鎖看起來已經生鏽了，你先往後退開幾步，小心別被火花濺到！"], ["？？？", "等等，妳好像……"]] },
    { cg: 9, lines: [["旁白", "艾莉亞高舉手中的星火提燈，一道熾熱的金橘光束精準擊中厚重的鐵鎖，伴隨火花與白煙，鎖芯應聲熔斷！"]] },
    { cg: 10, lines: [["？？？", "啊！！！！"], ["艾莉亞", "怎麼了？！燙到你了嗎？！"], ["？？？", "沒有燙到，可是……"]] },
    { cg: 11, lines: [["？？？", "這股溫暖又純粹的光芒，還有這盞提燈……跟小時候故事書裡寫的『星火』傳說一模一樣！妳、妳難道就是傳說中守護星火的人嗎？！"], ["艾莉亞", "故事書……？星火……？"], ["艾莉亞", "我叫艾莉亞，我自己也還不太清楚過去的事，只知道必須帶著這盞提燈前進。"]] },
    { cg: 12, lines: [["艾莉亞", "話說回來，一直聽你說故事書和星火，我還不知道你的名字呢！你怎麼會一個人被關在這座沙漠洞窟裡？"], ["？？？", "嘿嘿，謝謝妳救了我，艾莉亞！既然問到我的來歷，那可就說來話長了——！"]] },
    { cg: 13, lines: [["萊昂", "聽好了！我的名字叫做萊昂，是將來研究世界的學者！"]] },
    { cg: 14, lines: [["萊昂", "我是看了有關星火的故事書之後決定自己出來探險的！其內容寫著，從前有一位劍士，名為星火。"], ["艾莉亞", "那她長甚麼樣子呀？"], ["萊昂", "書裡並沒有強調她的樣子，只說她是一名女性。"], ["萊昂", "書中還說她用劍守護了地球100年的和平！不覺得很帥嗎？"], ["萊昂", "我就是受她的帥氣啟發，而才夢想成為學者的喔！"], ["萊昂", "離家前媽媽把這根家傳法杖交給我，叮囑我一個人出門在外一定要小心。雖然我天生沒有星火魔力、沒辦法發動魔法，但我還是靠著雙腳一路追蹤遺跡來到這片沙漠！"], ["艾莉亞", "沒有魔力卻能一個人橫越沙漠……好厲害，不過在野外生活應該很辛苦吧？"]] },
    { cg: 15, lines: [["萊昂", "不辛苦不辛苦！反正這根傳家法杖也放不出魔法，我就拿它來當野外求生的萬用工具——像晚上露營的時候，只要把它架在火堆上，就能一次烤好幾串肉串啦！"], ["艾莉亞", "等、等一下！那不是你媽媽託付給你的傳家寶法杖嗎？！怎麼拿來當烤肉架了？！"]] },
    { cg: 16, lines: [["萊昂", "妳不知道，這顆星象儀的金屬環縫隙拿來塞煤炭超方便的！火力集中、受熱又均勻，拿來煎帶骨肉排簡直是絕品——"], ["艾莉亞", "把煤炭塞進法杖的縫隙裡……這、這樣折騰真的沒問題嗎……"]] },
    { cg: 17, lines: [["萊昂", "而且遇到魔物時它也是超順手的鈍器！像碰到藍色史萊姆，只要雙手握緊法杖當斧頭往下一劈——『POW！』一擊就能敲暈！"], ["艾莉亞", "法杖……在沒有魔力的人手裡原來是鈍器嗎……？"]] },
    { cg: 18, lines: [["萊昂", "敲暈魔物之後還能順便生火加菜，這就是我萊昂流派的完美冒險學！"], ["艾莉亞", "雖然用法很亂來，但能把傳家寶發揮得這麼淋漓盡致，也算是另一種才能吧。"]] },
    { cg: 19, lines: [["萊昂", "原本旅途都順風順水的，直到我前幾天走進這座洞窟……結果轉角就撞見了一整排從沒見過、身著漆黑裝甲的士兵！"], ["艾莉亞", "身著漆黑裝甲的士兵……！會不會是剛剛那位騎士的同伴呢？"]] },
    { cg: 20, lines: [["萊昂", "我想說他們跟一般的魔物一樣，於是我就跟往常一樣拿法杖敲他們。"], ["艾莉亞", "竟然正面用法杖去敲……！那後來呢？！"]] },
    { cg: 21, lines: [["萊昂", "結果法杖直接被震開，那個漆黑裝甲士兵當場氣炸、殺氣騰騰地瞪著我，嚇得我腿都軟了！"], ["艾莉亞", "噗……隨便拿法杖去敲別人的頭盔，任誰都會生氣的吧！"]] },
    { cg: 22, lines: [["萊昂", "我連逃跑的機會都沒有，就被他像拎小貓一樣單手抓著後衣領提了起來，雙腳在空中亂踢都碰不到地板……"], ["艾莉亞", "哈哈，畫面感太強烈了，完全想像得出來！"]] },
    { cg: 23, lines: [["萊昂", "最後我就『砰』一聲被順手丟進那間鐵牢裡關起來，直到今天遇見妳為止。這就是我全部的冒險經過啦！"], ["艾莉亞", "哈哈哈哈，真是有勞你了，真的是一路波折呢~"]] },
    { cg: 24, lines: [["旁白", "就在兩人交談之際，提燈中的金橘星火與萊昂手中的傳家法杖竟同時產生劇烈共鳴，兩道光旋在洞窟中交織盤旋！"], ["艾莉亞", "提燈的光……突然變得好溫暖！你的法杖也在發光？！"], ["萊昂", "咦？！這根傳家法杖從來沒有亮過，怎麼會突然有反應？！"]] },
    { cg: 25, lines: [["萊昂", "這股溫暖的能量正順著掌心流進來……原來不是我沒有魔力，而是這根法杖一直在等著與『星火』共鳴的這一刻！"]] },
    { cg: 26, lines: [["萊昂", "提燈的光比剛才更亮了！雖然還不知道這份力量的全貌，但它確實回應了我們兩個人！"], ["艾莉亞", "嗯！有萊昂的法杖在旁邊，提燈好像也變得更有精神了呢！"]] },
    { cg: 27, lines: [["艾莉亞", "他交給我的卷軸..."], ["艾莉亞", "那看來我的下一步路就是北方的極寒之境了呢..."]] },
    { cg: 28, lines: [["艾莉亞", "我一個人走的話...想必之後的路上危機重重，萊昂，你願意...與我同行嗎？"]] },
    { cg: 29, lines: [["萊昂", "當然願意！我的傳家法杖終於派上用場了——無論是尋找星火碎片還是野外烤肉，全都交給我吧！"], ["艾莉亞", "嘿嘿，謝謝你"], ["艾莉亞", "雖然不知道那邊的氣溫能不能生火就是了，哈哈"], ["旁白", "金橘與星藍的光粒在緊握的掌心交匯，屬於兩人的誓約於此刻正式締結。"]] },
    { cg: 30, lines: [["旁白", "幽暗的洞窟被留在了身後，熾烈的朝陽灑滿無垠沙海。在遠方北境雪山的見證下，少女與少年的『星火奧德賽』，故事還在繼續——"]] },
  ],
};

let endingState = null;
let endingImages = {};   // 網址 → { img, ok, failed }；只放目前用得到的幾張（syncEndingImages 管理）
let endingPendingVersion = null;   // 沙蟲吐出騎士時記下 A／B，等過關結算完開始結尾

function endingCgUrl(ver, n) { return `${ENDING_FOLDER}/${ver.toLowerCase()}/cg${String(n).padStart(2, "0")}.jpg`; }
function loadEndingImage(url) {
  if (endingImages[url]) return;
  let e = endingImages[url] = { img: null, ok: false, failed: false };
  try { loadImage(url, img => { e.img = img; e.ok = true; }, () => { e.failed = true; }); } catch (err) { e.failed = true; }
}
function getEndingImage(url) { let e = endingImages[url]; return (e && e.ok) ? e.img : null; }
function isEndingImageSettled(url) { let e = endingImages[url]; return !!(e && (e.ok || e.failed)); }
const ENDING_THANKS_URL = `${ENDING_FOLDER}/thankyou.webp`;
// 放掉一張：刪掉引用，並把 p5.Image 底下的畫布縮成 0×0（讓瀏覽器馬上回收解碼後的記憶體）
function releaseEndingImage(url) {
  let e = endingImages[url];
  if (e && e.img) { try { if (e.img.canvas) { e.img.canvas.width = 0; e.img.canvas.height = 0; } } catch (err) {} e.img = null; }
  delete endingImages[url];
}
// 沙蟲倒下時先載最前面幾張（照播放順序），等漸暗結束時第一張通常已經到了
function preloadEndingAssets(ver) {
  for (let n = 1; n <= 1 + ENDING_PRELOAD_AHEAD; n++) loadEndingImage(endingCgUrl(ver, n));
}
// 現在需要哪些圖：
//   劇情：目前這張、交叉淡入中的前一張、後面 ENDING_PRELOAD_AHEAD 張（照劇本順序；快到最後時包含 CG30）
//   名單（CG30）：CG30、淡入中的前一張、THANK YOU；THANK YOU：只留 THANK YOU
function getEndingNeededUrls(E) {
  let need = [], pages = ENDING_SCRIPTS[E.ver];
  if (E.phase === "THANKS") return [ENDING_THANKS_URL];
  need.push(endingCgUrl(E.ver, E.cgNow));
  if (E.cgPrev) need.push(endingCgUrl(E.ver, E.cgPrev));
  if (E.phase === "STORY") for (let k = 1; k <= ENDING_PRELOAD_AHEAD && E.page + k < pages.length; k++) need.push(endingCgUrl(E.ver, pages[E.page + k].cg));
  else need.push(ENDING_THANKS_URL);
  return need;
}
// 每格呼叫：缺的開始載、用不到的放掉
function syncEndingImages(E) {
  let need = getEndingNeededUrls(E);
  for (let u of need) loadEndingImage(u);
  for (let u in endingImages) if (need.indexOf(u) < 0) releaseEndingImage(u);
}

function startEnding(ver) {
  ver = (ver || endingPendingVersion) === "A" ? "A" : "B";
  endingPendingVersion = null;
  preloadEndingAssets(ver);
  if (typeof unlockedNewChar !== "undefined") unlockedNewChar = true;   // 萊昂加入（之後在關卡外的設定裡換角色）
  endingState = { ver, phase: "STORY", page: 0, line: 0, lineT0: millis(), cgNow: 1, cgPrev: null, cgT0: millis(), t0: millis(), waiting: true };
  gameState = "ENDING";
}
function getEndingPages() { return ENDING_SCRIPTS[endingState.ver]; }
function getEndingLine() {
  let E = endingState; if (!E) return null;
  let pg = getEndingPages()[E.page]; if (!pg) return null;
  let L = pg.lines[E.line]; return L ? { who: L[0], text: L[1], thought: !!L[2] } : null;
}
function isEndingLineTyping() {
  let L = getEndingLine(); if (!L || endingState.waiting) return false;
  return millis() - endingState.lineT0 < L.text.length * ENDING_TYPE_MS;
}
function goEndingPage(p) {
  let E = endingState, pages = getEndingPages();
  if (p >= pages.length - 1) { startEndingCredits(); return; }   // 最後一張（CG30）是工作人員名單
  E.cgPrev = E.cgNow; E.page = p; E.line = 0; E.cgNow = pages[p].cg; E.cgT0 = millis(); E.lineT0 = millis(); E.waiting = true;
}
function advanceEnding() {
  let E = endingState;
  if (!E) return;
  if (E.phase === "STORY") {
    if (E.waiting) return;
    if (isEndingLineTyping()) { E.lineT0 = millis() - 99999; return; }   // 字還在跑：先一次顯示完
    let pg = getEndingPages()[E.page];
    if (E.line < pg.lines.length - 1) { E.line++; E.lineT0 = millis(); }
    else goEndingPage(E.page + 1);
  } else if (E.phase === "THANKS") {
    let t = millis() - E.t0;
    if (t > ENDING_THANKS_REVEAL_MS + 400 && !E.outT0) E.outT0 = millis();
  }
}
function skipEndingPart() {
  let E = endingState;
  if (!E) return;
  if (E.phase !== "STORY") { skipEndingAll(); return; }
  let cg = getEndingPages()[E.page].cg, next = ENDING_PARTS.find(p => p.from > cg);
  let idx = next ? getEndingPages().findIndex(p => p.cg >= next.from) : -1;
  if (idx < 0) startEndingCredits(); else goEndingPage(idx);
}
function skipEndingAll() {
  let E = endingState;
  if (!E) return;
  if (E.phase === "STORY") startEndingCredits();
  else if (E.phase === "CREDITS") startEndingThanks();
  else if (E.phase === "THANKS" && !E.outT0) E.outT0 = millis();
}
function startEndingCredits() {
  let E = endingState, pages = getEndingPages(), last = pages[pages.length - 1];
  E.cgPrev = (E.phase === "STORY") ? E.cgNow : null;
  E.phase = "CREDITS"; E.page = pages.length - 1; E.line = 0; E.cgNow = last.cg; E.cgT0 = millis(); E.lineT0 = millis(); E.t0 = millis(); E.waiting = true;
}
function startEndingThanks() { let E = endingState; E.phase = "THANKS"; E.t0 = millis(); E.outT0 = 0; E.cgPrev = null; E.thanksWaiting = true; }
function finishEnding() {
  endingState = null;
  for (let u in endingImages) releaseEndingImage(u);   // 結尾的圖全部放掉
  endingImages = {};
  currentWorld = 2; selectedMapNode = "2-5";
  gameState = "WORLD_MAP";
}

// 輸入（input.js 呼叫）
function handleEndingKey() {
  if (gameState !== "ENDING" || !endingState) return false;
  if (keyCode === ESCAPE) { skipEndingAll(); return true; }
  if (endingState.phase === "STORY" && (key === 'a' || key === 'A')) { storyAutoPlay = !storyAutoPlay; return true; }
  if (key === 's' || key === 'S') { skipEndingPart(); return true; }
  advanceEnding(); return true;
}
function getEndingButtonRects() { return getStoryButtonRects(); }
function handleEndingPointer(px, py) {
  if (gameState !== "ENDING" || !endingState) return false;
  let E = endingState, R = getEndingButtonRects();
  if (E.phase === "STORY") {
    let hit = hitStoryButton(R, px, py);
    if (hit === "auto") { storyAutoPlay = !storyAutoPlay; return true; }
    if (hit === "part") { skipEndingPart(); return true; }
    if (hit === "all") { skipEndingAll(); return true; }
  } else if (E.phase === "CREDITS") {
    let r = R.all; if (px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h) { skipEndingAll(); return true; }
  }
  advanceEnding(); return true;
}

// ---------------------------------------------------------------------
// 繪製
// ---------------------------------------------------------------------
function drawEndingCg(n, L, alpha, t) {
  let img = getEndingImage(endingCgUrl(endingState.ver, n));
  if (!img) return false;
  let zoom = 1 + 0.045 * constrain(t / 9000, 0, 1);   // 緩慢推近（跟序章一樣）
  let w = L.w * zoom, h = L.h * zoom;
  push(); drawingContext.save();
  drawingContext.beginPath(); drawingContext.rect(L.x, L.y, L.w, L.h); drawingContext.clip();
  imageMode(CORNER); if (alpha < 1) tint(255, 255 * alpha);
  image(img, L.x - (w - L.w) / 2, L.y - (h - L.h) / 2, w, h);
  drawingContext.restore(); pop();
  return true;
}
function drawEnding() {
  let E = endingState;
  if (!E) { finishEnding(); return; }
  background(0);
  syncEndingImages(E);
  if (E.phase === "THANKS") { drawEndingThanks(E); return; }
  let L = getPrologueCgLayout();
  let url = endingCgUrl(E.ver, E.cgNow);
  if (E.waiting) {   // 這一張還沒載完：先等，台詞的計時從圖出現才開始
    if (isEndingImageSettled(url)) { E.waiting = false; E.lineT0 = millis(); E.cgT0 = millis(); if (E.phase === "CREDITS") E.t0 = millis(); }
  }
  let tNow = millis() - E.cgT0, x = constrain(tNow / ENDING_XFADE_MS, 0, 1);
  if (E.cgPrev && !E.waiting && x >= 1) E.cgPrev = null;   // 交叉淡入完成：前一張不再需要（下一格 syncEndingImages 放掉）
  let shown = false;
  if (E.cgPrev && x < 1) shown = drawEndingCg(E.cgPrev, L, 1, tNow + 9000) || shown;
  if (!E.waiting) shown = drawEndingCg(E.cgNow, L, E.cgPrev ? x : 1, tNow) || shown;
  if (E.waiting) {
    push(); fill(200, 210, 230, 160); textAlign(CENTER, CENTER); textSize(16);
    text("載入中" + ".".repeat(1 + Math.floor(millis() / 400) % 3), width / 2, L.y + L.h / 2); pop();
  } else if (!shown) {
    push(); fill(200, 210, 230, 160); textAlign(CENTER, CENTER); textSize(16); text("（CG 載入失敗）", width / 2, L.y + L.h / 2); pop();
  }
  if (!E.waiting) drawEndingDialogBand(L);
  if (E.phase === "STORY") {
    let ln = getEndingLine();
    if (ln && !E.waiting && isStoryAutoDue(E.lineT0, ln.text, ENDING_TYPE_MS)) advanceEnding();
    drawStoryButtons(getEndingButtonRects());
  } else {
    if (!E.waiting && drawEndingCredits(E, L)) startEndingThanks();
    startupButton(getEndingButtonRects().all, "跳過 ▶▶", { size: 15 });
  }
  let fin = constrain((millis() - (E.startT0 || (E.startT0 = millis()))) / 1200, 0, 1);   // 一開始從黑畫面亮起
  if (fin < 1) { push(); noStroke(); fill(0, 255 * (1 - fin)); rect(0, 0, width, height); pop(); }
}
// 下方黑邊裡的對話框（樣式跟序章一樣）
function drawEndingDialogBand(L) {
  let line = getEndingLine();
  if (!line) return;
  let E = endingState;
  let pad = Math.min(28, width * 0.04);
  let bw = Math.min(980, width - pad * 2), bx = (width - bw) / 2;
  let by = L.bandY + 10, bh = L.band - 20;
  let ts = constrain(Math.min(L.band * 0.15, width * 0.046), 14, 23);
  let n = constrain(Math.floor((millis() - E.lineT0) / ENDING_TYPE_MS), 0, line.text.length);
  if (typeof dialogVoiceTick === "function" && !line.thought) dialogVoiceTick(line.who === "？？？" ? "萊昂" : line.who, "end:" + E.ver + ":" + E.page + ":" + E.line, n, line.text);
  let isNarr = (line.who === "旁白");
  push(); textFont("sans-serif");
  textStyle(NORMAL); textSize(ts);
  let fullLines = (typeof wrapCjkLines === "function") ? wrapCjkLines(line.text, bw - 44).length : 1;
  let need = 14 + (isNarr ? ts * 0.4 : ts * 1.5) + Math.max(2, fullLines) * ts * 1.4 + 14;
  bh = Math.min(bh, Math.max(need, ts * 4.2));
  noStroke(); fill(12, 16, 30, 230); rect(bx, by, bw, bh, 12);
  stroke(255, 255, 255, 40); strokeWeight(1); noFill(); rect(bx, by, bw, bh, 12); noStroke();
  let tx = bx + 22, ty = by + 14;
  if (!isNarr) {
    textStyle(BOLD); textSize(ts * 0.85);
    let nw = textWidth(line.who) + 22;
    fill(ENDING_SPEAKER_COLORS[line.who] || "#FFFFFF"); rect(tx - 4, ty - 2, nw, ts * 1.25, 6);
    fill(20, 18, 30); textAlign(LEFT, TOP); text(line.who, tx + 7, ty + 1);
    ty += ts * 1.5;
  } else ty += ts * 0.4;
  textStyle(line.thought ? ITALIC : NORMAL); textSize(ts);
  fill(isNarr ? color(232, 217, 181) : (line.thought ? color(190, 198, 214) : color(241, 245, 249)));
  let lines = (typeof wrapCjkLines === "function") ? wrapCjkLines(line.text.slice(0, n), bw - 44) : [line.text.slice(0, n)];
  textAlign(isNarr ? CENTER : LEFT, TOP);
  let maxLines = Math.max(2, Math.floor((by + bh - 8 - ty) / (ts * 1.4)));
  lines.slice(0, maxLines).forEach((ln, i) => text(ln, isNarr ? width / 2 : tx, ty + i * ts * 1.4));
  if (E.phase === "STORY" && n >= line.text.length && (millis() % 900) < 520) { fill(255, 209, 102); textAlign(RIGHT, BOTTOM); textSize(14); text("▼", bx + bw - 14, by + bh - 8); }
  pop();
}
// CG30 中央留白處上捲工作人員名單；捲完回傳 true
function drawEndingCredits(E, L) {
  let t = (millis() - E.t0) / 1000, unit = Math.max(16, Math.min(L.h * 0.05, 30));
  let sizes = { title: unit * 1.5, sub: unit * 1.05, role: unit * 0.78, name: unit * 1.0, "": unit * 0.7 };
  let total = 0; for (let c of ENDING_CREDITS) total += sizes[c[1]] * 1.55;
  let top = L.y + L.h * 0.06, bottom = L.y + L.h * 0.8;   // 捲動區：CG 上方的天空到地平線附近
  let y0 = bottom - t * ENDING_CREDITS_SPEED * L.h;       // 第一行的位置：從捲動區下緣開始往上
  push(); drawingContext.save();
  drawingContext.beginPath(); drawingContext.rect(L.x, top, L.w, bottom - top); drawingContext.clip();
  textAlign(CENTER, TOP); textFont("serif");
  let y = y0;
  for (let c of ENDING_CREDITS) {
    let s = sizes[c[1]];
    if (c[0] && y > top - s * 2 && y < bottom + s) {
      let edge = Math.min(1, (y - top) / (L.h * 0.08), (bottom - y) / (L.h * 0.08));   // 上下兩端淡出
      textSize(s); textStyle(c[1] === "role" ? NORMAL : BOLD);
      let a = 255 * constrain(edge, 0, 1);
      fill(40, 24, 8, a * 0.55); text(c[0], width / 2 + 2, y + 2);   // 陰影
      fill(c[1] === "role" ? color(255, 230, 170, a) : color(255, 250, 235, a)); text(c[0], width / 2, y);
    }
    y += s * 1.55;
  }
  drawingContext.restore(); pop();
  return y0 + total < top - 10;
}
// THANK YOU FOR PLAYING：從中間往左右兩邊慢慢露出；之後左下角浮現 3.0 COMING SOON；最後漸暗回大地圖
function drawEndingThanks(E) {
  background("#05060C");
  if (E.thanksWaiting) {   // THANK YOU 的圖還沒載完：先等（展開的計時從圖到了才開始）
    if (!isEndingImageSettled(ENDING_THANKS_URL)) {
      push(); fill(200, 210, 230, 160); textAlign(CENTER, CENTER); textSize(16); text("載入中" + ".".repeat(1 + Math.floor(millis() / 400) % 3), width / 2, height / 2); pop();
      return;
    }
    E.thanksWaiting = false; E.t0 = millis();
  }
  let t = millis() - E.t0;
  let img = getEndingImage(`${ENDING_FOLDER}/thankyou.webp`);
  if (img) {
    let k = Math.min(width * 0.86 / img.width, height * 0.72 / img.height), w = img.width * k, h = img.height * k;
    let x = (width - w) / 2, y = (height - h) / 2 - height * 0.03;
    let p = constrain(t / ENDING_THANKS_REVEAL_MS, 0, 1), e = 1 - Math.pow(1 - p, 3);   // 先快後慢
    let half = (w / 2 + 40) * e;
    push(); drawingContext.save();
    drawingContext.beginPath(); drawingContext.rect(width / 2 - half, 0, half * 2, height); drawingContext.clip();
    imageMode(CORNER); image(img, x, y, w, h);
    drawingContext.restore();
    if (p < 1) {   // 展開的邊緣有一道光
      noStroke();
      for (let s of [-1, 1]) { let ex = width / 2 + s * half; fill(255, 230, 160, 90 * (1 - p)); rect(ex - 3, y, 6, h); }
    }
    pop();
  }
  let cs = constrain((t - ENDING_COMING_SOON_AT_MS) / 1000, 0, 1);
  if (cs > 0) {
    push(); textFont("serif"); textStyle(BOLD); textAlign(LEFT, BOTTOM);
    let s = Math.max(18, Math.min(width * 0.026, 34)), mx = Math.max(20, width * 0.035), my = Math.max(18, height * 0.05);
    drawingContext.shadowColor = `rgba(255, 190, 90, ${0.8 * cs})`; drawingContext.shadowBlur = 18;
    fill(255, 222, 150, 255 * cs); textSize(s); text("3.0 COMING SOON", mx, height - my - (1 - cs) * 10);
    pop();
  }
  if (!E.outT0 && t > ENDING_THANKS_HOLD_MS) E.outT0 = millis();
  if (E.outT0) {
    let o = constrain((millis() - E.outT0) / ENDING_OUT_MS, 0, 1);
    push(); noStroke(); fill(0, 255 * o); rect(0, 0, width, height); pop();
    if (o >= 1) finishEnding();
  }
}
