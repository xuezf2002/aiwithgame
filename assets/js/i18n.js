/* 多语言：英语 / 简体中文 / 繁體中文 / 日本語 / 한국어 / Español / Français / Deutsch */

export const LOCALES = [
  { code: 'en', name: 'English', short: 'EN', htmlLang: 'en', dateLocale: 'en-US' },
  { code: 'zh-Hans', name: '简体中文', short: '简', htmlLang: 'zh-Hans', dateLocale: 'zh-CN' },
  { code: 'zh-Hant', name: '繁體中文', short: '繁', htmlLang: 'zh-Hant', dateLocale: 'zh-TW' },
  { code: 'ja', name: '日本語', short: 'JA', htmlLang: 'ja', dateLocale: 'ja-JP' },
  { code: 'ko', name: '한국어', short: 'KO', htmlLang: 'ko', dateLocale: 'ko-KR' },
  { code: 'es', name: 'Español', short: 'ES', htmlLang: 'es', dateLocale: 'es-ES' },
  { code: 'fr', name: 'Français', short: 'FR', htmlLang: 'fr', dateLocale: 'fr-FR' },
  { code: 'de', name: 'Deutsch', short: 'DE', htmlLang: 'de', dateLocale: 'de-DE' },
];

export const FALLBACK_LOCALE = 'zh-Hans';
const STORE_KEY = 'signal-lab.locale';

