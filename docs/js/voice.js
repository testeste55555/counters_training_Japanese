(() => {
  "use strict";
  const synth = window.speechSynthesis;
  const canSpeak = Boolean(synth && window.SpeechSynthesisUtterance);
  const voice = document.getElementById("voice");
  const preview = document.getElementById("preview");
  const clips = document.getElementById("clips");
  const count = document.getElementById("clip-count");
  const status = document.getElementById("speech-status");
  const error = document.getElementById("audio-error");
  const recordings = new Map();
  let choices = [];
  let active = null;
  let errorTimer;

  // The browser's choice list can arrive asynchronously or change during a session.
  function quality(v) {
    if (/natural|neural|premium|自然|高品質/i.test(v.name)) return 4;
    if (/enhanced|拡張/i.test(v.name)) return 3;
    if (/google/i.test(v.name)) return 2;
    return v.localService ? 1 : 0;
  }

  function loadVoices() {
    const selected = voice.value;
    choices = canSpeak ? synth.getVoices()
      .filter(v => /^ja(?:[-_]|$)/i.test(v.lang))
      .sort((a,b) => quality(b) - quality(a)) : [];
    const label = v => v.name + (v.localService ? "" : "（通信）");
    const automatic = choices.length ? "おまかせ · " + label(choices[0]) : "おまかせ";
    voice.replaceChildren(new Option(automatic, ""), ...choices.map(v => new Option(label(v), v.voiceURI)));
    if (choices.some(v => v.voiceURI === selected)) voice.value = selected;
    voice.disabled = !choices.length;
  }

  function key(text) {
    return text.normalize("NFKC").replace(/[\s。、！？!?,.]/gu, "")
      .replace(/[ァ-ヶ]/gu, c => String.fromCharCode(c.charCodeAt(0) - 96));
  }

  function stop() {
    clearTimeout(errorTimer);
    error.hidden = true;
    const old = active;
    active = null;
    if (!old) return;
    old.button?.classList.remove("speaking");
    if (old.audio) {
      old.audio.pause();
      URL.revokeObjectURL(old.url);
    } else if (canSpeak) {
      synth.cancel();
    }
  }

  function play(text, button, settings, speechText = text) {
    stop();
    if (!text) return;
    const job = { button };
    active = job;
    button?.classList.add("speaking");
    const done = () => {
      if (active !== job) return;
      active = null;
      button?.classList.remove("speaking");
      if (job.url) URL.revokeObjectURL(job.url);
    };
    const fail = () => {
      if (active !== job) return;
      done();
      error.textContent = "おんせいを さいせいできません。こえを かえてください。";
      error.hidden = false;
      errorTimer = setTimeout(() => { error.hidden = true; }, 3500);
    };
    try {
      const file = recordings.get(key(text));
      if (file) {
        job.url = URL.createObjectURL(file);
        job.audio = new Audio(job.url);
        job.audio.volume = settings.speechVolume;
        job.audio.playbackRate = settings.speechRate;
        job.audio.onended = done;
        job.audio.onerror = fail;
        job.audio.play().catch(fail);
        return;
      }
      if (!canSpeak) return fail();
      const utterance = new SpeechSynthesisUtterance(speechText.trim());
      const selected = choices.find(v => v.voiceURI === voice.value) || choices[0];
      if (selected) utterance.voice = selected;
      utterance.lang = "ja-JP";
      utterance.rate = settings.speechRate;
      utterance.volume = settings.speechVolume;
      utterance.onend = done;
      utterance.onerror = fail;
      job.utterance = utterance;
      synth.speak(utterance);
    } catch {
      fail();
    }
  }

  function configure(settings) {
    loadVoices();
    synth?.addEventListener?.("voiceschanged", loadVoices);
    voice.addEventListener("change", stop);
    const questionPreview = document.getElementById("preview-question");
    preview.addEventListener("click", () => play("じゅうまい あります。", preview, settings, "10枚あります。"));
    questionPreview.addEventListener("click", () =>
      play("ますくは なんまい ありますか。", questionPreview, settings, "マスクは何枚ありますか？"));
    function update() {
      count.textContent = recordings.size ? recordings.size + " 件" : "";
      status.textContent = canSpeak ? "" : "この ぶらうざでは ろくおんだけ つかえます。";
      questionPreview.disabled = !canSpeak && !recordings.has(key("ますくはなんまいありますか"));
      preview.disabled = !canSpeak && !recordings.has(key("じゅうまいあります"));
    }
    clips.addEventListener("change", () => {
      stop();
      for (const file of clips.files) {
        if (!/\.(mp3|m4a|wav|webm|ogg)$/i.test(file.name) || !file.size) continue;
        recordings.set(key(file.name.replace(/\.[^.]+$/, "")), file);
      }
      clips.value = "";
      update();
    });
    document.getElementById("forget").addEventListener("click", () => {
      stop();
      recordings.clear();
      update();
    });
    window.addEventListener("pagehide", stop);
    update();
  }

  window.CounterVoice = Object.freeze({ configure, play, stop, available: () => canSpeak || recordings.size > 0 });
})();
