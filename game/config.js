/*
  おさかにゃ釣り ── 設定ファイル（素材・ルールの差し替え用）
  ------------------------------------------------------------
  ・画像を差し替えるとき：同じファイル名で上書きするか、下のパス（img）を書き換えてください。
  ・パスは game/index.html から見た位置です（"../assets/..." = リポジトリ直下の assets フォルダ）。
  ・null にした項目は、ゲーム側で描いたもの（図形・効果音）を使います。
  ・数字や文章もここだけで変えられます。index.html を触る必要はありません。
*/
window.GAME_CONFIG = {

  // 1回のプレイ時間（秒）
  playSeconds: 45,

  // 魚の大きさごとの設定（得点表の「大物・中物・小物」）
  //   points : 釣ったときの点数
  //   size   : 画面上の大きさ（画面幅に対する割合）
  //   weight : 出てきやすさ（大きいほどよく出る）
  //   window : ウキが沈んでから押せる時間（秒）。長いほどやさしい
  //   reel   : 巻く速さ
  //   depth  : いる場所の深さ [手前, 奥]（0=手前、1=いちばん奥）
  //   color  : 文字札のふちの色
  //   fight  : かかった後の抵抗（かかると ブルブルふるえて 水しぶきを上げ、左右に動きまわる。最後は必ず釣れる）
  //     every    : 「ぐいぐい！」と強く引くまでの間隔（秒）[最短, 最長]
  //     pullTime : 強く引いている時間（秒）
  //     pull     : 強く引かれたとき、沖へ戻される速さ（ボタンを押していると 3割に減る）
  //     sway     : 左右に動きまわる幅
  //     splash   : 水しぶきの多さ（1 = ふつう）
  classes: {
    big:   { label: "大物", points: 5, size: 0.26, weight: 1, window: 1.0, reel: 0.28, depth: [0.6, 1.0],  color: "#e8262b",
             fight: { every: [0.8, 1.3], pullTime: 0.8, pull: 0.20, sway: 0.13, splash: 1.5 } },
    mid:   { label: "中物", points: 3, size: 0.20, weight: 2, window: 1.2, reel: 0.36, depth: [0.35, 0.95], color: "#f0a020",
             fight: { every: [1.0, 1.6], pullTime: 0.6, pull: 0.15, sway: 0.10, splash: 1.2 } },
    small: { label: "小物", points: 1, size: 0.16, weight: 3, window: 1.4, reel: 0.45, depth: [0.25, 0.85], color: "#24a865",
             fight: { every: [1.2, 1.9], pullTime: 0.45, pull: 0.10, sway: 0.07, splash: 1 } }
  },



  // 魚（10種類）。letter はうらの文字、tagLetter は札に表示する文字（省略すると letter と同じ）
  fish: [
    { id: "maguro", name: "マグロ", letter: "お", cls: "big",   img: "../assets/fish/maguro.png" },
    { id: "same",   name: "サメ",   letter: "か", cls: "big",   img: "../assets/fish/same.png" },
    { id: "tai",    name: "タイ",   letter: "さ", cls: "mid",   img: "../assets/fish/tai.png" },
    { id: "kani",   name: "カニ",   letter: "か", cls: "mid",   img: "../assets/fish/kani.png" },
    { id: "tako",   name: "タコ",   letter: "す", cls: "mid",   img: "../assets/fish/tako.png" },
    { id: "fugu",   name: "フグ",   letter: "ざ", cls: "mid",   img: "../assets/fish/fugu.png" },
    { id: "ika",    name: "イカ",   letter: "ゃ", cls: "small", img: "../assets/fish/ika.png", tagLetter: "や" },
    { id: "aji",    name: "アジ",   letter: "に", cls: "small", img: "../assets/fish/aji.png" },
    { id: "ebi",    name: "エビ",   letter: "な", cls: "small", img: "../assets/fish/ebi.png" },
    { id: "hirame", name: "ヒラメ", letter: "か", cls: "small", img: "../assets/fish/hirame.png" }
  ],

  // ことばボーナス
  //   mode    : "cards" = 表示中のカードを完成させる / "all" = 釣った文字を貯め、登録済みの全単語を判定
  //   special : 1枚目のカードに順番に出てくる特別な言葉
  //   normal  : 2枚目・3枚目のカードに出てくる言葉。bonus を省略すると「1文字1点」
  //   ordered : 「all」で釣った順番が合うと成立する発見ボーナス
  words: {
    mode: "all",
    special: [
      { text: "すざか",     bonus: 5, kind: "local", tag: "地元ボーナス" },
      { text: "おさかにゃ", bonus: 7, kind: "title", tag: "タイトルボーナス" }
    ],
    normal: ["さかな", "おなか", "おかか", "かに", "さお", "かさ", "すな"],
    ordered: ["おに", "ささ", "おか", "かお", "なす"],
    normalTag: "ことば"
  },

  // プレイヤー（ねこ）。にゃんたの立ち絵はアニメーション素材の読み込み失敗時にも使います
  players: [
    { name: "1P", color: "#ff5c5c", img: "../assets/cats/nyanta.png" },
    { name: "2P", color: "#3399ff", img: "../assets/cats/nekosuke.png" }
  ],
  nyantaSprites: "../assets/cats/nyanta-fishing.png",
  nyantaRearSprites: "../assets/cats/nyanta-rear.png",
  nekosukeRearSprites: "../assets/cats/nekosuke-rear.webp",
  nekosukeCatchSprite: "../assets/cats/nekosuke-catch.webp",

  // そのほかの画像（null = ゲーム側で描く）
  images: {
    background: null,   // 背景画像（縦長 9:16 推奨）。null なら空と海を描く
    float: null,        // ウキの画像。null なら図形で描く
    promo: "../assets/package-components.png"  // 結果画面の商品写真
  },

  // 音量（0〜1）
  volume: 0.8,
  bgmVolume: 0.35,

  // 効果音・BGM（mp3 などのパス。null = 内蔵の音。bgm は null なら流さない）
  //   cast:投げる splash:着水 nibble:つつく bite:ウキが沈む hook:かかる reel:リールを巻く
  //   warn:引く予告 tug:強く引く mash:連打 tired:よわった catch:釣れた
  //   word:ことばボーナス special:すざか/おさかにゃ miss:失敗
  //   count:カウントダウン go:スタート tick:残り10秒 end:タイムアップ
  sounds: {
    bgm: null,
    cast: null, splash: null, nibble: null, bite: null, hook: null, reel: null,
    warn: null, tug: null, mash: null, tired: null, catch: null,
    word: null, special: null, miss: null, count: null, go: null, tick: null, end: null
  },

  // ランキング
  //   1人と2人で別集計。旧版で人数の記録がないスコアは従来の2人ランキングに表示
  //   size  : 何位まで表示するか
  //   scope : "day" = その日ごとのランキング（日付が変わるとリセット） / "all" = ずっと残す
  //   保存場所：server.py から起動したときは game/data/ranking.json（ファイル）に、
  //            そうでないとき（スマホなど）はブラウザの中に保存されます
  //   リセット：タイトル画面で R キーを3秒長押し、または URL の最後に ?reset を付けて一度開く
  //            （ファイルの場合、消す前の中身は game/data/ に「ranking-backup-日時.json」として残ります）
  ranking: { size: 5, scope: "day", title: "きょうの ランキング", ruleset: "event-words-v2" },

  // メダル：ランキングの順位にあわせて出します（1位=金、2位=銀、3位=銅）
  medals: [
    { medal: "🥇", label: "金メダル" },
    { medal: "🥈", label: "銀メダル" },
    { medal: "🥉", label: "銅メダル" }
  ],

  // ほめ言葉（ふたりの合計点がこれ以上なら）。メダルの有無に関係なく出ます
  ranks: [
    { min: 35, label: "大漁！" },
    { min: 20, label: "たくさん釣れた！" },
    { min: 0,  label: "よく がんばった！" }
  ],

  // 結果画面で会場のパネル釣りを案内する
  promotePanelFishing: true,

  // 画面の文章
  text: {
    title1: "おさかにゃ",
    title2: "釣り",
    ribbon: "無料で あそべる！",
    catch: "お魚を つって <b>ことば</b>を つくろう！",
    steps: [
      { icon: "🎣", text: "ながおしで ためて<br>はなして なげる" },
      { icon: "❗", text: "ウキが しずんだら<br>すぐ おす！" },
      { icon: "💪", text: "おしつづけて まく<br>ひかれたら ふんばれ！" }
    ],
    start: "ボタンを おして スタート！",
    retry: "ボタンで もういちど！",
    promo: "カードゲーム <b>おさかにゃ</b><br>となりのブースで<br>無料体験・販売中",
    panelPromo: "会場のパネル釣りも あそべるよ！",
    keysNote: "キーボード 1P：A / D＋スペース　2P：← →＋Enter　／　スマホ：画面の左右半分をタッチ"
  }
};
