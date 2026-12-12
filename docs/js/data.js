(() => {
  "use strict";

  const counterData = {
        tsu: {
          label: "〜つ", question: "いくつ",
          readings: ["ひとつ", "ふたつ", "みっつ", "よっつ", "いつつ", "むっつ", "ななつ", "やっつ", "ここのつ", "とお"],
          items: [
            { key: "apple", name: "りんご", spokenName: "りんご", verb: "あります", category: "basic", jobTags: ["common"], acceptedCounters: ["tsu", "ko"] },
            { key: "eraser", name: "けしごむ", spokenName: "消しゴム", verb: "あります", category: "basic", jobTags: ["common"], acceptedCounters: ["tsu", "ko"] },
            { key: "bag", name: "かばん", spokenName: "かばん", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "key", name: "かぎ", spokenName: "鍵", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bento", name: "べんとう", spokenName: "弁当", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bread", name: "ぱん", spokenName: "パン", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "cup", name: "こっぷ", spokenName: "コップ", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bag-small", name: "ふくろ", spokenName: "袋", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "box", name: "はこ", spokenName: "箱", verb: "あります", category: "work", jobTags: ["common", "manufacturing", "food"] }
          ]
        },
        nin: {
          label: "〜にん", question: "なんにん",
          readings: ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ろくにん", "しちにん", "はちにん", "きゅうにん", "じゅうにん"],
          alternatives: { 7: ["ななにん"], 9: ["くにん"] },
          items: [
            { key: "man", name: "おとこのひと", spokenName: "男の人", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "woman", name: "おんなのひと", spokenName: "女の人", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "child", name: "こども", spokenName: "子供", verb: "います", category: "life", jobTags: ["common"] },
            { key: "worker", name: "さぎょういん", spokenName: "作業員", verb: "います", category: "work", jobTags: ["common", "construction", "welding", "manufacturing", "food"] }
          ]
        },
        hon: {
          label: "〜ほん", question: "なんぼん",
          readings: ["いっぽん", "にほん", "さんぼん", "よんほん", "ごほん", "ろっぽん", "ななほん", "はっぽん", "きゅうほん", "じゅっぽん"],
          alternatives: { 7: ["しちほん"], 8: ["はちほん"], 10: ["じっぽん"] },
          items: [
            { key: "pencil", name: "えんぴつ", spokenName: "鉛筆", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "pen", name: "ぺん", spokenName: "ペン", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "umbrella", name: "かさ", spokenName: "傘", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "screwdriver", name: "どらいばー", spokenName: "ドライバー", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "manufacturing"] },
            { key: "wrench", name: "れんち", spokenName: "レンチ", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "manufacturing"] },
            { key: "pipe", name: "ぱいぷ", spokenName: "パイプ", verb: "あります", category: "work", jobTags: ["construction", "welding", "manufacturing"] },
            { key: "broom", name: "ほうき", spokenName: "ほうき", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bottle", name: "ぼとる", spokenName: "ボトル", verb: "あります", category: "life", jobTags: ["common", "food"] }
          ]
        },
        mai: {
          label: "〜まい", question: "なんまい",
          readings: ["いちまい", "にまい", "さんまい", "よんまい", "ごまい", "ろくまい", "ななまい", "はちまい", "きゅうまい", "じゅうまい"],
          alternatives: { 7: ["しちまい"] },
          items: [
            { key: "paper", name: "かみ", spokenName: "紙", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "towel", name: "たおる", spokenName: "タオル", verb: "あります", category: "life", jobTags: ["common", "care", "food"] },
            { key: "mask", name: "ますく", spokenName: "マスク", verb: "あります", category: "work", jobTags: ["common", "care", "food", "manufacturing"] },
            { key: "shirt", name: "しゃつ", spokenName: "シャツ", verb: "あります", category: "life", jobTags: ["common", "sewing"] },
            { key: "rag", name: "ぞうきん", spokenName: "雑巾", verb: "あります", category: "work", jobTags: ["common"] },
            { key: "sheet", name: "しーと", spokenName: "シート", verb: "あります", category: "work", jobTags: ["construction", "manufacturing", "food"] },
            { key: "label", name: "らべる", spokenName: "ラベル", verb: "あります", category: "work", jobTags: ["manufacturing", "food", "sewing"] }
          ]
        },
        hiki: {
          label: "〜ひき", question: "なんびき",
          readings: ["いっぴき", "にひき", "さんびき", "よんひき", "ごひき", "ろっぴき", "ななひき", "はっぴき", "きゅうひき", "じゅっぴき"],
          alternatives: { 7: ["しちひき"], 8: ["はちひき"], 10: ["じっぴき"] },
          items: [
            { key: "dog", name: "いぬ", spokenName: "犬", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "cat", name: "ねこ", spokenName: "猫", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "rabbit", name: "うさぎ", spokenName: "うさぎ", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "fish", name: "さかな", spokenName: "魚", verb: "います", category: "life", jobTags: ["common", "food"] },
            { key: "mouse", name: "ねずみ", spokenName: "ねずみ", verb: "います", category: "life", jobTags: ["common"] },
            { key: "frog", name: "かえる", spokenName: "カエル", verb: "います", category: "basic", jobTags: ["common"] }
          ]
        },
        wa: {
          label: "〜わ", question: "なんわ",
          readings: ["いちわ", "にわ", "さんば", "よんわ", "ごわ", "ろっぱ", "ななわ", "はっぱ", "きゅうわ", "じゅっぱ"],
          alternatives: { 3: ["さんわ"], 6: ["ろくわ"], 7: ["しちわ"], 8: ["はちわ"], 10: ["じゅうわ", "じっぱ"] },
          items: [
            { key: "bird", name: "とり", spokenName: "鳥", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "chicken", name: "にわとり", spokenName: "ニワトリ", verb: "います", category: "life", jobTags: ["common", "food"] },
            { key: "duck", name: "あひる", spokenName: "アヒル", verb: "います", category: "life", jobTags: ["common"] },
            { key: "pigeon", name: "はと", spokenName: "ハト", verb: "います", category: "life", jobTags: ["common"] },
            { key: "owl", name: "ふくろう", spokenName: "フクロウ", verb: "います", category: "life", jobTags: ["common"] },
            { key: "rabbit", name: "うさぎ", spokenName: "うさぎ", verb: "います", category: "life", jobTags: ["common"], acceptedCounters: ["wa", "hiki"] }
          ]
        },
        dai: {
          label: "〜だい", question: "なんだい",
          readings: ["いちだい", "にだい", "さんだい", "よんだい", "ごだい", "ろくだい", "ななだい", "はちだい", "きゅうだい", "じゅうだい"],
          alternatives: { 7: ["しちだい"] },
          items: [
            { key: "car", name: "くるま", spokenName: "車", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bicycle", name: "じてんしゃ", spokenName: "自転車", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "motorcycle", name: "ばいく", spokenName: "バイク", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "computer", name: "ぱそこん", spokenName: "パソコン", verb: "あります", category: "work", jobTags: ["common"] },
            { key: "fridge", name: "れいぞうこ", spokenName: "冷蔵庫", verb: "あります", category: "life", jobTags: ["common", "food"] },
            { key: "washer", name: "せんたくき", spokenName: "洗濯機", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "microwave", name: "でんしれんじ", spokenName: "電子レンジ", verb: "あります", category: "life", jobTags: ["common", "food"] },
            { key: "forklift", name: "ふぉーくりふと", spokenName: "フォークリフト", verb: "あります", category: "work", jobTags: ["common", "construction", "manufacturing", "food"] },
            { key: "cart", name: "だいしゃ", spokenName: "台車", verb: "あります", category: "work", jobTags: ["common", "construction", "manufacturing", "food"] }
          ]
        },
        satsu: {
          label: "〜さつ", question: "なんさつ",
          readings: ["いっさつ", "にさつ", "さんさつ", "よんさつ", "ごさつ", "ろくさつ", "ななさつ", "はっさつ", "きゅうさつ", "じゅっさつ"],
          alternatives: { 7: ["しちさつ"], 8: ["はちさつ"], 10: ["じっさつ"] },
          items: [
            { key: "book", name: "ほん", spokenName: "本", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "notebook", name: "のーと", spokenName: "ノート", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "dictionary", name: "じしょ", spokenName: "辞書", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "textbook", name: "きょうかしょ", spokenName: "教科書", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "planner", name: "てちょう", spokenName: "手帳", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "manual", name: "まにゅある", spokenName: "マニュアル", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "sewing", "food", "manufacturing", "care"] }
          ]
        },
        ko: {
          label: "〜こ", question: "なんこ",
          readings: ["いっこ", "にこ", "さんこ", "よんこ", "ごこ", "ろっこ", "ななこ", "はっこ", "きゅうこ", "じゅっこ"],
          alternatives: { 7: ["しちこ"], 8: ["はちこ"], 10: ["じっこ"] },
          items: [
            { key: "egg", name: "たまご", spokenName: "卵", verb: "あります", category: "life", jobTags: ["common", "food"], acceptedCounters: ["ko", "tsu"] },
            { key: "helmet", name: "へるめっと", spokenName: "ヘルメット", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "manufacturing"] },
            { key: "nut", name: "なっと", spokenName: "ナット", verb: "あります", category: "work", jobTags: ["construction", "welding", "manufacturing"] },
            { key: "bucket", name: "ばけつ", spokenName: "バケツ", verb: "あります", category: "work", jobTags: ["common", "construction", "manufacturing", "food"] },
            { key: "tape-measure", name: "めじゃー", spokenName: "メジャー", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "manufacturing"] },
            { key: "button", name: "ぼたん", spokenName: "ボタン", verb: "あります", category: "work", jobTags: ["sewing", "manufacturing"] }
          ]
        },
        fun: {
          label: "〜ふん", question: "なんぷん",
          readings: ["いっぷん", "にふん", "さんぷん", "よんぷん", "ごふん", "ろっぷん", "ななふん", "はっぷん", "きゅうふん", "じゅっぷん"],
          alternatives: { 4: ["よんふん"], 8: ["はちふん"], 10: ["じっぷん"] },
          items: [
            { key: "work-time", name: "さぎょうじかん", spokenName: "作業時間", verb: "です", category: "work", jobTags: ["common", "construction", "welding", "manufacturing", "food", "sewing", "care"], display: "minutes", questionSubject: "さぎょうじかんは" }
          ]
        }
      };

  // Use the same ordering in the chart, spoken examples and remaining-time prompts.
  const longerMinutes = {
    15: ["じゅうごふん"],
    20: ["にじゅっぷん", "にじっぷん"],
    30: ["さんじゅっぷん", "さんじっぷん"]
  };

  function readingsFor(counter, number) {
    if (counter === "fun" && number > 10) return longerMinutes[number];
    const data = counterData[counter];
    return [data.readings[number - 1], ...(data.alternatives?.[number] || [])];
  }

  const timeOptions = [...counterData.fun.readings.map((_, i) => i + 1), ...Object.keys(longerMinutes).map(Number)];
  window.CounterTrainingData = Object.freeze({ counterData, readingsFor, timeOptions });
})();
