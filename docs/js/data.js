(() => {
  "use strict";

  const counterData = {
        tsu: {
          label: "〜つ", question: "いくつ",
          readings: ["ひとつ", "ふたつ", "みっつ", "よっつ", "いつつ", "むっつ", "ななつ", "やっつ", "ここのつ", "とお"],
          items: [
            { key: "apple", name: "りんご", verb: "あります", category: "basic", jobTags: ["common"], acceptedCounters: ["tsu", "ko"] },
            { key: "eraser", name: "けしごむ", verb: "あります", category: "basic", jobTags: ["common"], acceptedCounters: ["tsu", "ko"] },
            { key: "bag", name: "かばん", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "key", name: "かぎ", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bento", name: "べんとう", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bread", name: "ぱん", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "cup", name: "こっぷ", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bag-small", name: "ふくろ", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "box", name: "はこ", verb: "あります", category: "work", jobTags: ["common", "manufacturing", "food"] }
          ]
        },
        nin: {
          label: "〜にん", question: "なんにん",
          readings: ["ひとり", "ふたり", "さんにん", "よにん", "ごにん", "ろくにん", "しちにん", "はちにん", "きゅうにん", "じゅうにん"],
          alternatives: { 7: ["ななにん"], 9: ["くにん"] },
          items: [
            { key: "man", name: "おとこのひと", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "woman", name: "おんなのひと", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "child", name: "こども", verb: "います", category: "life", jobTags: ["common"] },
            { key: "worker", name: "さぎょういん", verb: "います", category: "work", jobTags: ["common", "construction", "welding", "manufacturing", "food"] }
          ]
        },
        hon: {
          label: "〜ほん", question: "なんぼん",
          readings: ["いっぽん", "にほん", "さんぼん", "よんほん", "ごほん", "ろっぽん", "ななほん", "はっぽん", "きゅうほん", "じゅっぽん"],
          alternatives: { 7: ["しちほん"], 8: ["はちほん"], 10: ["じっぽん"] },
          items: [
            { key: "pencil", name: "えんぴつ", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "pen", name: "ぺん", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "umbrella", name: "かさ", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "screwdriver", name: "どらいばー", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "manufacturing"] },
            { key: "wrench", name: "れんち", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "manufacturing"] },
            { key: "pipe", name: "ぱいぷ", verb: "あります", category: "work", jobTags: ["construction", "welding", "manufacturing"] },
            { key: "broom", name: "ほうき", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bottle", name: "ぼとる", verb: "あります", category: "life", jobTags: ["common", "food"] }
          ]
        },
        mai: {
          label: "〜まい", question: "なんまい",
          readings: ["いちまい", "にまい", "さんまい", "よんまい", "ごまい", "ろくまい", "ななまい", "はちまい", "きゅうまい", "じゅうまい"],
          alternatives: { 7: ["しちまい"] },
          items: [
            { key: "paper", name: "かみ", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "towel", name: "たおる", verb: "あります", category: "life", jobTags: ["common", "care", "food"] },
            { key: "mask", name: "ますく", verb: "あります", category: "work", jobTags: ["common", "care", "food", "manufacturing"] },
            { key: "shirt", name: "しゃつ", verb: "あります", category: "life", jobTags: ["common", "sewing"] },
            { key: "rag", name: "ぞうきん", verb: "あります", category: "work", jobTags: ["common"] },
            { key: "sheet", name: "しーと", verb: "あります", category: "work", jobTags: ["construction", "manufacturing", "food"] },
            { key: "label", name: "らべる", verb: "あります", category: "work", jobTags: ["manufacturing", "food", "sewing"] }
          ]
        },
        hiki: {
          label: "〜ひき", question: "なんびき",
          readings: ["いっぴき", "にひき", "さんびき", "よんひき", "ごひき", "ろっぴき", "ななひき", "はっぴき", "きゅうひき", "じゅっぴき"],
          alternatives: { 7: ["しちひき"], 8: ["はちひき"], 10: ["じっぴき"] },
          items: [
            { key: "dog", name: "いぬ", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "cat", name: "ねこ", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "rabbit", name: "うさぎ", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "fish", name: "さかな", verb: "います", category: "life", jobTags: ["common", "food"] },
            { key: "mouse", name: "ねずみ", verb: "います", category: "life", jobTags: ["common"] },
            { key: "frog", name: "かえる", verb: "います", category: "basic", jobTags: ["common"] }
          ]
        },
        wa: {
          label: "〜わ", question: "なんわ",
          readings: ["いちわ", "にわ", "さんば", "よんわ", "ごわ", "ろっぱ", "ななわ", "はっぱ", "きゅうわ", "じゅっぱ"],
          alternatives: { 3: ["さんわ"], 6: ["ろくわ"], 7: ["しちわ"], 8: ["はちわ"], 10: ["じゅうわ", "じっぱ"] },
          items: [
            { key: "bird", name: "とり", verb: "います", category: "basic", jobTags: ["common"] },
            { key: "chicken", name: "にわとり", verb: "います", category: "life", jobTags: ["common", "food"] },
            { key: "duck", name: "あひる", verb: "います", category: "life", jobTags: ["common"] },
            { key: "pigeon", name: "はと", verb: "います", category: "life", jobTags: ["common"] },
            { key: "owl", name: "ふくろう", verb: "います", category: "life", jobTags: ["common"] },
            { key: "rabbit", name: "うさぎ", verb: "います", category: "life", jobTags: ["common"], acceptedCounters: ["wa", "hiki"] }
          ]
        },
        dai: {
          label: "〜だい", question: "なんだい",
          readings: ["いちだい", "にだい", "さんだい", "よんだい", "ごだい", "ろくだい", "ななだい", "はちだい", "きゅうだい", "じゅうだい"],
          alternatives: { 7: ["しちだい"] },
          items: [
            { key: "car", name: "くるま", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "bicycle", name: "じてんしゃ", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "motorcycle", name: "ばいく", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "computer", name: "ぱそこん", verb: "あります", category: "work", jobTags: ["common"] },
            { key: "fridge", name: "れいぞうこ", verb: "あります", category: "life", jobTags: ["common", "food"] },
            { key: "washer", name: "せんたくき", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "microwave", name: "でんしれんじ", verb: "あります", category: "life", jobTags: ["common", "food"] },
            { key: "forklift", name: "ふぉーくりふと", verb: "あります", category: "work", jobTags: ["common", "construction", "manufacturing", "food"] },
            { key: "cart", name: "だいしゃ", verb: "あります", category: "work", jobTags: ["common", "construction", "manufacturing", "food"] }
          ]
        },
        satsu: {
          label: "〜さつ", question: "なんさつ",
          readings: ["いっさつ", "にさつ", "さんさつ", "よんさつ", "ごさつ", "ろくさつ", "ななさつ", "はっさつ", "きゅうさつ", "じゅっさつ"],
          alternatives: { 7: ["しちさつ"], 8: ["はちさつ"], 10: ["じっさつ"] },
          items: [
            { key: "book", name: "ほん", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "notebook", name: "のーと", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "dictionary", name: "じしょ", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "textbook", name: "きょうかしょ", verb: "あります", category: "basic", jobTags: ["common"] },
            { key: "planner", name: "てちょう", verb: "あります", category: "life", jobTags: ["common"] },
            { key: "manual", name: "まにゅある", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "sewing", "food", "manufacturing", "care"] }
          ]
        },
        ko: {
          label: "〜こ", question: "なんこ",
          readings: ["いっこ", "にこ", "さんこ", "よんこ", "ごこ", "ろっこ", "ななこ", "はっこ", "きゅうこ", "じゅっこ"],
          alternatives: { 7: ["しちこ"], 8: ["はちこ"], 10: ["じっこ"] },
          items: [
            { key: "egg", name: "たまご", verb: "あります", category: "life", jobTags: ["common", "food"], acceptedCounters: ["ko", "tsu"] },
            { key: "helmet", name: "へるめっと", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "manufacturing"] },
            { key: "nut", name: "なっと", verb: "あります", category: "work", jobTags: ["construction", "welding", "manufacturing"] },
            { key: "bucket", name: "ばけつ", verb: "あります", category: "work", jobTags: ["common", "construction", "manufacturing", "food"] },
            { key: "tape-measure", name: "めじゃー", verb: "あります", category: "work", jobTags: ["common", "construction", "welding", "manufacturing"] },
            { key: "button", name: "ぼたん", verb: "あります", category: "work", jobTags: ["sewing", "manufacturing"] }
          ]
        },
        fun: {
          label: "〜ふん", question: "なんぷん",
          readings: ["いっぷん", "にふん", "さんぷん", "よんぷん", "ごふん", "ろっぷん", "ななふん", "はっぷん", "きゅうふん", "じゅっぷん"],
          alternatives: { 4: ["よんふん"], 8: ["はちふん"], 10: ["じっぷん"] },
          items: [
            { key: "work-time", name: "さぎょうじかん", verb: "です", category: "work", jobTags: ["common", "construction", "welding", "manufacturing", "food", "sewing", "care"], display: "minutes", questionSubject: "さぎょうじかんは" }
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
