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
  //   thrash : true だと、巻いている途中で暴れる（はなさないと糸が切れる）
  //   depth  : いる場所の深さ [手前, 奥]（0=手前、1=いちばん奥）
  //   color  : 文字札のふちの色
  classes: {
    big:   { label: "大物", points: 5, size: 0.26, weight: 1, window: 1.0, reel: 0.35, thrash: true,  depth: [0.6, 1.0],  color: "#e8262b" },
    mid:   { label: "中物", points: 3, size: 0.20, weight: 2, window: 1.2, reel: 0.45, thrash: false, depth: [0.35, 0.95], color: "#f0a020" },
    small: { label: "小物", points: 1, size: 0.16, weight: 3, window: 1.4, reel: 0.55, thrash: false, depth: [0.25, 0.85], color: "#24a865" }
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
  //   special : 1枚目のカードに順番に出てくる特別な言葉
  //   normal  : 2枚目・3枚目のカードに出てくる言葉。bonus を省略すると「1文字1点」
  words: {
    special: [
      { text: "すざか",     bonus: 5, kind: "local", tag: "地元ボーナス" },
      { text: "おさかにゃ", bonus: 7, kind: "title", tag: "タイトルボーナス" }
    ],
    normal: ["さかな", "おなか", "おかか", "なにか", "かに", "さお", "かさ", "なす", "おに", "すな", "なか", "おか", "かな"],
    normalTag: "ことば"
  },

  // プレイヤー（ねこ）。img を差し替えるとボートに乗るねこが変わります
  players: [
    { name: "1P", color: "#3399ff", img: "../assets/cats/nyanta.png" },
    { name: "2P", color: "#ff5c5c", img: "../assets/cats/nekosuke.png" }
  ],

  // そのほかの画像（null = ゲーム側で描く）
  images: {
    background: null,   // 背景画像（縦長 9:16 推奨）。null なら空と海を描く
    boat: null,         // ボート画像。null なら図形で描く
    float: null,        // ウキの画像。null なら図形で描く
    promo: "../assets/package-components.png"  // 結果画面の商品写真
  },

  // 効果音（mp3 などのパス。null = 内蔵のピコピコ音）
  sounds: {
    cast: null, bite: null, hook: null, catch: null, word: null, miss: null
  },

  // 大漁ランク（ふたりの合計点がこれ以上なら）
  ranks: [
    { min: 35, label: "大漁！ 金メダル", medal: "🥇" },
    { min: 20, label: "たくさん釣れた！ 銀メダル", medal: "🥈" },
    { min: 0,  label: "よく がんばった！ 銅メダル", medal: "🥉" }
  ],

  // 画面の文章
  text: {
    title1: "おさかにゃ",
    title2: "釣り",
    ribbon: "無料で あそべる！",
    catch: "お魚を つって<br><b>ことば</b>を つくろう！",
    steps: [
      { icon: "🎣", text: "ながおしで ためて<br>はなして なげる" },
      { icon: "❗", text: "ウキが しずんだら<br>すぐ おす！" },
      { icon: "🐟", text: "おしつづけて<br>まいて ゲット！" }
    ],
    coop: "ふたりの合計で 大漁を めざそう！",
    start: "ボタンを おして スタート！",
    retry: "ボタンで つぎの人も どうぞ！",
    promo: "会場の <b>パネル釣り</b>も 同じルールで あそべるよ！<br>カードゲーム「おさかにゃ」 販売中",
    keysNote: "キーボード 1P：A / D＋スペース　2P：← →＋Enter　／　スマホ：画面の左右半分をタッチ"
  }
};