const DICT = {
  en: {
    'a11y.skip': 'Skip to content',
    'a11y.menu': 'Open menu',
    'a11y.lang': 'Choose language',
    'brand.home': 'aiwithgame home',
    'nav.feed': 'Intel',
    'nav.arcade': 'Arcade',
    'nav.admin': 'Admin',
    'nav.adminCta': 'Admin / ADMIN',
    'ticker.live': 'Receiving signal',
    'ticker.arcade': 'Arcade open · play anytime',
    'cta.readIssue': 'Read this issue',
    'cta.enterArcade': 'Enter the arcade',
    'cta.allGames': 'All games',
    'cta.allIntel': 'All intel',
    'cta.play': 'Play now',
    'story.read': 'Read full story',
    'story.more': 'Read more',
    'story.featured': 'FEATURED',
    'feed.title': 'Latest intel',
    'feed.aside':
      'From model capability to real products, we keep only the fragments worth rereading. Filter by category, or just start from the top.',
    'feed.emptyTitle': 'No signals here',
    'feed.emptyText': 'Try another category, or come back a little later.',
    'feed.errorTitle': 'Could not load intel',
    'feed.errorText':
      'Open the site through a local server (not by double-clicking the HTML file), or check data/articles.json.',
    'filter.all': 'All',
    'arcade.bandTitle': 'Read too much?',
    'arcade.bandEm': 'Play a round.',
    'arcade.bandNote': 'games · no download · click and play',
    'arcade.footerNote': 'Arcade open 24 hours · inspired by the late nights AI took over',
    'arcade.prepTitle': 'The arcade is warming up',
    'arcade.prepText': 'Game data is unavailable right now.',
    'arcade.pageLede':
      'Four small games built for aiwithgame. No sign-up, no download — keyboard, mouse or touch. When reading tires you out, come flush the cache here.',
    'arcade.statGames': 'Games / TOTAL',
    'arcade.statCategories': 'Categories / TYPES',
    'arcade.statStatus': 'Status / STATUS',
    'arcade.statEntry': 'Entry / ENTRY',
    'arcade.listTitle': 'Pick a machine',
    'arcade.listAside':
      'Every game runs in your browser and keeps scores on this device. Tap a card to start.',
    'arcade.emptyTitle': 'No matching games',
    'arcade.emptyText': 'Try another category, or show all games.',
    'game.back': '← Back to arcade',
    'game.reload': 'Reload',
    'game.fullscreen': 'Fullscreen',
    'game.exit': 'Exit fullscreen',
    'game.newwindow': 'New window ↗',
    'game.free': 'No download',
    'game.about': 'About this game',
    'game.category': 'Category',
    'game.difficulty': 'Difficulty',
    'game.players': 'Players',
    'game.controls': 'Controls',
    'game.next': 'Next machine',
    'game.relatedAll': 'All games',
    'game.noEmbedTitle': 'No game URL configured',
    'game.noEmbedText': 'Add an embed path for this game in the CMS.',
    'game.notFound': 'Game not found',
    'game.missingSlug': 'Missing game id — open it from the arcade list.',
    'game.gone': 'This game may have been removed, or the link is wrong.',
    'game.loadFailed': 'Could not load game data. Please refresh later.',
    'game.unrated': 'Unrated',
    'game.defaultControls': 'Follow the in-game hints',
    'article.back': '← Back to intel',
    'article.copy': 'Copy article link',
    'article.copied': 'Link copied ✓',
    'article.copyFail': 'Copy failed — please copy the address manually',
    'article.notFound': 'Story not found',
    'article.missingSlug': 'Missing article id — open it from the home page.',
    'article.gone': 'This story may be offline, or the link is wrong.',
    'article.loadFailed': 'Could not load the article. Please refresh later.',
    'article.related': 'Keep reading',
    'article.role': 'CONTRIBUTOR / AIWITHGAME',
    'article.defaultAuthor': 'aiwithgame',
    'article.bodyNotice':
      'The {lang} translation of this story is not ready yet — showing the Simplified Chinese original.',
    'footer.navigate': 'Navigate',
    'footer.connect': 'Connect',
    'footer.admin': 'Content admin',
    'cat.models': 'Models',
    'cat.product': 'Products',
    'cat.industry': 'Industry',
    'cat.tools': 'Tools',
    'cat.research': 'Research',
    'gcat.arcade': 'Arcade',
    'gcat.puzzle': 'Puzzle',
    'gcat.action': 'Action',
    'gcat.other': 'Other',
    'diff.easy': 'Easy',
    'diff.normal': 'Medium',
    'diff.hard': 'Intense',
    'players.single': '1P',
    'players.multi': '2P',
    'meta.arcadeTitle': 'Arcade · Play Zone | aiwithgame',
    'meta.arcadeDesc': 'aiwithgame arcade: four browser games, no download, click and play.',
    'meta.articleTitle': 'Intel | aiwithgame',
  },

  'zh-Hans': {
    'a11y.skip': '跳到主要内容',
    'a11y.menu': '打开菜单',
    'a11y.lang': '选择语言',
    'brand.home': 'aiwithgame 首页',
    'nav.feed': '情报',
    'nav.arcade': '街机厅',
    'nav.admin': '后台',
    'nav.adminCta': '后台 / ADMIN',
    'ticker.live': '正在接收信号',
    'ticker.arcade': '街机厅已开放 · 随时开玩',
    'cta.readIssue': '阅读本期情报',
    'cta.enterArcade': '进入街机厅',
    'cta.allGames': '全部游戏',
    'cta.allIntel': '全部情报',
    'cta.play': '开始游戏',
    'story.read': '阅读全文',
    'story.more': '继续阅读',
    'story.featured': '主推 / FEATURED',
    'feed.title': '最新情报',
    'feed.aside': '从模型能力到真实产品，我们只保留那些值得反复阅读的片段。按分类筛选，或直接从头读起。',
    'feed.emptyTitle': '这里还没有信号',
    'feed.emptyText': '换个分类试试，或者稍后回来看看。',
    'feed.errorTitle': '情报加载失败',
    'feed.errorText':
      '请通过本地服务器打开本站（而不是直接双击 HTML 文件），或检查 data/articles.json 是否正常。',
    'filter.all': '全部',
    'arcade.bandTitle': '读累了？',
    'arcade.bandEm': '玩一把。',
    'arcade.bandNote': '款游戏 · 无需下载 · 点开即玩',
    'arcade.footerNote': '街机厅 24 小时开放 · 灵感来自那些被 AI 占据的深夜',
    'arcade.prepTitle': '街机厅正在准备中',
    'arcade.prepText': '游戏数据暂时无法加载。',
    'arcade.pageLede':
      '四款为 aiwithgame 定制的小游戏。无需注册、无需下载，键盘、鼠标或触屏都能直接开玩。读累了，就来这里清空一下缓存。',
    'arcade.statGames': '游戏总数 / GAMES',
    'arcade.statCategories': '类型 / CATEGORIES',
    'arcade.statStatus': '状态 / STATUS',
    'arcade.statEntry': '入口 / ENTRY',
    'arcade.listTitle': '选择一台机器',
    'arcade.listAside': '所有游戏都运行在浏览器中，成绩保存在你的本机。点击卡片即可开始。',
    'arcade.emptyTitle': '没有匹配的游戏',
    'arcade.emptyText': '换个分类看看，或者返回全部游戏。',
    'game.back': '← 返回街机厅',
    'game.reload': '重载',
    'game.fullscreen': '全屏',
    'game.exit': '退出全屏',
    'game.newwindow': '新窗口 ↗',
    'game.free': '无需下载',
    'game.about': 'About this game',
    'game.category': '分类',
    'game.difficulty': '难度',
    'game.players': '人数',
    'game.controls': '操作',
    'game.next': '再玩一台',
    'game.relatedAll': '全部游戏',
    'game.noEmbedTitle': '未配置游戏地址',
    'game.noEmbedText': '请在后台为这款游戏填写 embed 字段。',
    'game.notFound': '没有找到这款游戏',
    'game.missingSlug': '缺少游戏标识，请从街机厅列表进入。',
    'game.gone': '这款游戏可能已经下架，或者链接中的标识不正确。',
    'game.loadFailed': '游戏数据加载失败，请稍后刷新重试。',
    'game.unrated': '未标注',
    'game.defaultControls': '按游戏内提示操作',
    'article.back': '← 返回情报列表',
    'article.copy': '复制文章链接',
    'article.copied': '链接已复制 ✓',
    'article.copyFail': '复制失败，请手动复制地址',
    'article.notFound': '没有找到这篇情报',
    'article.missingSlug': '缺少文章标识，请从首页进入。',
    'article.gone': '这篇文章可能已经下线，或者链接中的标识不正确。',
    'article.loadFailed': '文章加载失败，请稍后刷新重试。',
    'article.related': '继续阅读',
    'article.role': 'CONTRIBUTOR / AIWITHGAME',
    'article.defaultAuthor': 'aiwithgame',
    'article.bodyNotice': '本文正文暂未提供{lang}版本，以下为简体中文原文。',
    'footer.navigate': 'Navigate',
    'footer.connect': 'Connect',
    'footer.admin': '内容后台',
    'cat.models': '模型前沿',
    'cat.product': '产品观察',
    'cat.industry': '行业动态',
    'cat.tools': '工具实测',
    'cat.research': '研究解读',
    'gcat.arcade': '街机',
    'gcat.puzzle': '益智',
    'gcat.action': '动作',
    'gcat.other': '其他',
    'diff.easy': '轻松',
    'diff.normal': '进阶',
    'diff.hard': '刺激',
    'players.single': '单人',
    'players.multi': '双人',
    'meta.arcadeTitle': '街机厅 PLAY ZONE | aiwithgame',
    'meta.arcadeDesc': 'aiwithgame街机厅：四款可以直接在浏览器里玩的小游戏，无需下载，点开即玩。',
    'meta.articleTitle': '情报 | aiwithgame',
  },

  'zh-Hant': {
    'a11y.skip': '跳到主要內容',
    'a11y.menu': '開啟選單',
    'a11y.lang': '選擇語言',
    'brand.home': 'aiwithgame 首頁',
    'nav.feed': '情報',
    'nav.arcade': '街機廳',
    'nav.admin': '後台',
    'nav.adminCta': '後台 / ADMIN',
    'ticker.live': '正在接收訊號',
    'ticker.arcade': '街機廳已開放 · 隨時開玩',
    'cta.readIssue': '閱讀本期情報',
    'cta.enterArcade': '進入街機廳',
    'cta.allGames': '全部遊戲',
    'cta.allIntel': '全部情報',
    'cta.play': '開始遊戲',
    'story.read': '閱讀全文',
    'story.more': '繼續閱讀',
    'story.featured': '主推 / FEATURED',
    'feed.title': '最新情報',
    'feed.aside': '從模型能力到真實產品，我們只保留那些值得反覆閱讀的片段。按分類篩選，或直接從頭讀起。',
    'feed.emptyTitle': '這裡還沒有訊號',
    'feed.emptyText': '換個分類試試，或者稍後回來看看。',
    'feed.errorTitle': '情報載入失敗',
    'feed.errorText':
      '請透過本機伺服器開啟本站（而不是直接雙擊 HTML 檔案），或檢查 data/articles.json 是否正常。',
    'filter.all': '全部',
    'arcade.bandTitle': '讀累了？',
    'arcade.bandEm': '玩一把。',
    'arcade.bandNote': '款遊戲 · 免下載 · 點開即玩',
    'arcade.footerNote': '街機廳 24 小時開放 · 靈感來自那些被 AI 佔據的深夜',
    'arcade.prepTitle': '街機廳正在準備中',
    'arcade.prepText': '遊戲資料暫時無法載入。',
    'arcade.pageLede':
      '四款為 aiwithgame 訂製的小遊戲。無需註冊、無需下載，鍵盤、滑鼠或觸控都能直接開玩。讀累了，就來這裡清空一下快取。',
    'arcade.statGames': '遊戲總數 / GAMES',
    'arcade.statCategories': '類型 / CATEGORIES',
    'arcade.statStatus': '狀態 / STATUS',
    'arcade.statEntry': '入口 / ENTRY',
    'arcade.listTitle': '選擇一台機器',
    'arcade.listAside': '所有遊戲都執行在瀏覽器中，成績保存在你的本機。點擊卡片即可開始。',
    'arcade.emptyTitle': '沒有符合的遊戲',
    'arcade.emptyText': '換個分類看看，或者返回全部遊戲。',
    'game.back': '← 返回街機廳',
    'game.reload': '重新載入',
    'game.fullscreen': '全螢幕',
    'game.exit': '退出全螢幕',
    'game.newwindow': '新視窗 ↗',
    'game.free': '免下載',
    'game.about': 'About this game',
    'game.category': '分類',
    'game.difficulty': '難度',
    'game.players': '人數',
    'game.controls': '操作',
    'game.next': '再玩一台',
    'game.relatedAll': '全部遊戲',
    'game.noEmbedTitle': '未設定遊戲網址',
    'game.noEmbedText': '請在後台為這款遊戲填寫 embed 欄位。',
    'game.notFound': '沒有找到這款遊戲',
    'game.missingSlug': '缺少遊戲標識，請從街機廳列表進入。',
    'game.gone': '這款遊戲可能已經下架，或者連結中的標識不正確。',
    'game.loadFailed': '遊戲資料載入失敗，請稍後重新整理。',
    'game.unrated': '未標註',
    'game.defaultControls': '依遊戲內提示操作',
    'article.back': '← 返回情報列表',
    'article.copy': '複製文章連結',
    'article.copied': '連結已複製 ✓',
    'article.copyFail': '複製失敗，請手動複製網址',
    'article.notFound': '沒有找到這篇情報',
    'article.missingSlug': '缺少文章標識，請從首頁進入。',
    'article.gone': '這篇文章可能已經下線，或者連結中的標識不正確。',
    'article.loadFailed': '文章載入失敗，請稍後重新整理。',
    'article.related': '繼續閱讀',
    'article.role': 'CONTRIBUTOR / AIWITHGAME',
    'article.defaultAuthor': 'aiwithgame',
    'article.bodyNotice': '本文正文暫未提供{lang}版本，以下為簡體中文原文。',
    'footer.navigate': 'Navigate',
    'footer.connect': 'Connect',
    'footer.admin': '內容後台',
    'cat.models': '模型前沿',
    'cat.product': '產品觀察',
    'cat.industry': '行業動態',
    'cat.tools': '工具實測',
    'cat.research': '研究解讀',
    'gcat.arcade': '街機',
    'gcat.puzzle': '益智',
    'gcat.action': '動作',
    'gcat.other': '其他',
    'diff.easy': '輕鬆',
    'diff.normal': '進階',
    'diff.hard': '刺激',
    'players.single': '單人',
    'players.multi': '雙人',
    'meta.arcadeTitle': '街機廳 PLAY ZONE | aiwithgame',
    'meta.arcadeDesc': 'aiwithgame街機廳：四款可以直接在瀏覽器裡玩的小遊戲，免下載，點開即玩。',
    'meta.articleTitle': '情報 | aiwithgame',
  },

  ja: {
    'a11y.skip': 'メインコンテンツへスキップ',
    'a11y.menu': 'メニューを開く',
    'a11y.lang': '言語を選択',
    'brand.home': 'aiwithgame ホーム',
    'nav.feed': 'インテリ',
    'nav.arcade': 'アーケード',
    'nav.admin': '管理',
    'nav.adminCta': '管理 / ADMIN',
    'ticker.live': 'シグナル受信中',
    'ticker.arcade': 'アーケード営業中 · いつでも遊べる',
    'cta.readIssue': '今回のインテリを読む',
    'cta.enterArcade': 'アーケードへ',
    'cta.allGames': 'すべてのゲーム',
    'cta.allIntel': 'すべてのインテリ',
    'cta.play': 'プレイ開始',
    'story.read': '全文を読む',
    'story.more': '続きを読む',
    'story.featured': '注目 / FEATURED',
    'feed.title': '最新インテリ',
    'feed.aside':
      'モデルの能力から実際のプロダクトまで、何度でも読み返す価値のある断片だけを残しています。カテゴリで絞り込むか、上から順にどうぞ。',
    'feed.emptyTitle': 'ここにはまだシグナルがありません',
    'feed.emptyText': '別のカテゴリを試すか、しばらくしてから戻ってきてください。',
    'feed.errorTitle': 'インテリを読み込めません',
    'feed.errorText':
      'HTML ファイルを直接開かず、ローカルサーバー経由で開くか、data/articles.json を確認してください。',
    'filter.all': 'すべて',
    'arcade.bandTitle': '読み疲れた？',
    'arcade.bandEm': '一戦どうぞ。',
    'arcade.bandNote': '本のゲーム · ダウンロード不要 · すぐ遊べる',
    'arcade.footerNote': 'アーケードは 24 時間営業 · AI に占領された深夜から生まれた',
    'arcade.prepTitle': 'アーケードを準備中',
    'arcade.prepText': 'ゲームデータを読み込めませんでした。',
    'arcade.pageLede':
      'aiwithgameのために作った小さなゲームが 4 本。登録もダウンロードも不要で、キーボード・マウス・タッチのどれでも遊べます。読み疲れたら、ここでキャッシュを空にしてください。',
    'arcade.statGames': 'ゲーム数 / GAMES',
    'arcade.statCategories': '種類 / CATEGORIES',
    'arcade.statStatus': '状態 / STATUS',
    'arcade.statEntry': '入場 / ENTRY',
    'arcade.listTitle': '台を選ぶ',
    'arcade.listAside':
      'ゲームはすべてブラウザで動作し、スコアはこの端末に保存されます。カードをタップして開始。',
    'arcade.emptyTitle': '該当するゲームがありません',
    'arcade.emptyText': '別のカテゴリを見るか、すべてのゲームに戻ってください。',
    'game.back': '← アーケードに戻る',
    'game.reload': '再読み込み',
    'game.fullscreen': '全画面',
    'game.exit': '全画面を終了',
    'game.newwindow': '新しいウィンドウ ↗',
    'game.free': 'ダウンロード不要',
    'game.about': 'このゲームについて',
    'game.category': 'カテゴリ',
    'game.difficulty': '難易度',
    'game.players': '人数',
    'game.controls': '操作',
    'game.next': '次の台へ',
    'game.relatedAll': 'すべてのゲーム',
    'game.noEmbedTitle': 'ゲームの URL が未設定です',
    'game.noEmbedText': '管理画面でこのゲームの embed を入力してください。',
    'game.notFound': 'ゲームが見つかりません',
    'game.missingSlug': 'ゲーム ID がありません。アーケード一覧から開いてください。',
    'game.gone': 'このゲームは公開終了したか、リンクが正しくありません。',
    'game.loadFailed': 'ゲームデータを読み込めませんでした。後ほど再読み込みしてください。',
    'game.unrated': '未設定',
    'game.defaultControls': 'ゲーム内のヒントに従ってください',
    'article.back': '← インテリ一覧に戻る',
    'article.copy': '記事リンクをコピー',
    'article.copied': 'リンクをコピーしました ✓',
    'article.copyFail': 'コピーに失敗しました。URL を手動でコピーしてください',
    'article.notFound': '記事が見つかりません',
    'article.missingSlug': '記事 ID がありません。ホームから開いてください。',
    'article.gone': 'この記事は公開終了したか、リンクが正しくありません。',
    'article.loadFailed': '記事を読み込めませんでした。後ほど再読み込みしてください。',
    'article.related': '続きを読む',
    'article.role': 'CONTRIBUTOR / AIWITHGAME',
    'article.defaultAuthor': 'aiwithgame',
    'article.bodyNotice':
      '本文の{lang}版はまだ用意されていません。以下は簡体字中国語の原文です。',
    'footer.navigate': 'Navigate',
    'footer.connect': 'Connect',
    'footer.admin': 'コンテンツ管理',
    'cat.models': 'モデル',
    'cat.product': 'プロダクト',
    'cat.industry': '業界',
    'cat.tools': 'ツール',
    'cat.research': '研究',
    'gcat.arcade': 'アーケード',
    'gcat.puzzle': 'パズル',
    'gcat.action': 'アクション',
    'gcat.other': 'その他',
    'diff.easy': 'やさしい',
    'diff.normal': 'ふつう',
    'diff.hard': '激しい',
    'players.single': '1人',
    'players.multi': '2人',
    'meta.arcadeTitle': 'アーケード PLAY ZONE | aiwithgame',
    'meta.arcadeDesc': 'aiwithgameのアーケード。ブラウザで動く 4 本のゲーム、ダウンロード不要です。',
    'meta.articleTitle': 'インテリ | aiwithgame',
  },

  ko: {
    'a11y.skip': '본문으로 건너뛰기',
    'a11y.menu': '메뉴 열기',
    'a11y.lang': '언어 선택',
    'brand.home': 'aiwithgame 홈',
    'nav.feed': '인텔',
    'nav.arcade': '아케이드',
    'nav.admin': '관리',
    'nav.adminCta': '관리 / ADMIN',
    'ticker.live': '신호 수신 중',
    'ticker.arcade': '아케이드 오픈 · 언제든 플레이',
    'cta.readIssue': '이번 호 읽기',
    'cta.enterArcade': '아케이드 입장',
    'cta.allGames': '전체 게임',
    'cta.allIntel': '전체 인텔',
    'cta.play': '플레이 시작',
    'story.read': '전문 읽기',
    'story.more': '계속 읽기',
    'story.featured': '추천 / FEATURED',
    'feed.title': '최신 인텔',
    'feed.aside':
      '모델 성능부터 실제 제품까지, 여러 번 읽을 가치가 있는 조각만 남깁니다. 카테고리로 걸러 보거나 위에서부터 읽어 보세요.',
    'feed.emptyTitle': '아직 신호가 없습니다',
    'feed.emptyText': '다른 카테고리를 시도하거나 잠시 후 다시 와 주세요.',
    'feed.errorTitle': '인텔을 불러오지 못했습니다',
    'feed.errorText':
      'HTML 파일을 직접 열지 말고 로컬 서버로 열거나 data/articles.json 을 확인하세요.',
    'filter.all': '전체',
    'arcade.bandTitle': '읽다 지쳤나요?',
    'arcade.bandEm': '한 판 해 보세요.',
    'arcade.bandNote': '개 게임 · 다운로드 없이 · 바로 플레이',
    'arcade.footerNote': '아케이드 24시간 오픈 · AI가 점령한 늦은 밤에서 영감을 받았습니다',
    'arcade.prepTitle': '아케이드 준비 중',
    'arcade.prepText': '게임 데이터를 불러올 수 없습니다.',
    'arcade.pageLede':
      'aiwithgame을 위해 만든 작은 게임 네 개. 가입도 다운로드도 없이 키보드, 마우스, 터치로 바로 즐길 수 있습니다. 읽다 지치면 여기서 캐시를 비우세요.',
    'arcade.statGames': '게임 수 / GAMES',
    'arcade.statCategories': '종류 / CATEGORIES',
    'arcade.statStatus': '상태 / STATUS',
    'arcade.statEntry': '입장 / ENTRY',
    'arcade.listTitle': '기기 선택',
    'arcade.listAside':
      '모든 게임은 브라우저에서 실행되며 점수는 이 기기에 저장됩니다. 카드를 눌러 시작하세요.',
    'arcade.emptyTitle': '해당하는 게임이 없습니다',
    'arcade.emptyText': '다른 카테고리를 보거나 전체 게임으로 돌아가세요.',
    'game.back': '← 아케이드로 돌아가기',
    'game.reload': '새로고침',
    'game.fullscreen': '전체 화면',
    'game.exit': '전체 화면 종료',
    'game.newwindow': '새 창 ↗',
    'game.free': '다운로드 없음',
    'game.about': '게임 소개',
    'game.category': '분류',
    'game.difficulty': '난이도',
    'game.players': '인원',
    'game.controls': '조작',
    'game.next': '다음 기기',
    'game.relatedAll': '전체 게임',
    'game.noEmbedTitle': '게임 주소가 없습니다',
    'game.noEmbedText': '관리 화면에서 이 게임의 embed를 입력하세요.',
    'game.notFound': '게임을 찾을 수 없습니다',
    'game.missingSlug': '게임 ID가 없습니다. 아케이드 목록에서 열어 주세요.',
    'game.gone': '이 게임은 내려갔거나 링크가 올바르지 않습니다.',
    'game.loadFailed': '게임 데이터를 불러오지 못했습니다. 잠시 후 새로고침해 주세요.',
    'game.unrated': '미지정',
    'game.defaultControls': '게임 안의 안내를 따르세요',
    'article.back': '← 인텔 목록으로',
    'article.copy': '기사 링크 복사',
    'article.copied': '링크를 복사했습니다 ✓',
    'article.copyFail': '복사 실패 — 주소를 직접 복사해 주세요',
    'article.notFound': '기사를 찾을 수 없습니다',
    'article.missingSlug': '기사 ID가 없습니다. 홈에서 열어 주세요.',
    'article.gone': '이 기사는 내려갔거나 링크가 올바르지 않습니다.',
    'article.loadFailed': '기사를 불러오지 못했습니다. 잠시 후 새로고침해 주세요.',
    'article.related': '계속 읽기',
    'article.role': 'CONTRIBUTOR / AIWITHGAME',
    'article.defaultAuthor': 'aiwithgame',
    'article.bodyNotice': '본문의 {lang} 번역이 아직 없습니다. 아래는 중국어 간체 원문입니다.',
    'footer.navigate': 'Navigate',
    'footer.connect': 'Connect',
    'footer.admin': '콘텐츠 관리',
    'cat.models': '모델',
    'cat.product': '제품',
    'cat.industry': '업계',
    'cat.tools': '도구',
    'cat.research': '연구',
    'gcat.arcade': '아케이드',
    'gcat.puzzle': '퍼즐',
    'gcat.action': '액션',
    'gcat.other': '기타',
    'diff.easy': '쉬움',
    'diff.normal': '보통',
    'diff.hard': '강렬',
    'players.single': '1인',
    'players.multi': '2인',
    'meta.arcadeTitle': '아케이드 PLAY ZONE | aiwithgame',
    'meta.arcadeDesc': 'aiwithgame 아케이드. 브라우저에서 바로 즐기는 게임 네 개, 다운로드 없이.',
    'meta.articleTitle': '인텔 | aiwithgame',
  },

  es: {
    'a11y.skip': 'Ir al contenido',
    'a11y.menu': 'Abrir menú',
    'a11y.lang': 'Elegir idioma',
    'brand.home': 'Inicio de aiwithgame',
    'nav.feed': 'Inteligencia',
    'nav.arcade': 'Arcade',
    'nav.admin': 'Admin',
    'nav.adminCta': 'Admin / ADMIN',
    'ticker.live': 'Recibiendo señal',
    'ticker.arcade': 'Arcade abierto · juega cuando quieras',
    'cta.readIssue': 'Leer este número',
    'cta.enterArcade': 'Entrar al arcade',
    'cta.allGames': 'Todos los juegos',
    'cta.allIntel': 'Toda la inteligencia',
    'cta.play': 'Jugar ahora',
    'story.read': 'Leer completo',
    'story.more': 'Seguir leyendo',
    'story.featured': 'DESTACADO',
    'feed.title': 'Última inteligencia',
    'feed.aside':
      'De la capacidad de los modelos a los productos reales, solo guardamos los fragmentos que merecen releerse. Filtra por categoría o empieza por arriba.',
    'feed.emptyTitle': 'Aquí no hay señales',
    'feed.emptyText': 'Prueba otra categoría o vuelve más tarde.',
    'feed.errorTitle': 'No se pudo cargar la inteligencia',
    'feed.errorText':
      'Abre el sitio con un servidor local (no haciendo doble clic en el HTML) o revisa data/articles.json.',
    'filter.all': 'Todo',
    'arcade.bandTitle': '¿Mucho leer?',
    'arcade.bandEm': 'Juega una ronda.',
    'arcade.bandNote': 'juegos · sin descargas · juega al instante',
    'arcade.footerNote': 'Arcade abierto 24 h · inspirado en las noches que ocupó la IA',
    'arcade.prepTitle': 'El arcade se está preparando',
    'arcade.prepText': 'Los datos de los juegos no están disponibles ahora.',
    'arcade.pageLede':
      'Cuatro juegos pequeños hechos para aiwithgame. Sin registro ni descargas: teclado, ratón o pantalla táctil. Cuando leer te canse, ven a vaciar la caché aquí.',
    'arcade.statGames': 'Juegos / TOTAL',
    'arcade.statCategories': 'Categorías / TIPOS',
    'arcade.statStatus': 'Estado / STATUS',
    'arcade.statEntry': 'Entrada / ENTRY',
    'arcade.listTitle': 'Elige una máquina',
    'arcade.listAside':
      'Todos los juegos corren en tu navegador y guardan la puntuación en este dispositivo. Pulsa una tarjeta para empezar.',
    'arcade.emptyTitle': 'No hay juegos que coincidan',
    'arcade.emptyText': 'Prueba otra categoría o vuelve a todos los juegos.',
    'game.back': '← Volver al arcade',
    'game.reload': 'Recargar',
    'game.fullscreen': 'Pantalla completa',
    'game.exit': 'Salir de pantalla completa',
    'game.newwindow': 'Nueva ventana ↗',
    'game.free': 'Sin descargas',
    'game.about': 'Sobre este juego',
    'game.category': 'Categoría',
    'game.difficulty': 'Dificultad',
    'game.players': 'Jugadores',
    'game.controls': 'Controles',
    'game.next': 'Siguiente máquina',
    'game.relatedAll': 'Todos los juegos',
    'game.noEmbedTitle': 'Falta la URL del juego',
    'game.noEmbedText': 'Añade el campo embed de este juego en el CMS.',
    'game.notFound': 'Juego no encontrado',
    'game.missingSlug': 'Falta el id del juego: ábrelo desde la lista del arcade.',
    'game.gone': 'Este juego puede haberse retirado o el enlace es incorrecto.',
    'game.loadFailed': 'No se pudieron cargar los datos. Recarga más tarde.',
    'game.unrated': 'Sin clasificar',
    'game.defaultControls': 'Sigue las indicaciones del juego',
    'article.back': '← Volver a la inteligencia',
    'article.copy': 'Copiar enlace del artículo',
    'article.copied': 'Enlace copiado ✓',
    'article.copyFail': 'No se pudo copiar: copia la dirección a mano',
    'article.notFound': 'Artículo no encontrado',
    'article.missingSlug': 'Falta el id del artículo: ábrelo desde la portada.',
    'article.gone': 'Este artículo puede estar fuera de línea o el enlace es incorrecto.',
    'article.loadFailed': 'No se pudo cargar el artículo. Recarga más tarde.',
    'article.related': 'Seguir leyendo',
    'article.role': 'CONTRIBUTOR / AIWITHGAME',
    'article.defaultAuthor': 'aiwithgame',
    'article.bodyNotice':
      'La versión en {lang} de este texto aún no existe: mostramos el original en chino simplificado.',
    'footer.navigate': 'Navegar',
    'footer.connect': 'Contacto',
    'footer.admin': 'Gestión de contenido',
    'cat.models': 'Modelos',
    'cat.product': 'Producto',
    'cat.industry': 'Industria',
    'cat.tools': 'Herramientas',
    'cat.research': 'Investigación',
    'gcat.arcade': 'Arcade',
    'gcat.puzzle': 'Puzle',
    'gcat.action': 'Acción',
    'gcat.other': 'Otros',
    'diff.easy': 'Fácil',
    'diff.normal': 'Medio',
    'diff.hard': 'Intenso',
    'players.single': '1P',
    'players.multi': '2P',
    'meta.arcadeTitle': 'Arcade · Play Zone | aiwithgame',
    'meta.arcadeDesc': 'Arcade de aiwithgame: cuatro juegos en el navegador, sin descargas.',
    'meta.articleTitle': 'Inteligencia | aiwithgame',
  },

  fr: {
    'a11y.skip': 'Aller au contenu',
    'a11y.menu': 'Ouvrir le menu',
    'a11y.lang': 'Choisir la langue',
    'brand.home': 'Accueil aiwithgame',
    'nav.feed': 'Intel',
    'nav.arcade': 'Arcade',
    'nav.admin': 'Admin',
    'nav.adminCta': 'Admin / ADMIN',
    'ticker.live': 'Réception du signal',
    'ticker.arcade': "L'arcade est ouverte · jouez à tout moment",
    'cta.readIssue': 'Lire ce numéro',
    'cta.enterArcade': "Entrer dans l'arcade",
    'cta.allGames': 'Tous les jeux',
    'cta.allIntel': 'Toute l’intel',
    'cta.play': 'Jouer',
    'story.read': "Lire l'article",
    'story.more': 'Continuer la lecture',
    'story.featured': 'À LA UNE',
    'feed.title': 'Dernière intel',
    'feed.aside':
      'De la capacité des modèles aux produits réels, nous ne gardons que les fragments qui méritent d’être relus. Filtrez par catégorie ou lisez depuis le début.',
    'feed.emptyTitle': 'Aucun signal ici',
    'feed.emptyText': 'Essayez une autre catégorie, ou revenez plus tard.',
    'feed.errorTitle': "Impossible de charger l'intel",
    'feed.errorText':
      'Ouvrez le site via un serveur local (pas en double-cliquant le fichier HTML) ou vérifiez data/articles.json.',
    'filter.all': 'Tout',
    'arcade.bandTitle': 'Marre de lire ?',
    'arcade.bandEm': 'Jouez une manche.',
    'arcade.bandNote': 'jeux · sans téléchargement · à jouer tout de suite',
    'arcade.footerNote': 'Arcade ouverte 24 h · inspirée par les nuits que l’IA a confisquées',
    'arcade.prepTitle': "L'arcade se prépare",
    'arcade.prepText': 'Les données des jeux sont indisponibles pour le moment.',
    'arcade.pageLede':
      "Quatre petits jeux conçus pour aiwithgame. Sans inscription ni téléchargement : clavier, souris ou tactile. Quand lire vous fatigue, venez vider le cache ici.",
    'arcade.statGames': 'Jeux / TOTAL',
    'arcade.statCategories': 'Catégories / TYPES',
    'arcade.statStatus': 'Statut / STATUS',
    'arcade.statEntry': 'Entrée / ENTRY',
    'arcade.listTitle': 'Choisissez une machine',
    'arcade.listAside':
      'Tous les jeux tournent dans votre navigateur et gardent le score sur cet appareil. Touchez une carte pour commencer.',
    'arcade.emptyTitle': 'Aucun jeu correspondant',
    'arcade.emptyText': 'Essayez une autre catégorie ou revenez à tous les jeux.',
    'game.back': "← Retour à l'arcade",
    'game.reload': 'Recharger',
    'game.fullscreen': 'Plein écran',
    'game.exit': 'Quitter le plein écran',
    'game.newwindow': 'Nouvelle fenêtre ↗',
    'game.free': 'Sans téléchargement',
    'game.about': 'À propos de ce jeu',
    'game.category': 'Catégorie',
    'game.difficulty': 'Difficulté',
    'game.players': 'Joueurs',
    'game.controls': 'Commandes',
    'game.next': 'Machine suivante',
    'game.relatedAll': 'Tous les jeux',
    'game.noEmbedTitle': 'Aucune URL de jeu configurée',
    'game.noEmbedText': 'Renseignez le champ embed de ce jeu dans le CMS.',
    'game.notFound': 'Jeu introuvable',
    'game.missingSlug': "Id du jeu manquant : ouvrez-le depuis la liste de l'arcade.",
    'game.gone': 'Ce jeu a peut-être été retiré, ou le lien est incorrect.',
    'game.loadFailed': 'Impossible de charger les données. Rechargez plus tard.',
    'game.unrated': 'Non renseigné',
    'game.defaultControls': 'Suivez les indications du jeu',
    'article.back': "← Retour à l'intel",
    'article.copy': "Copier le lien de l'article",
    'article.copied': 'Lien copié ✓',
    'article.copyFail': "Échec de la copie — copiez l'adresse manuellement",
    'article.notFound': 'Article introuvable',
    'article.missingSlug': "Id de l'article manquant : ouvrez-le depuis l'accueil.",
    'article.gone': 'Cet article est peut-être hors ligne, ou le lien est incorrect.',
    'article.loadFailed': "Impossible de charger l'article. Rechargez plus tard.",
    'article.related': 'Continuer la lecture',
    'article.role': 'CONTRIBUTOR / AIWITHGAME',
    'article.defaultAuthor': 'aiwithgame',
    'article.bodyNotice':
      "La version {lang} de ce texte n'est pas encore disponible — voici l'original en chinois simplifié.",
    'footer.navigate': 'Naviguer',
    'footer.connect': 'Contact',
    'footer.admin': 'Gestion du contenu',
    'cat.models': 'Modèles',
    'cat.product': 'Produit',
    'cat.industry': 'Secteur',
    'cat.tools': 'Outils',
    'cat.research': 'Recherche',
    'gcat.arcade': 'Arcade',
    'gcat.puzzle': 'Réflexion',
    'gcat.action': 'Action',
    'gcat.other': 'Autres',
    'diff.easy': 'Facile',
    'diff.normal': 'Moyen',
    'diff.hard': 'Intense',
    'players.single': '1J',
    'players.multi': '2J',
    'meta.arcadeTitle': 'Arcade · Play Zone | aiwithgame',
    'meta.arcadeDesc': "L'arcade de aiwithgame : quatre jeux dans le navigateur, sans téléchargement.",
    'meta.articleTitle': 'Intel | aiwithgame',
  },

  de: {
    'a11y.skip': 'Zum Inhalt springen',
    'a11y.menu': 'Menü öffnen',
    'a11y.lang': 'Sprache wählen',
    'brand.home': 'aiwithgame Startseite',
    'nav.feed': 'Intel',
    'nav.arcade': 'Arcade',
    'nav.admin': 'Admin',
    'nav.adminCta': 'Admin / ADMIN',
    'ticker.live': 'Signal wird empfangen',
    'ticker.arcade': 'Arcade geöffnet · jederzeit spielen',
    'cta.readIssue': 'Diese Ausgabe lesen',
    'cta.enterArcade': 'Zur Arcade',
    'cta.allGames': 'Alle Spiele',
    'cta.allIntel': 'Alle Intel',
    'cta.play': 'Jetzt spielen',
    'story.read': 'Ganzen Beitrag lesen',
    'story.more': 'Weiterlesen',
    'story.featured': 'EMPFOHLEN',
    'feed.title': 'Neueste Intel',
    'feed.aside':
      'Von Modellfähigkeiten bis zu echten Produkten behalten wir nur die Fragmente, die man mehrfach lesen will. Nach Kategorie filtern oder einfach oben anfangen.',
    'feed.emptyTitle': 'Hier gibt es noch keine Signale',
    'feed.emptyText': 'Versuchen Sie eine andere Kategorie oder schauen Sie später wieder vorbei.',
    'feed.errorTitle': 'Intel konnte nicht geladen werden',
    'feed.errorText':
      'Öffnen Sie die Seite über einen lokalen Server (nicht per Doppelklick auf die HTML-Datei) oder prüfen Sie data/articles.json.',
    'filter.all': 'Alle',
    'arcade.bandTitle': 'Zu viel gelesen?',
    'arcade.bandEm': 'Spiel eine Runde.',
    'arcade.bandNote': 'Spiele · kein Download · sofort spielbar',
    'arcade.footerNote': 'Arcade 24 Stunden offen · inspiriert von den Nächten, die KI übernommen hat',
    'arcade.prepTitle': 'Die Arcade wird vorbereitet',
    'arcade.prepText': 'Spieldaten sind derzeit nicht verfügbar.',
    'arcade.pageLede':
      'Vier kleine Spiele für aiwithgame. Ohne Anmeldung, ohne Download – Tastatur, Maus oder Touch. Wenn das Lesen müde macht, leeren Sie hier den Cache.',
    'arcade.statGames': 'Spiele / TOTAL',
    'arcade.statCategories': 'Kategorien / TYPEN',
    'arcade.statStatus': 'Status / STATUS',
    'arcade.statEntry': 'Eintritt / ENTRY',
    'arcade.listTitle': 'Automaten wählen',
    'arcade.listAside':
      'Alle Spiele laufen im Browser und speichern den Punktestand auf diesem Gerät. Karte antippen und loslegen.',
    'arcade.emptyTitle': 'Keine passenden Spiele',
    'arcade.emptyText': 'Andere Kategorie ansehen oder zu allen Spielen zurückkehren.',
    'game.back': '← Zurück zur Arcade',
    'game.reload': 'Neu laden',
    'game.fullscreen': 'Vollbild',
    'game.exit': 'Vollbild beenden',
    'game.newwindow': 'Neues Fenster ↗',
    'game.free': 'Kein Download',
    'game.about': 'Über dieses Spiel',
    'game.category': 'Kategorie',
    'game.difficulty': 'Schwierigkeit',
    'game.players': 'Spieler',
    'game.controls': 'Steuerung',
    'game.next': 'Nächster Automat',
    'game.relatedAll': 'Alle Spiele',
    'game.noEmbedTitle': 'Keine Spiel-URL hinterlegt',
    'game.noEmbedText': 'Bitte im CMS das Feld „embed" für dieses Spiel ausfüllen.',
    'game.notFound': 'Spiel nicht gefunden',
    'game.missingSlug': 'Spiel-ID fehlt – bitte über die Arcade-Liste öffnen.',
    'game.gone': 'Dieses Spiel wurde vielleicht entfernt oder der Link ist falsch.',
    'game.loadFailed': 'Spieldaten konnten nicht geladen werden. Bitte später neu laden.',
    'game.unrated': 'Nicht angegeben',
    'game.defaultControls': 'Den Hinweisen im Spiel folgen',
    'article.back': '← Zurück zu Intel',
    'article.copy': 'Artikel-Link kopieren',
    'article.copied': 'Link kopiert ✓',
    'article.copyFail': 'Kopieren fehlgeschlagen – bitte Adresse manuell kopieren',
    'article.notFound': 'Beitrag nicht gefunden',
    'article.missingSlug': 'Artikel-ID fehlt – bitte über die Startseite öffnen.',
    'article.gone': 'Dieser Beitrag ist vielleicht offline oder der Link ist falsch.',
    'article.loadFailed': 'Beitrag konnte nicht geladen werden. Bitte später neu laden.',
    'article.related': 'Weiterlesen',
    'article.role': 'CONTRIBUTOR / AIWITHGAME',
    'article.defaultAuthor': 'aiwithgame',
    'article.bodyNotice':
      'Die {lang}-Fassung dieses Textes fehlt noch – hier das Original in vereinfachtem Chinesisch.',
    'footer.navigate': 'Navigation',
    'footer.connect': 'Kontakt',
    'footer.admin': 'Inhaltsverwaltung',
    'cat.models': 'Modelle',
    'cat.product': 'Produkt',
    'cat.industry': 'Branche',
    'cat.tools': 'Werkzeuge',
    'cat.research': 'Forschung',
    'gcat.arcade': 'Arcade',
    'gcat.puzzle': 'Denkspiel',
    'gcat.action': 'Action',
    'gcat.other': 'Andere',
    'diff.easy': 'Leicht',
    'diff.normal': 'Mittel',
    'diff.hard': 'Intensiv',
    'players.single': '1P',
    'players.multi': '2P',
    'meta.arcadeTitle': 'Arcade · Play Zone | aiwithgame',
    'meta.arcadeDesc': 'Die Arcade von aiwithgame: vier Spiele im Browser, ohne Download.',
    'meta.articleTitle': 'Intel | aiwithgame',
  },
};

