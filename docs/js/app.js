    (() => {
      "use strict";

      const { counterData, readingsFor, timeOptions } = window.CounterTrainingData;
      const { drawBalanced: drawFromBag, makeRemainingPlan, reset: resetRandomizer } = window.CounterTrainingRandomizer;

      const counterKeys = Object.keys(counterData);
      const state = {
        mode: "flash",
        selectedCounters: new Set(counterKeys),
        max: 10,
        history: [],
        historyIndex: -1,
        answerVisible: false,
        spokenAnswer: "",
        answerSpeech: "",
        chartIndex: 0,
        drawBags: new Map(),
        lastDraws: new Map(),
        remainingPlan: [],
        remainingRecentKeys: [],
        speechRate: 1,
        speechVolume: 1,
        autoSpeech: false,
        manualCompact: false
      };

      const { picture, timer } = window.CounterArt;
      const voice = window.CounterVoice;
      let autoQuestionTimer;

      const home = document.getElementById("home");
      const quiz = document.getElementById("quiz");
      const chart = document.getElementById("chart");
      const practiceSetup = document.getElementById("practice-setup");
      const rangeSetup = document.getElementById("range-setup");
      const bottomSetup = document.getElementById("bottom-setup");
      const startButton = document.getElementById("start");
      const selectionStatus = document.getElementById("selection-status");
      const objects = document.getElementById("objects");
      const itemName = document.getElementById("item-name");
      const modeTag = document.getElementById("mode-tag");
      const quizTitle = document.getElementById("quiz-title");
      const answerPanel = document.getElementById("answer-panel");
      const answerReading = document.getElementById("answer-reading");
      const answerButton = document.getElementById("answer");
      const previousButton = document.getElementById("previous");
      const roleQuestion = document.getElementById("role-question");
      const questionSentence = document.getElementById("question-sentence");
      const roleLabel = document.querySelector(".role-label");
      const answerLabel = document.querySelector(".answer-label");
      const speakQuestionButton = document.getElementById("speak-question");
      const speakAnswerButton = document.getElementById("speak-answer");
      const autoplayButton = document.getElementById("autoplay-button");
      const speechVolume = document.getElementById("speech-volume");
      const volumeValue = document.getElementById("volume-value");
      const displaySizeButton = document.getElementById("display-size-button");
      const displaySizeIcon = document.getElementById("display-size-icon");
      const displaySizeLabel = document.getElementById("display-size-label");

      function syncQuizDensity() {
        const viewportHeight = window.visualViewport?.height || window.innerHeight;
        const autoCompact = viewportHeight < 760;
        quiz.classList.toggle("compact-view", autoCompact || state.manualCompact);
        quiz.classList.toggle("compact-extra", autoCompact && state.manualCompact);
        displaySizeButton.setAttribute("aria-pressed", String(state.manualCompact));
        displaySizeButton.title = state.manualCompact ? "ひょうじを もどす" : "ひょうじを ちいさくする";
        displaySizeIcon.textContent = state.manualCompact ? "↗" : "↘";
        displaySizeLabel.textContent = state.manualCompact ? "もどす" : "ちいさく";
      }

      function drawBalanced(key, candidates, identity = (value) => String(value)) {
        return drawFromBag(state, key, candidates, identity);
      }

      function resetBalancedDraws() {
        resetRandomizer(state);
      }

      function stopSpeech() {
        window.clearTimeout(autoQuestionTimer);
        voice.stop();
      }

      // Spelling for speech is separate from the learner's kana and recording keys.
      // In particular, 何人, 何羽, 何匹 and 何分 can be misread by Japanese voices.
      const questionWords = { mai: "何枚", dai: "何台", satsu: "何冊", ko: "何個" };
      function questionSpeech(question, displayed) {
        const { item, counter, confirmationType } = question;
        const noun = item.spokenName || item.name;
        if (confirmationType === "put-check") return noun + "を箱に入れた？";
        if (confirmationType === "finish-check") return "作業、終わった？";
        if (confirmationType) return displayed.replace(/\s+/gu, "");
        const howMany = questionWords[counter] || counterData[counter].question;
        return noun + "は" + howMany + item.verb + "か？";
      }

      function speakQuestionAudio() {
        if (!roleQuestion.classList.contains("active")) return;
        stopSpeech();
        const question = state.history[state.historyIndex];
        const displayed = questionSentence.textContent.trim();
        const spoken = questionSpeech(question, displayed);
        voice.play(displayed, speakQuestionButton, state, spoken);
      }

      function speakAnswerAudio() {
        if (!state.answerVisible) return;
        stopSpeech();
        voice.play(state.spokenAnswer, speakAnswerButton, state, state.answerSpeech);
      }

      function updateSelectionStatus() {
        const count = state.selectedCounters.size;
        const disabled = state.mode !== "chart" && count === 0;
        const needsUniqueCounter = state.mode === "flash" || state.mode === "confirmation" || state.mode === "remaining";
        const genericCounterNotice = needsUniqueCounter && count > 1 && state.selectedCounters.has("tsu")
          ? "　※〜つは こたえが ひとつに きまらないため、みっくすでは でません。"
          : "";
        startButton.disabled = disabled;
        selectionStatus.classList.toggle("error", disabled);
        selectionStatus.textContent = disabled
          ? "じょすうしを ひとつ いじょう えらんでください。"
          : `${count}しゅるいを えらんでいます。${genericCounterNotice}`;
      }

      function syncCounterButtons() {
        document.querySelectorAll("button[data-counter]").forEach((button) => {
          const selected = state.selectedCounters.has(button.dataset.counter);
          button.classList.toggle("selected", selected);
          button.setAttribute("aria-pressed", String(selected));
        });
        updateSelectionStatus();
      }

      function updateModeSetup() {
        const isChart = state.mode === "chart";
        practiceSetup.hidden = isChart;
        rangeSetup.hidden = isChart;
        selectionStatus.hidden = isChart;
        bottomSetup.classList.toggle("chart-settings", isChart);
        startButton.textContent = isChart
          ? "いちらんひょうを みる"
          : state.mode === "confirmation"
            ? "かくにんを れんしゅうする"
            : state.mode === "remaining"
              ? "あと どのぐらい？を れんしゅうする"
            : "はじめる";
        updateSelectionStatus();
      }

      const packableItemKeys = new Set([
        "apple", "eraser", "key", "bento", "bread", "cup", "bag-small",
        "pencil", "pen", "screwdriver", "wrench", "bottle", "paper", "towel",
        "mask", "rag", "label", "book", "notebook", "dictionary", "textbook",
        "planner", "manual", "egg", "nut", "button"
      ]);

      // 物だけを見て答える複数助数詞の問題では、別の数え方も自然な物を除く。
      // 「〜つ」は特定の助数詞と広く重なるため、単独選択時だけ出題する。
      const flashMixItemKeys = new Set([
        "man", "woman", "child", "worker",
        "pencil", "pen", "umbrella", "pipe", "broom", "bottle",
        "paper", "towel", "mask", "rag", "sheet", "label",
        "dog", "cat", "fish", "mouse", "frog",
        "bird", "chicken", "duck", "pigeon", "owl",
        "car", "bicycle", "motorcycle", "computer", "fridge", "washer", "microwave", "forklift", "cart",
        "book", "notebook", "dictionary", "textbook", "planner", "manual",
        "nut", "bucket", "tape-measure", "button", "work-time"
      ]);

      const confirmationTypes = [
        "remaining-count",
        "remaining-time",
        "remaining-little",
        "put-check",
        "finish-check"
      ];

      const remainingClearItemKeys = new Set([
        "apple", "box",
        "worker",
        "pencil", "umbrella", "broom",
        "paper", "towel", "mask", "rag", "sheet", "label",
        "dog", "cat", "fish",
        "bird", "chicken", "duck", "pigeon", "owl",
        "car", "bicycle", "motorcycle", "computer",
        "book", "notebook", "dictionary", "manual",
        "nut", "bucket", "button"
      ]);

      function selectedItems(filter = () => true) {
        return [...state.selectedCounters].flatMap((counter) =>
          counterData[counter].items
            .filter(filter)
            .map((item) => ({ counter, item }))
        );
      }

      function clearRemainingItems(counter) {
        if (state.selectedCounters.size > 1 && counter === "tsu") return [];
        return counterData[counter].items.filter((item) => remainingClearItemKeys.has(item.key));
      }

      function setNextTime(question) {
        question.minutes = drawBalanced(`time:${state.mode}`, timeOptions);
      }

      function numberCandidates() {
        return Array.from({ length: state.max }, (_, index) => index + 1);
      }

      function questionForCounter(purpose, poolForCounter, counter) {
        const itemPool = poolForCounter(counter);
        const item = drawBalanced(
          `item:${state.mode}:${purpose}:${counter}`,
          itemPool,
          (candidate) => candidate.key
        );
        const number = drawBalanced(
          `number:${state.mode}:${purpose}`,
          numberCandidates()
        );
        return { counter, item, number };
      }

      function questionFromPools(purpose, poolForCounter) {
        const available = [...state.selectedCounters];
        const eligibleCounters = available.filter((counter) => poolForCounter(counter).length);
        const counter = drawBalanced(
          `counter:${state.mode}:${purpose}`,
          eligibleCounters,
          (candidate) => candidate
        );
        return questionForCounter(purpose, poolForCounter, counter);
      }

      function placeholderQuestion() {
        const counter = [...state.selectedCounters][0];
        return { counter, item: counterData[counter].items[0], number: 1 };
      }

      function availableConfirmationTypes() {
        const packable = selectedItems((candidate) => packableItemKeys.has(candidate.key));
        const canCountRemaining = [...state.selectedCounters]
          .some((counter) => clearRemainingItems(counter).length);
        return confirmationTypes.filter((type) =>
          (type !== "put-check" || packable.length) &&
          (type !== "remaining-count" || canCountRemaining)
        );
      }

      function makeConfirmationQuestion() {
        const confirmationType = drawBalanced(
          "type:confirmation",
          availableConfirmationTypes()
        );
        let question;

        if (confirmationType === "remaining-count") {
          question = questionFromPools("remaining-count", clearRemainingItems);
        } else if (confirmationType === "put-check") {
          const packable = selectedItems((candidate) => packableItemKeys.has(candidate.key));
          const selected = drawBalanced(
            "item:confirmation:put-check",
            packable,
            (candidate) => `${candidate.counter}:${candidate.item.key}`
          );
          question = { counter: selected.counter, item: selected.item, number: 1 };
        } else {
          question = placeholderQuestion();
        }

        question.confirmationType = confirmationType;
        if (confirmationType === "remaining-time") setNextTime(question);
        if (confirmationType === "put-check" || confirmationType === "finish-check") {
          question.completed = drawBalanced(
            `completed:confirmation:${confirmationType}`,
            [true, false]
          );
        }
        return question;
      }

      function makeRemainingQuestion() {
        if (state.remainingPlan.length === 0) {
          const eligibleCounters = [...state.selectedCounters]
            .filter((counter) => clearRemainingItems(counter).length);
          if (!eligibleCounters.length) {
            const timeQuestion = placeholderQuestion();
            timeQuestion.confirmationType = "remaining-time";
            setNextTime(timeQuestion);
            return timeQuestion;
          }
          state.remainingPlan = makeRemainingPlan(
            state,
            eligibleCounters,
            state.remainingRecentKeys
          );
        }

        const slot = state.remainingPlan.shift();
        const question = slot.type === "remaining-count"
          ? questionForCounter("remaining-count", clearRemainingItems, slot.counter)
          : placeholderQuestion();
        question.confirmationType = slot.type;
        if (slot.type === "remaining-time") setNextTime(question);
        state.remainingRecentKeys.push(slot.combinationKey);
        state.remainingRecentKeys = state.remainingRecentKeys.slice(-2);
        return question;
      }

      function makeQuestion() {
        if (state.mode === "confirmation") return makeConfirmationQuestion();
        if (state.mode === "remaining") return makeRemainingQuestion();

        const isMixedFlash = state.mode === "flash" && state.selectedCounters.size > 1;
        return questionFromPools(
          "main",
          (counter) => isMixedFlash
            ? counterData[counter].items.filter((item) => flashMixItemKeys.has(item.key))
            : counterData[counter].items
        );
      }

      function objectMarkup(item) {
        return `<span class="object" aria-hidden="true">${picture(item.key)}</span>`;
      }

      function showItems(item, number) {
        objects.className = "objects";
        objects.style.setProperty("--cols", String(Math.min(number, 5)));
        objects.style.setProperty("--rows", String(Math.ceil(number / 5)));
        objects.innerHTML = objectMarkup(item).repeat(number);
        objects.setAttribute("aria-label", `${item.name}が ${number}`);
      }

      function showTime(minutes) {
        objects.className = "objects minute-objects";
        objects.innerHTML = `<div class="duration" aria-hidden="true">
          ${timer(minutes)}<span class="minutes">${minutes}<small>分</small></span>
        </div>`;
        objects.setAttribute("aria-label", `${minutes}分`);
      }

      function setPhraseLine(container, phrases) {
        const fragment = document.createDocumentFragment();
        phrases.forEach((phrase, index) => {
          const unit = document.createElement("span");
          unit.className = "phrase-unit";
          unit.append(phrase);
          fragment.append(unit);
          if (index < phrases.length - 1) fragment.append(document.createTextNode(" "));
        });
        container.replaceChildren(fragment);
      }

      function confirmationQuestionPhrases(question) {
        switch (question.confirmationType) {
          case "put-check":
            return [`${question.item.name}を`, "はこに", "いれた？"];
          case "finish-check":
            return ["さぎょう", "おわった？"];
          default:
            return ["あと", "どのくらい？"];
        }
      }

      function remainingQuestionPhrases() {
        return ["あと", "どのぐらい？"];
      }

      function answerPhrases(question, reading) {
        switch (question.confirmationType) {
          case "remaining-count":
            return ["あと", reading, "です。"];
          case "remaining-time":
            return ["あと", reading, "ぐらいです。"];
          case "remaining-little":
            return ["あと", "すこしです。"];
          case "put-check":
            return question.completed ? ["はい、", "いれました。"] : ["いいえ、", "まだです。"];
          case "finish-check":
            return question.completed ? ["はい、", "おわりました。"] : ["いいえ、", "まだです。"];
          default:
            return state.mode === "roleplay" ? [reading, `${question.item.verb}。`] : [reading];
        }
      }

      // Keep every selectable variant literal. For unambiguous counts give the
      // engine a numerical expression (e.g. 2枚), not an unsegmented kana string.
      function countSpeech(counter, number, reading) {
        const units = { mai: "枚", dai: "台", satsu: "冊", ko: "個", hon: "本", hiki: "匹" };
        if (!units[counter] || readingsFor(counter, number).length !== 1) return reading;
        return number + units[counter];
      }

      function renderAnswer(question) {
        const kind = question.confirmationType;
        // A yes/no question can carry an unrelated placeholder item.
        const choices = kind === "remaining-time" ? readingsFor("fun", question.minutes)
          : !kind || kind === "remaining-count" ? readingsFor(question.counter, question.number)
          : [];
        function selectReading(reading) {
          const phrases = answerPhrases(question, reading);
          state.spokenAnswer = phrases.join(" ");
          const count = kind === "remaining-time" ? reading
            : reading && countSpeech(question.counter, question.number, reading);
          state.answerSpeech = phrases.map(part => part === reading ? count : part).join("")
            .replace("すこし", "少し").replace("いれました", "入れました").replace("おわりました", "終わりました");
        }
        selectReading(choices[0]);
        answerReading.classList.toggle("has-variants", choices.length > 1);
        answerReading.classList.toggle("three-variants", choices.length === 3);
        if (choices.length < 2) {
          setPhraseLine(answerReading, answerPhrases(question, choices[0]));
          return;
        }

        // Only the count varies. Keep the shared words visible once and never
        // pass the combined text of all the buttons to speech or clip lookup.
        const group = document.createElement("span");
        group.className = "reading-choices";
        group.setAttribute("role", "group");
        group.setAttribute("aria-label", "よみかた");
        choices.forEach((reading, index) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = "reading-choice";
          button.textContent = reading;
          button.setAttribute("aria-pressed", String(index === 0));
          button.addEventListener("click", () => {
            if (!state.answerVisible) return;
            for (const other of group.children) {
              other.setAttribute("aria-pressed", String(other === button));
            }
            selectReading(reading);
            if (voice.available()) speakAnswerAudio();
          });
          group.append(button);
        });
        setPhraseLine(answerReading, answerPhrases(question, group));
      }

      function renderConfirmationScene(question) {
        const type = question.confirmationType;
        if (type === "remaining-count") return showItems(question.item, question.number);
        if (type === "remaining-time") return showTime(question.minutes);

        objects.className = "objects confirm-objects";
        if (type === "put-check") {
          const packed = question.completed;
          objects.innerHTML = `<div class="packing" aria-hidden="true">
            <span class="source">${packed ? "" : picture(question.item.key)}</span>
            <span class="arrow">→</span>
            <span class="parcel">${picture("box")}<b class="${packed ? "done" : "waiting"}">${packed ? "✓" : "…"}</b></span>
          </div>`;
          objects.setAttribute("aria-label", question.item.name + (packed ? "を はこに いれました" : "は まだ はこの そとです"));
          return;
        }

        const little = type === "remaining-little";
        const finished = little ? 4 : question.completed ? 5 : 3;
        objects.innerHTML = `<div class="progress" aria-hidden="true">
          ${picture("worker")}
          <div class="tasks">${Array.from({ length: 5 }, (_, i) =>
            i < finished ? '<span class="done">✓</span>' : '<span class="waiting"></span>'
          ).join("")}</div>
          <strong>${little ? "もうすぐ" : finished + " / 5"}</strong>
        </div>`;
        objects.setAttribute("aria-label", little ? "さぎょうが もうすぐ おわります" : `5この うち ${finished}こ おわりました`);
      }

      function renderQuestion() {
        stopSpeech();
        const question = state.history[state.historyIndex];
        const data = counterData[question.counter];
        const isRoleplay = state.mode === "roleplay";
        const isConfirmation = state.mode === "confirmation";
        const isRemainingOnly = state.mode === "remaining";
        const isConfirmationStyle = isConfirmation || isRemainingOnly;
        const isDialogue = isRoleplay || isConfirmationStyle;
        const kind = question.confirmationType;
        const workScene = kind === "remaining-time" || kind === "remaining-little" || kind === "finish-check";
        itemName.textContent = workScene ? (kind === "remaining-time" ? "さぎょうじかん" : "さぎょう") : question.item.name;
        // For questions already naming the object, show the noun once in the question itself.
        itemName.parentElement.hidden = isRoleplay || kind === "put-check" || kind === "finish-check";
        modeTag.hidden = isDialogue || state.selectedCounters.size !== 1;
        modeTag.textContent = modeTag.hidden ? "" : data.label;
        roleQuestion.classList.toggle("with-noun", isRoleplay || kind === "put-check");
        quizTitle.textContent = isRemainingOnly
          ? "あと　どのぐらい？　の れんしゅう"
          : isConfirmation
          ? "かくにんの やりとり"
          : isRoleplay
            ? "しつもんと こたえの やりとり"
            : "じょすうし ふらっしゅ";
        roleLabel.textContent = isConfirmationStyle ? "A" : "しつもん";
        answerLabel.textContent = isConfirmationStyle ? "B" : "こたえ";
        quiz.classList.toggle("confirmation", isConfirmationStyle);
        roleQuestion.classList.toggle("active", isDialogue);

        if (isConfirmationStyle) {
          setPhraseLine(questionSentence, isRemainingOnly ? remainingQuestionPhrases() : confirmationQuestionPhrases(question));
          renderConfirmationScene(question);
        } else {
          setPhraseLine(questionSentence, [
            question.item.questionSubject || `${question.item.name}は`,
            data.question,
            `${question.item.verb}か。`
          ]);
          if (question.item.display === "minutes") showTime(question.number);
          else showItems(question.item, question.number);
        }

        renderAnswer(question);
        state.answerVisible = false;
        answerPanel.classList.add("hidden-answer");
        answerButton.textContent = "こたえを みる";
        speakQuestionButton.disabled = !voice.available();
        speakAnswerButton.disabled = true;
        previousButton.disabled = state.historyIndex === 0;

        if (state.autoSpeech && isDialogue && voice.available()) {
          autoQuestionTimer = window.setTimeout(() => {
            if (quiz.classList.contains("active") && state.history[state.historyIndex] === question) {
              speakQuestionAudio();
            }
          }, 180);
        }
      }

      function startQuiz() {
        if (state.mode === "chart") {
          openChart();
          return;
        }
        if (!state.selectedCounters.size) return;
        resetBalancedDraws();
        state.history = [makeQuestion()];
        state.historyIndex = 0;
        home.classList.remove("active");
        quiz.classList.add("active");
        renderQuestion();
      }

      function showHome() {
        stopSpeech();
        quiz.classList.remove("active");
        chart.classList.remove("active");
        home.classList.add("active");
      }

      function nextQuestion() {
        if (state.historyIndex < state.history.length - 1) {
          state.historyIndex += 1;
        } else {
          state.history.push(makeQuestion());
          state.historyIndex += 1;
        }
        renderQuestion();
      }

      function previousQuestion() {
        if (state.historyIndex > 0) {
          state.historyIndex -= 1;
          renderQuestion();
        }
      }

      function toggleAnswer() {
        stopSpeech();
        state.answerVisible = !state.answerVisible;
        answerPanel.classList.toggle("hidden-answer", !state.answerVisible);
        answerButton.textContent = state.answerVisible ? "こたえを かくす" : "こたえを みる";
        speakAnswerButton.disabled = !state.answerVisible || !voice.available();
        if (state.answerVisible && state.autoSpeech && voice.available()) {
          speakAnswerAudio();
        }
      }

      function toggleFullscreen() {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.();
        } else {
          document.exitFullscreen?.();
        }
      }

      function renderChart() {
        stopSpeech();
        const key = counterKeys[state.chartIndex];
        const data = counterData[key];
        document.getElementById("chart-tabs").innerHTML = counterKeys.map((counterKey, index) =>
          `<button class="chart-tab${index === state.chartIndex ? " selected" : ""}" data-chart-counter="${counterKey}" type="button">${counterData[counterKey].label}</button>`
        ).join("");
        document.getElementById("chart-counter").textContent = data.label;
        const rows = [[0, 1, 2, 3, 4], [5, 6, 7, 8, 9]];
        document.getElementById("reading-body").innerHTML = rows.map((indices) =>
          `<tr>${indices.map((index) => `<th scope="col">${index + 1}</th>`).join("")}</tr>` +
          `<tr>${indices.map((index) => {
            const buttons = readingsFor(key, index + 1).map(reading =>
              `<button class="reading-button" data-reading="${reading}" data-number="${index + 1}" type="button" aria-label="${reading}を きく"${voice.available() ? "" : " disabled"}><span>${reading}</span><span class="speaker-mark" aria-hidden="true">▶</span></button>`
            );
            return `<td><div class="chart-readings">${buttons.join("")}</div></td>`;
          }).join("")}</tr>`
        ).join("");
      }

      function openChart() {
        state.chartIndex = 0;
        renderChart();
        home.classList.remove("active");
        quiz.classList.remove("active");
        chart.classList.add("active");
      }

      function moveChart(amount) {
        state.chartIndex = (state.chartIndex + amount + counterKeys.length) % counterKeys.length;
        renderChart();
      }

      document.getElementById("mode-grid").addEventListener("click", (event) => {
        const button = event.target.closest("button[data-mode]");
        if (!button) return;
        document.querySelectorAll("button[data-mode]").forEach((item) => {
          const selected = item === button;
          item.classList.toggle("selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        state.mode = button.dataset.mode;
        updateModeSetup();
      });

      document.getElementById("counter-grid").addEventListener("click", (event) => {
        const button = event.target.closest("button[data-counter]");
        if (!button) return;
        const key = button.dataset.counter;
        if (state.selectedCounters.has(key)) state.selectedCounters.delete(key);
        else state.selectedCounters.add(key);
        syncCounterButtons();
      });

      document.getElementById("select-all").addEventListener("click", () => {
        state.selectedCounters = new Set(counterKeys);
        syncCounterButtons();
      });

      document.getElementById("clear-all").addEventListener("click", () => {
        state.selectedCounters.clear();
        syncCounterButtons();
      });

      document.getElementById("range-row").addEventListener("click", (event) => {
        const button = event.target.closest("button[data-max]");
        if (!button) return;
        document.querySelectorAll("button[data-max]").forEach((item) => {
          const selected = item === button;
          item.classList.toggle("selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        state.max = Number(button.dataset.max);
      });

      document.querySelectorAll("button[data-speech-rate]").forEach((button) => {
        button.addEventListener("click", () => {
          stopSpeech();
          state.speechRate = Number(button.dataset.speechRate);
          document.querySelectorAll("button[data-speech-rate]").forEach((item) => {
            const selected = item === button;
            item.classList.toggle("selected", selected);
            item.setAttribute("aria-pressed", String(selected));
          });
        });
      });

      speechVolume.addEventListener("input", () => {
        stopSpeech();
        const value = Number(speechVolume.value);
        state.speechVolume = value / 10;
        volumeValue.value = String(value);
        volumeValue.textContent = String(value);
      });

      autoplayButton.addEventListener("click", () => {
        state.autoSpeech = !state.autoSpeech;
        autoplayButton.classList.toggle("selected", state.autoSpeech);
        autoplayButton.setAttribute("aria-pressed", String(state.autoSpeech));
        autoplayButton.textContent = state.autoSpeech ? "じどう: あり" : "じどう: なし";
      });

      startButton.addEventListener("click", startQuiz);
      document.querySelectorAll(".home-button, #home-button").forEach((button) => button.addEventListener("click", showHome));
      document.querySelectorAll(".fullscreen-button, #fullscreen-button").forEach((button) => button.addEventListener("click", toggleFullscreen));
      displaySizeButton.addEventListener("click", () => {
        state.manualCompact = !state.manualCompact;
        syncQuizDensity();
      });
      speakQuestionButton.addEventListener("click", speakQuestionAudio);
      speakAnswerButton.addEventListener("click", speakAnswerAudio);
      document.getElementById("answer").addEventListener("click", toggleAnswer);
      document.getElementById("next").addEventListener("click", nextQuestion);
      document.getElementById("previous").addEventListener("click", previousQuestion);
      document.getElementById("chart-previous").addEventListener("click", () => moveChart(-1));
      document.getElementById("chart-next").addEventListener("click", () => moveChart(1));
      document.getElementById("chart-tabs").addEventListener("click", (event) => {
        const button = event.target.closest("button[data-chart-counter]");
        if (!button) return;
        state.chartIndex = counterKeys.indexOf(button.dataset.chartCounter);
        renderChart();
      });
      document.getElementById("reading-body").addEventListener("click", (event) => {
        const button = event.target.closest("button[data-reading]");
        if (!button) return;
        const { reading, number } = button.dataset;
        voice.play(reading, button, state, countSpeech(counterKeys[state.chartIndex], Number(number), reading));
      });

      document.addEventListener("keydown", (event) => {
        if (quiz.classList.contains("active")) {
          if (event.code === "Space" || event.code === "Enter") {
            if (event.target.closest?.(".reading-choice, .speech-action")) return;
            event.preventDefault();
            toggleAnswer();
          } else if (event.code === "ArrowRight") {
            event.preventDefault();
            nextQuestion();
          } else if (event.code === "ArrowLeft") {
            event.preventDefault();
            previousQuestion();
          } else if (event.code === "Escape" && !document.fullscreenElement) {
            showHome();
          }
        } else if (chart.classList.contains("active")) {
          if (event.code === "ArrowRight") {
            event.preventDefault();
            moveChart(1);
          } else if (event.code === "ArrowLeft") {
            event.preventDefault();
            moveChart(-1);
          } else if (event.code === "Escape" && !document.fullscreenElement) {
            showHome();
          }
        }
      });

      voice.configure(state);
      syncQuizDensity();
      window.addEventListener("resize", syncQuizDensity);
      window.visualViewport?.addEventListener("resize", syncQuizDensity);
      document.addEventListener("fullscreenchange", syncQuizDensity);
      updateModeSetup();
      syncCounterButtons();
    })();
