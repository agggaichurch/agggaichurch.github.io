/* ------------------------------------------------------------------
   影片資料 / Video data
   新增影片：在對應語言的 videos 陣列「最上面」加一行即可（最新的放最前面）。
     id    = YouTube 網址 watch?v= 後面那一串
     book  = rev（啟示錄）｜mark（馬可福音）｜matt（馬太福音）｜gen（創世記）
     ch    = 第幾章（合輯請填 null）
     title = 卡片上顯示的標題
     len   = 片長
   ------------------------------------------------------------------ */
window.AGGG_DATA = {
  channels: {
    zh: {
      handle: "@AGGGAIChurchChinese",
      name: "豐盛榮耀恩典福音AI教會",
      label: "中文頻道",
      version: "和合本",
      playlist: "PLpbZODDlbqVwPek5ncSRkmdE6beNNQEh_"
    },
    en: {
      handle: "@AGGGAIChurch",
      name: "AGGGAIChurch",
      label: "English Channel",
      version: "",
      playlist: "PL2i_v67hser1V9DMgWJII-ePQdxCqm5Ym"
    },
    ja: {
      handle: "@AGGGAIChurchJapanese",
      name: "豊かな栄光と恵みの福音 AI教会",
      label: "日本語チャンネル",
      version: "口語訳",
      playlist: ""
    }
  },

  books: {
    rev:  { code: "REV",  group: "rev",     total: 22, zh: "啟示錄",   en: "Revelation", ja: "ヨハネの黙示録" },
    mark: { code: "MARK", group: "gospels", total: 16, zh: "馬可福音", en: "Mark",       ja: "マルコによる福音書" },
    matt: { code: "MATT", group: "gospels", total: 28, zh: "馬太福音", en: "Matthew",    ja: "マタイによる福音書" },
    gen:  { code: "GEN",  group: "ot",      total: 50, zh: "創世記",   en: "Genesis",    ja: "創世記" }
  },

  videos: {
    zh: [
      { id: "4HHfaadDRqo", book: "rev",  ch: 12, len: "2:59", title: "婦人與大紅龍：米迦勒與天上的爭戰" },
      { id: "1eHiy68PBVo", book: "rev",  ch: 5,  len: "2:32", title: "書卷和羔羊：曾被殺的羔羊配揭開七印" },
      { id: "KffBvstOUb4", book: "rev",  ch: 4,  len: "2:05", title: "天上的敬拜：二十四位長老與四活物" },
      { id: "5zRX6X1klKU", book: "mark", ch: 3,  len: "4:53", title: "耶穌的權柄：安息日醫治、設立十二人、真正的家人" },
      { id: "HKvaoZinVgA", book: "mark", ch: 2,  len: "4:30", title: "人子赦罪的權柄：醫治癱子、呼召利未、安息日的主" },
      { id: "61ZmxYmViz8", book: "mark", ch: 1,  len: "6:19", title: "耶穌基督福音的起頭：受洗、呼召門徒、趕出污鬼" },
      { id: "BBTubsmOYIk", book: "rev",  ch: 3,  len: "3:51", title: "我站在門外叩門：撒狄、非拉鐵非、老底嘉教會" },
      { id: "vZxkt5AhrTI", book: "rev",  ch: 2,  len: "4:52", title: "給四個教會的信：以弗所、士每拿、別迦摩、推雅推喇" },
      { id: "Z5yJiNL3-Ns", book: "rev",  ch: 1,  len: "4:01", title: "基督的異象：人子與七個金燈臺" },
      { id: "4dlZfZzakuY", book: "rev",  ch: 11, len: "4:32", title: "兩個見證人與第七號吹響" },
      { id: "GAHSjmBhE0k", book: "rev",  ch: 7,  len: "3:06", title: "十四萬四千人受印與數不過來的群眾" },
      { id: "PLhhZ1-HPjI", book: "rev",  ch: 10, len: "2:35", title: "大力的天使與小書卷" },
      { id: "7LrX6kZuTgY", book: "rev",  ch: 9,  len: "3:44", title: "無底坑開啟：二萬萬馬軍降臨" },
      { id: "G1dqI5ibsII", book: "rev",  ch: 8,  len: "3:05", title: "七號角的審判降臨" },
      { id: "FYPqzRCuSxo", book: "rev",  ch: 6,  len: "3:22", title: "羔羊揭開封印：末日四騎士降臨" }
    ],

    en: [
      { id: "qCxxZUUGvWQ", book: "rev",  ch: 12, len: "3:03", title: "The Woman and the Dragon: Michael and the War in Heaven" },
      { id: "msguZOoQe24", book: "rev",  ch: 5,  len: "2:39", title: "The Scroll and the Lamb: Worthy Is the Lamb That Was Slain" },
      { id: "daoUxfo5eoQ", book: "rev",  ch: 4,  len: "2:07", title: "Worship in Heaven: The Four and Twenty Elders and the Four Beasts" },
      { id: "QcSejEtHf_g", book: "mark", ch: 3,  len: "5:19", title: "Jesus' Authority: Healing, the Twelve and Family" },
      { id: "37nKfsZlIow", book: "mark", ch: 2,  len: "5:02", title: "Power to Forgive Sins: Healing, Levi and the Sabbath" },
      { id: "AyHiYjuy-Ag", book: "mark", ch: 1,  len: "7:05", title: "The Beginning of the Gospel: Baptism, Fishers of Men and an Unclean Spirit" },
      { id: "jLv2iaQW4iw", book: "rev",  ch: 3,  len: "3:59", title: "I Stand at the Door and Knock: Sardis, Philadelphia and Laodicea" },
      { id: "f-WVyFoGki8", book: "rev",  ch: 2,  len: "4:58", title: "Letters to Four Churches: Ephesus, Smyrna, Pergamos, Thyatira" },
      { id: "x1rq0u9djbM", book: "rev",  ch: 1,  len: "4:15", title: "The Vision of Christ: The Son of Man and the Seven Candlesticks" },
      { id: "Xt9i20VDz30", book: "rev",  ch: 11, len: "4:32", title: "The Two Witnesses and the Seventh Trumpet" },
      { id: "RfWKA4x7cZI", book: "rev",  ch: 7,  len: "3:06", title: "144,000 Sealed and a Multitude No Man Could Number" },
      { id: "xIXCubrewPA", book: "rev",  ch: 10, len: "2:35", title: "The Mighty Angel Comes Down" },
      { id: "DgpgvK11_UE", book: "matt", ch: 1,  len: "4:33", title: "The Birth of Jesus Christ" },
      { id: "WFwrVRUhzMs", book: "rev",  ch: null, len: "10:12", title: "The Four Horsemen, the Trumpets, and the Abyss" },
      { id: "AtUpIOyeYko", book: "rev",  ch: 9,  len: "3:40", title: "When the Abyss Opens: The 200 Million Army Emerges" },
      { id: "ZBBzDIdBGjA", book: "rev",  ch: 8,  len: "3:05", title: "The Seven Trumpet Judgments Arrive" },
      { id: "3UCWEiBGWjU", book: "rev",  ch: 6,  len: "3:23", title: "The Four Horsemen of the Apocalypse" },
      { id: "TbgRjOg3FRA", book: "gen",  ch: 1,  len: "4:07", title: "Six Days of Creation: God Spoke the Universe" }
    ],

    ja: [
      { id: "Y1zgEhmDn8E", book: "rev",  ch: 12, len: "3:56", title: "女と赤い龍：ミカエルと天の戦い" },
      { id: "A0HA_4NxAOU", book: "rev",  ch: 5,  len: "3:21", title: "巻物と小羊：ほふられた小羊と七つの封印" },
      { id: "XxLzd8_OOb4", book: "rev",  ch: 4,  len: "2:57", title: "天における礼拝：二十四人の長老と四つの生き物" },
      { id: "iOepHvekmEI", book: "rev",  ch: 3,  len: "5:49", title: "わたしは戸の外に立って、たたいている：サルデス、ヒラデルヒヤ、ラオデキヤの教会" },
      { id: "pueE8h-GCcI", book: "rev",  ch: 2,  len: "7:00", title: "四つの教会への手紙：エペソ、スミルナ、ペルガモ、テアテラ" },
      { id: "ZEOz3h8LuHs", book: "rev",  ch: 1,  len: "4:43", title: "キリストの幻：人の子と七つの金の燭台" },
      { id: "1j5gAUgGcTc", book: "mark", ch: 3,  len: "6:13", title: "イエスの権威：安息日のいやし、十二人の任命、真の家族" },
      { id: "uA1GUQ-KtNk", book: "mark", ch: 2,  len: "6:00", title: "罪をゆるす権威：中風のいやし、レビの召命、安息日の主" },
      { id: "nkQtZZnh_m8", book: "mark", ch: 1,  len: "8:15", title: "福音のはじめ：バプテスマ、人間をとる漁師、けがれた霊" }
    ]
  }
};