let locale = FALLBACK_LOCALE;
const listeners = new Set();

export function normalizeLocale(input) {
  const raw = String(input || '').trim().toLowerCase().replace(/_/g, '-');
  if (!raw) return '';
  if (raw === 'zh' || raw === 'zh-cn' || raw === 'zh-sg' || raw === 'zh-hans') return 'zh-Hans';
  if (raw === 'zh-tw' || raw === 'zh-hk' || raw === 'zh-mo' || raw === 'zh-hant') return 'zh-Hant';
  const base = raw.split('-')[0];
  const hit = LOCALES.find((item) => item.code.toLowerCase() === raw || item.code.toLowerCase() === base);
  return hit ? hit.code : '';
}

function detectLocale() {
  const fromQuery = normalizeLocale(new URLSearchParams(window.location.search).get('lang'));
  if (fromQuery) return fromQuery;

  try {
    const saved = normalizeLocale(localStorage.getItem(STORE_KEY));
    if (saved) return saved;
  } catch {
    /* localStorage unavailable */
  }

  const tags =
    Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];

  for (const tag of tags) {
    const hit = normalizeLocale(tag);
    if (hit) return hit;
  }
  return 'en';
}

export function getLocale() {
  return locale;
}

export function localeMeta(code = locale) {
  return LOCALES.find((item) => item.code === code) || LOCALES[0];
}

export function localeName(code = locale) {
  return localeMeta(code).name;
}

export function t(key, vars) {
  const table = DICT[locale] || {};
  let value = table[key];
  if (value === undefined) value = DICT.en[key];
  if (value === undefined) value = DICT[FALLBACK_LOCALE][key];
  if (value === undefined) return key;
  if (!vars) return value;
  return String(value).replace(/\{(\w+)\}/g, (match, name) =>
    vars[name] === undefined ? match : String(vars[name]),
  );
}

/** 取多语言字段当前语言的值；纯字符串原样返回 */
export function pick(value, code = locale) {
  if (value === null || value === undefined) return '';
  if (typeof value !== 'object' || Array.isArray(value)) return value;
  const hit = value[code] ?? value[FALLBACK_LOCALE] ?? value.en;
  return hit === undefined ? '' : hit;
}

export function hasLocale(value, code = locale) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  return Boolean(String(value[code] || '').trim());
}

/** 带命名空间的标签翻译，例如 label('cat', 'models') */
export function label(prefix, key) {
  if (!key) return '';
  const full = `${prefix}.${key}`;
  const value = t(full);
  return value === full ? String(key) : value;
}

export function onLocaleChange(handler) {
  listeners.add(handler);
  return () => listeners.delete(handler);
}

function applySwitcherState(host) {
  const code = host.querySelector('[data-lang-code]');
  if (code) code.textContent = localeMeta().short;
  const toggle = host.querySelector('[data-lang-toggle]');
  if (toggle) toggle.setAttribute('aria-label', t('a11y.lang'));
  host.querySelectorAll('[data-lang-option]').forEach((option) => {
    option.setAttribute('aria-selected', String(option.dataset.langOption === locale));
    option.classList.toggle('is-active', option.dataset.langOption === locale);
  });
}

export function setLocale(code, { skipUrl = false } = {}) {
  const next = normalizeLocale(code) || FALLBACK_LOCALE;
  locale = next;
  try {
    localStorage.setItem(STORE_KEY, next);
  } catch {
    /* localStorage unavailable */
  }
  document.documentElement.lang = localeMeta().htmlLang;

  if (!skipUrl) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url);
    } catch {
      /* ignore */
    }
  }

  document.querySelectorAll('[data-lang-switch]').forEach(applySwitcherState);
  listeners.forEach((handler) => handler(next));
}

function closeMenu(host) {
  const menu = host.querySelector('[data-lang-menu]');
  const toggle = host.querySelector('[data-lang-toggle]');
  if (menu) menu.hidden = true;
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

export function mountLangSwitcher(root = document) {
  root.querySelectorAll('[data-lang-switch]').forEach((host) => {
    if (host.dataset.ready === 'true') {
      applySwitcherState(host);
      return;
    }
    host.dataset.ready = 'true';

    host.innerHTML = `
      <button class="lang-toggle" type="button" data-lang-toggle aria-expanded="false" aria-haspopup="listbox">
        <svg class="lang-globe" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6.2"></circle>
          <path d="M1.8 8h12.4M8 1.8c1.9 1.8 2.6 3.9 2.6 6.2S9.9 12.4 8 14.2C6.1 12.4 5.4 10.3 5.4 8S6.1 3.6 8 1.8Z"></path>
        </svg>
        <span class="lang-code" data-lang-code>${localeMeta().short}</span>
      </button>
      <ul class="lang-menu" data-lang-menu role="listbox" hidden>
        ${LOCALES.map(
          (item) => `
          <li role="none">
            <button type="button" role="option" data-lang-option="${item.code}" aria-selected="false">
              <span>${item.name}</span><em>${item.short}</em>
            </button>
          </li>`,
        ).join('')}
      </ul>`;

    const toggle = host.querySelector('[data-lang-toggle]');
    const menu = host.querySelector('[data-lang-menu]');

    toggle?.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = toggle.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('[data-lang-switch]').forEach(closeMenu);
      toggle.setAttribute('aria-expanded', String(!open));
      if (menu) menu.hidden = open;
    });

    menu?.addEventListener('click', (event) => {
      const option = event.target.closest('[data-lang-option]');
      if (!option) return;
      setLocale(option.dataset.langOption);
      closeMenu(host);
    });

    applySwitcherState(host);
  });
}

if (!window.__signalLabLangBound) {
  window.__signalLabLangBound = true;
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-lang-switch]')) return;
    document.querySelectorAll('[data-lang-switch]').forEach(closeMenu);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('[data-lang-switch]').forEach(closeMenu);
  });
}

/** 应用 HTML 上标记的静态文案 */
export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (!key) return;
    const value = t(key);
    if (value && value !== key) node.textContent = value;
  });

  root.querySelectorAll('[data-i18n-aria]').forEach((node) => {
    const key = node.dataset.i18nAria;
    if (!key) return;
    const value = t(key);
    if (value && value !== key) node.setAttribute('aria-label', value);
  });
}

export function initI18n() {
  locale = detectLocale();
  document.documentElement.lang = localeMeta().htmlLang;
  applyI18n(document);
  mountLangSwitcher(document);
  return locale;
}