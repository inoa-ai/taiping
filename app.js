const cards = [
  {
    category: "foundation",
    badge: "AI基礎",
    term: "AI（人工知能）",
    target: "人工知能は人間の知的な働きをコンピュータで実現する技術です",
    meaning: "AIは、人間の知的な働きをコンピュータで実現しようとする技術や研究分野です。",
    knowledge: "AIの定義、ロボットとの違い、AIが機能するための要素は基礎として問われます。"
  },
  {
    category: "foundation",
    badge: "AI基礎",
    term: "機械学習",
    target: "機械学習はデータから規則性を学び予測や分類を行います",
    meaning: "データから規則性や判断基準を学び、未知のデータに対して予測や分類を行う仕組みです。",
    knowledge: "ルールベースは人が規則を与える方式、機械学習はデータから規則性を獲得する方式です。"
  },
  {
    category: "foundation",
    badge: "AI基礎",
    term: "教師あり学習",
    target: "教師あり学習は正解ラベル付きデータで分類や回帰を学習します",
    meaning: "正解ラベル付きデータで学習し、分類や回帰の精度を高める代表的な機械学習手法です。",
    knowledge: "教師あり学習、教師なし学習、強化学習の違いは頻出の整理ポイントです。"
  },
  {
    category: "foundation",
    badge: "AI基礎",
    term: "教師なし学習",
    target: "教師なし学習は正解なしのデータから隠れた構造を見つけます",
    meaning: "正解ラベルなしのデータから、似たもの同士のまとまりや潜在的な構造を見つけます。",
    knowledge: "クラスタリングや次元削減は、教師なし学習の代表例です。"
  },
  {
    category: "foundation",
    badge: "AI基礎",
    term: "強化学習",
    target: "強化学習は報酬を最大化する行動を試行錯誤で学びます",
    meaning: "エージェントが行動し、報酬を最大化するように試行錯誤で学習します。",
    knowledge: "強化学習では、環境、状態、行動、報酬の関係を理解します。"
  },
  {
    category: "foundation",
    badge: "AI基礎",
    term: "ニューラルネットワーク",
    target: "ニューラルネットワークは重みを調整してパターンを学習します",
    meaning: "人工ニューロンを層状につなぎ、重みを調整しながら複雑なパターンを学習します。",
    knowledge: "重み、ノード、層、ディープラーニングの関係を言葉で説明できると強いです。"
  },
  {
    category: "foundation",
    badge: "AI基礎",
    term: "過学習",
    target: "過学習は学習データに合わせすぎて未知データに弱くなる状態です",
    meaning: "学習データに合わせすぎて、未知のデータに対する性能が下がる状態です。",
    knowledge: "正則化、ドロップアウト、データ拡張などは過学習を抑える方法です。"
  },
  {
    category: "foundation",
    badge: "AI基礎",
    term: "AIブーム",
    target: "第二次AIブームではエキスパートシステムが注目されました",
    meaning: "第一次は探索と推論、第二次はエキスパートシステム、第三次は機械学習とビッグデータが軸です。",
    knowledge: "AIの歴史は、探索・推論、知識表現、機械学習という流れで押さえます。"
  },
  {
    category: "generative",
    badge: "生成AI",
    term: "生成AI",
    target: "生成AIは文章や画像や音声などの新しいコンテンツを作ります",
    meaning: "文章、画像、音声、動画、コードなど、新しいコンテンツを生成するAIです。",
    knowledge: "生成AIは便利な一方、誤情報、権利侵害、情報漏えいなどのリスク管理も必要です。"
  },
  {
    category: "generative",
    badge: "生成AI",
    term: "Transformer",
    target: "Transformerは自己注意機構で文脈中の重要な関係を捉えます",
    meaning: "Self-Attentionにより、入力内の重要な関係を捉える深層学習モデルの構造です。",
    knowledge: "LLMやBERT、GPT系モデルを理解する土台として、TransformerとAttentionは重要語です。"
  },
  {
    category: "generative",
    badge: "生成AI",
    term: "大規模言語モデル",
    target: "大規模言語モデルは文脈に続くトークンを予測して文章を生成します",
    meaning: "大量のテキストで学習し、文脈に続く単語やトークンを予測しながら文章を生成します。",
    knowledge: "LLM、プレトレーニング、ファインチューニング、プロンプトの関係を整理しましょう。"
  },
  {
    category: "generative",
    badge: "生成AI",
    term: "ハルシネーション",
    target: "ハルシネーションはもっともらしいが事実と異なる出力のことです",
    meaning: "AIがもっともらしいが事実と異なる内容を出力してしまう現象です。",
    knowledge: "生成AIの出力は必ずしも正確ではありません。重要用途では根拠確認が必要です。"
  },
  {
    category: "generative",
    badge: "生成AI",
    term: "RAG",
    target: "RAGは検索で得た外部情報を使って生成AIが回答を作る方式です",
    meaning: "検索で外部情報を取り出し、その情報を使って生成AIが回答を作る方式です。",
    knowledge: "RAGでは、チャンク、ベクトルデータベース、検索拡張生成をセットで覚えます。"
  },
  {
    category: "generative",
    badge: "生成AI",
    term: "AIエージェント",
    target: "AIエージェントは目標に向けて計画し外部ツールも活用します",
    meaning: "目標に向けて計画を立て、必要に応じて外部ツールを使いながら処理を進めるAIです。",
    knowledge: "AIエージェントは、MCPなどの外部連携とあわせて近年の重要トピックです。"
  },
  {
    category: "generative",
    badge: "生成AI",
    term: "GAN",
    target: "GANは生成器と識別器を競わせて本物らしいデータを作ります",
    meaning: "生成器と識別器を競わせることで、より本物らしいデータ生成を目指すモデルです。",
    knowledge: "GAN、VAE、RNN、LSTM、Transformerは生成モデルの流れとして比較できます。"
  },
  {
    category: "risk",
    badge: "リスクと法律",
    term: "情報漏えい",
    target: "公開型AIに個人情報や機密情報を入力してはいけません",
    meaning: "公開型AIに個人情報や機密情報を入力すると、意図しない共有や漏えいにつながるおそれがあります。",
    knowledge: "生成AI活用では、入力してよい情報と入力してはいけない情報の線引きが重要です。"
  },
  {
    category: "risk",
    badge: "リスクと法律",
    term: "個人情報保護法",
    target: "個人情報は本人を識別できる情報で慎重な取り扱いが必要です",
    meaning: "氏名、住所、識別符号、要配慮個人情報などを適切に管理するための法律です。",
    knowledge: "個人情報、要配慮個人情報、匿名加工情報、マスキングはセットで覚えます。"
  },
  {
    category: "risk",
    badge: "リスクと法律",
    term: "著作権",
    target: "AI生成物でも既存著作物に似ていれば著作権侵害のリスクがあります",
    meaning: "AI生成物でも、既存著作物に依拠し類似していれば権利侵害のリスクがあります。",
    knowledge: "出力物の事実確認だけでなく、著作権、肖像権、商標権などの確認も必要です。"
  },
  {
    category: "risk",
    badge: "リスクと法律",
    term: "ディープフェイク",
    target: "ディープフェイクは偽情報やなりすましに悪用される危険があります",
    meaning: "AIで人物の顔や声を偽造し、偽情報やなりすましに悪用されるリスクがあります。",
    knowledge: "ディープフェイクは、偽情報、名誉毀損、詐欺、社会的混乱のリスクと結びつきます。"
  },
  {
    category: "risk",
    badge: "リスクと法律",
    term: "AI社会原則",
    target: "AI社会原則では人間中心安全性公平性透明性が重視されます",
    meaning: "人間中心、安全性、公平性、透明性、アカウンタビリティなどを重視する考え方です。",
    knowledge: "AI社会原則やAI事業者ガイドラインは、安全なAI活用の判断軸です。"
  },
  {
    category: "risk",
    badge: "リスクと法律",
    term: "AI新法",
    target: "AI新法は人工知能関連技術の研究開発と活用の推進に関する法律です",
    meaning: "人工知能関連技術の研究開発と活用の推進に関する日本の法律です。",
    knowledge: "2026年向け範囲では、AI新法の必要性、基本構造、具体的リスクが追加論点です。"
  },
  {
    category: "prompt",
    badge: "プロンプト",
    term: "プロンプト",
    target: "プロンプトは目的条件文脈入力データ出力形式を伝える指示文です",
    meaning: "生成AIに対して、目的、条件、文脈、入力データ、出力形式などを伝える指示文です。",
    knowledge: "Instruction、Context、Input Data、Output Indicatorを分けて考えると作りやすくなります。"
  },
  {
    category: "prompt",
    badge: "プロンプト",
    term: "ゼロショット",
    target: "ゼロショットは例を示さず指示だけでAIに作業させる方法です",
    meaning: "例を示さず、指示だけでAIにタスクを実行させるプロンプティングです。",
    knowledge: "ゼロショットとフューショットの違いは、例を提示するかどうかです。"
  },
  {
    category: "prompt",
    badge: "プロンプト",
    term: "フューショット",
    target: "フューショットは入出力例を示して回答形式を学ばせる方法です",
    meaning: "望ましい入出力例をいくつか示し、AIに回答形式や判断基準を学ばせる方法です。",
    knowledge: "出力の安定性を上げたいとき、フューショットは実務でも使いやすい技法です。"
  },
  {
    category: "prompt",
    badge: "プロンプト",
    term: "Temperature",
    target: "Temperatureは生成AIの出力の多様さやランダム性を調整します",
    meaning: "値を上げるほど出力が多様になり、下げるほど安定しやすくなる生成設定です。",
    knowledge: "TemperatureやTop-pは、LLMの出力のばらつきを調整するパラメータです。"
  },
  {
    category: "prompt",
    badge: "プロンプト",
    term: "LLMの苦手なこと",
    target: "LLMは正確な文字数指定や計算や最新情報の確認を苦手とする場合があります",
    meaning: "LLMは正確な文字数指定、計算、最新情報、厳密な事実確認を苦手とする場合があります。",
    knowledge: "計算や最新情報は専用ツールや一次情報で確認する姿勢が重要です。"
  }
];

const storageKey = "ai-passport-typing-arena-board";
const survivalApiUrl = "https://taiping-survival-leaderboard.inoa-ai.workers.dev";
const state = {
  active: false,
  mode: "challenge",
  score: 0,
  challengeCount: 5,
  maxMistakes: 10,
  elapsed: 0,
  combo: 0,
  typed: 0,
  mistakes: 0,
  completed: 0,
  deck: [],
  card: null,
  cardMistakes: 0,
  lastValue: "",
  composing: false,
  startedAt: 0,
  questionStartedAt: 0,
  questionLimit: 0,
  timeoutHandled: false,
  timerId: null,
  nextId: null,
  pendingResult: null,
  savedResult: false
};

const els = {
  primaryMetricLabel: document.querySelector("#primaryMetricLabel"),
  score: document.querySelector("#scoreValue"),
  questionMetricLabel: document.querySelector("#questionMetricLabel"),
  question: document.querySelector("#questionValue"),
  accuracy: document.querySelector("#accuracyValue"),
  combo: document.querySelector("#comboValue"),
  player: document.querySelector("#playerName"),
  mode: document.querySelector("#modeSelect"),
  questionCount: document.querySelector("#questionCountSelect"),
  category: document.querySelector("#categorySelect"),
  start: document.querySelector("#startButton"),
  resetBoard: document.querySelector("#resetBoardButton"),
  dots: document.querySelector("#challengeDots"),
  elapsed: document.querySelector("#elapsedText"),
  badge: document.querySelector("#categoryBadge"),
  term: document.querySelector("#termTitle"),
  meaning: document.querySelector("#termMeaning"),
  target: document.querySelector("#targetText"),
  input: document.querySelector("#typingInput"),
  progress: document.querySelector("#progressBar"),
  feedback: document.querySelector("#feedbackText"),
  speed: document.querySelector("#speedText"),
  knowledgeTitle: document.querySelector("#knowledgeTitle"),
  knowledgeBody: document.querySelector("#knowledgeBody"),
  leaderboardLabel: document.querySelector("#leaderboardLabel"),
  leaderboardTitle: document.querySelector("#leaderboardTitle"),
  board: document.querySelector("#leaderboardList"),
  result: document.querySelector("#resultPanel"),
  resultTitle: document.querySelector("#resultTitle"),
  resultScore: document.querySelector("#resultScore"),
  resultAccuracy: document.querySelector("#resultAccuracy"),
  resultSpeed: document.querySelector("#resultSpeed"),
  saveScore: document.querySelector("#saveScoreButton"),
  skipSave: document.querySelector("#skipSaveButton")
};

function shuffle(items) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function getFilteredCards() {
  if (els.category.value === "all") {
    return cards;
  }
  return cards.filter((card) => card.category === els.category.value);
}

function normalizeText(value) {
  return value.normalize("NFKC").toLowerCase();
}

function getFirstMismatchIndex(value, target) {
  const length = Math.min(value.length, target.length);
  for (let i = 0; i < length; i += 1) {
    if (value[i] !== target[i]) {
      return i;
    }
  }
  return value.length > target.length ? target.length : -1;
}

function getInsertedText(previous, next) {
  let prefix = 0;
  while (prefix < previous.length && prefix < next.length && previous[prefix] === next[prefix]) {
    prefix += 1;
  }

  let suffix = 0;
  while (
    suffix < previous.length - prefix &&
    suffix < next.length - prefix &&
    previous[previous.length - 1 - suffix] === next[next.length - 1 - suffix]
  ) {
    suffix += 1;
  }

  return {
    start: prefix,
    text: next.slice(prefix, next.length - suffix)
  };
}

function accuracy() {
  if (state.typed === 0) {
    return 100;
  }
  return Math.max(0, Math.round(((state.typed - state.mistakes) / state.typed) * 100));
}

function charsPerMinute() {
  if (!state.startedAt) {
    return 0;
  }
  const elapsedMinutes = Math.max((Date.now() - state.startedAt) / 60000, 1 / 60000);
  return Math.min(5000, Math.round(state.typed / elapsedMinutes));
}

function isSurvivalMode() {
  return state.mode === "survival";
}

function getQuestionTimeLimit(card) {
  const chars = normalizeText(card.target).length;
  return Math.ceil(Math.max(20, Math.min(55, 10 + chars * 0.85)));
}

function getQuestionRemainingSeconds() {
  if (!isSurvivalMode() || !state.active || !state.card || !state.questionStartedAt) {
    return state.questionLimit;
  }
  const elapsedSeconds = (Date.now() - state.questionStartedAt) / 1000;
  return Math.max(0, Math.ceil(state.questionLimit - elapsedSeconds));
}

function updateChallengeDots() {
  els.dots.textContent = "";
  if (isSurvivalMode()) {
    for (let i = 0; i < state.maxMistakes; i += 1) {
      const dot = document.createElement("span");
      dot.className = "challenge-dot";
      if (i < state.mistakes) {
        dot.classList.add("wrong-dot");
      }
      dot.textContent = "×";
      els.dots.append(dot);
    }
    return;
  }

  for (let i = 0; i < state.challengeCount; i += 1) {
    const dot = document.createElement("span");
    dot.className = "challenge-dot";
    if (i < state.completed) {
      dot.classList.add("done");
    } else if (i === state.completed && state.active) {
      dot.classList.add("current");
    }
    dot.textContent = String(i + 1);
    els.dots.append(dot);
  }
}

function updateStats() {
  if (isSurvivalMode()) {
    els.primaryMetricLabel.textContent = "突破数";
    els.questionMetricLabel.textContent = "ミス";
    els.score.textContent = String(state.completed);
    els.question.textContent = `${Math.min(state.mistakes, state.maxMistakes)}/${state.maxMistakes}`;
  } else {
    els.primaryMetricLabel.textContent = "得点";
    els.questionMetricLabel.textContent = "問題";
    els.score.textContent = String(state.score);
    els.question.textContent = `${Math.min(state.completed + (state.active ? 1 : 0), state.challengeCount)}/${state.challengeCount}`;
  }
  els.accuracy.textContent = `${accuracy()}%`;
  els.combo.textContent = String(state.combo);
  els.speed.textContent = `文字/分 ${charsPerMinute()}`;
  els.elapsed.textContent = isSurvivalMode()
    ? `残り ${getQuestionRemainingSeconds()}秒 / 経過 ${state.elapsed}秒`
    : `経過 ${state.elapsed}秒`;
  updateChallengeDots();
}

function renderTarget(value = "") {
  const target = state.card ? state.card.target : "AIリテラシー";
  const normalizedTarget = normalizeText(target);
  const normalized = normalizeText(value);
  const mismatchIndex = getFirstMismatchIndex(normalized, normalizedTarget);
  const correctLength = mismatchIndex === -1 ? normalized.length : mismatchIndex;
  els.target.textContent = "";

  [...target].forEach((letter, index) => {
    const span = document.createElement("span");
    span.className = "char";
    span.textContent = letter === " " ? "\u00a0" : letter;

    if (index < correctLength) {
      span.classList.add("done");
    } else if (index === mismatchIndex) {
      span.classList.add("wrong");
    } else if (mismatchIndex === -1 && index === normalized.length) {
      span.classList.add("current");
    }

    els.target.append(span);
  });

  const progress = Math.min(100, Math.round((correctLength / target.length) * 100));
  els.progress.style.width = `${progress}%`;
}

function showCard(card) {
  state.card = card;
  state.cardMistakes = 0;
  state.lastValue = "";
  state.timeoutHandled = false;
  if (isSurvivalMode()) {
    state.questionLimit = getQuestionTimeLimit(card);
    state.questionStartedAt = Date.now();
  } else {
    state.questionLimit = 0;
    state.questionStartedAt = 0;
  }
  els.badge.textContent = card.badge;
  els.term.textContent = card.term;
  els.meaning.textContent = card.meaning;
  els.knowledgeTitle.textContent = card.term;
  els.knowledgeBody.textContent = card.knowledge;
  els.input.value = "";
  renderTarget();
  updateStats();
}

function nextCard() {
  if (!state.active) {
    return;
  }
  if (!isSurvivalMode() && state.completed >= state.challengeCount) {
    endGame();
    return;
  }
  if (state.deck.length === 0) {
    state.deck = shuffle(getFilteredCards());
  }
  showCard(state.deck.pop());
  els.input.focus();
}

function completeCard() {
  if (isSurvivalMode()) {
    state.timeoutHandled = true;
  }
  const cleanRun = state.cardMistakes === 0;
  const cardAccuracy = Math.max(0.35, 1 - state.cardMistakes / Math.max(state.card.target.length, 1));
  const base = state.card.target.length * 10;
  const comboBonus = Math.min(360, state.combo * 28);
  const cleanBonus = cleanRun ? 140 : 0;
  const gained = Math.round(base * cardAccuracy + comboBonus + cleanBonus);

  if (!isSurvivalMode()) {
    state.score += gained;
  }
  state.combo += 1;
  state.completed += 1;
  els.feedback.textContent = cleanRun
    ? `+${gained}  ノーミス。次の知識ノードへ進みます。`
    : `+${gained}  クリア。修正した文字も学習ログに入りました。`;
  updateStats();

  clearTimeout(state.nextId);
  state.nextId = setTimeout(() => {
    if (!isSurvivalMode() && state.completed >= state.challengeCount) {
      endGame();
    } else {
      nextCard();
    }
  }, 420);
}

function handleInput(event) {
  if (!state.active || !state.card || state.composing || state.timeoutHandled) {
    return;
  }

  const value = normalizeText(event.target.value);
  const target = normalizeText(state.card.target);

  const inserted = getInsertedText(state.lastValue, value);
  if (inserted.text.length > 0) {
    [...inserted.text].forEach((letter, offset) => {
      const index = inserted.start + offset;
      state.typed += 1;
      if (letter !== target[index]) {
        state.mistakes += 1;
        state.cardMistakes += 1;
        state.combo = 0;
      }
    });
  }

  const mismatchIndex = getFirstMismatchIndex(value, target);
  if (mismatchIndex !== -1) {
    els.feedback.textContent = `${mismatchIndex + 1}文字目を修正すると、そこから続けられます。`;
  } else {
    els.feedback.textContent = "いいリズムです。意味も一緒に目で追いましょう。";
  }

  state.lastValue = value;
  renderTarget(event.target.value);
  updateStats();

  if (isSurvivalMode() && state.mistakes >= state.maxMistakes) {
    endGame();
    return;
  }

  if (value === target) {
    completeCard();
  }
}

function handleQuestionTimeout() {
  if (!state.active || !isSurvivalMode() || !state.card || state.timeoutHandled) {
    return;
  }

  state.timeoutHandled = true;
  els.feedback.textContent = "時間切れです。耐久モードを終了します。";
  endGame("timeout");
}

function startGame() {
  clearInterval(state.timerId);
  clearTimeout(state.nextId);

  state.active = true;
  state.mode = els.mode.value;
  state.score = 0;
  state.challengeCount = Number(els.questionCount.value);
  state.elapsed = 0;
  state.combo = 0;
  state.typed = 0;
  state.mistakes = 0;
  state.completed = 0;
  state.startedAt = Date.now();
  state.questionStartedAt = 0;
  state.questionLimit = 0;
  state.timeoutHandled = false;
  state.pendingResult = null;
  state.savedResult = false;
  state.deck = shuffle(getFilteredCards());

  els.result.hidden = true;
  els.saveScore.disabled = false;
  els.saveScore.textContent = "ランキングに登録";
  els.input.disabled = false;
  els.start.textContent = "再スタート";
  els.feedback.textContent = isSurvivalMode()
    ? "10ミス耐久開始。各問題の制限時間内に何問突破できるか挑戦です。"
    : `${state.challengeCount}問チャレンジ開始。正確さを優先していきましょう。`;
  updateStats();
  nextCard();

  state.timerId = setInterval(() => {
    state.elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
    if (isSurvivalMode() && getQuestionRemainingSeconds() <= 0) {
      handleQuestionTimeout();
      return;
    }
    updateStats();
  }, 500);
}

function buildResult() {
  return {
    name: (els.player.value || "プレイヤー").trim().slice(0, 14) || "プレイヤー",
    mode: state.mode,
    score: state.score,
    accuracy: accuracy(),
    speed: charsPerMinute(),
    completed: state.completed,
    questions: isSurvivalMode() ? state.completed : state.challengeCount,
    mistakes: state.mistakes,
    elapsed: Math.max(1, state.elapsed),
    date: new Date().toLocaleDateString("ja-JP")
  };
}

function endGame(reason = "complete") {
  if (!state.active) {
    return;
  }

  state.active = false;
  clearInterval(state.timerId);
  clearTimeout(state.nextId);
  state.timeoutHandled = true;
  state.elapsed = Math.floor((Date.now() - state.startedAt) / 1000);
  state.pendingResult = buildResult();

  els.input.disabled = true;
  els.start.textContent = "開始";
  els.progress.style.width = "0%";
  els.feedback.textContent = isSurvivalMode()
    ? reason === "timeout"
      ? "時間切れ。突破数を共有ランキングに登録できます。"
      : "10ミス到達。突破数を共有ランキングに登録できます。"
    : "チャレンジ完了。ランキングに登録するか選べます。";

  showResult(state.pendingResult);
  updateStats();
}

function showResult(result) {
  els.result.hidden = false;
  if (result.mode === "survival") {
    els.resultTitle.textContent =
      result.completed >= 20 ? "耐久ニューラル級です" : result.completed >= 10 ? "かなり粘りました" : "耐久トレーニング完了";
    els.resultScore.textContent = `突破数 ${result.completed}問`;
    els.resultAccuracy.textContent = `ミス ${result.mistakes}/${state.maxMistakes}`;
    els.resultSpeed.textContent = `${result.elapsed}秒 / ${result.speed}文字/分`;
    els.saveScore.textContent = "共有ランキングに登録";
    return;
  }

  els.resultTitle.textContent =
    result.score >= 6500 ? "ニューラル級の集中力です" : result.score >= 3600 ? "かなり良いスキャン速度です" : "トレーニング完了";
  els.resultScore.textContent = `得点 ${result.score}`;
  els.resultAccuracy.textContent = `正確率 ${result.accuracy}%`;
  els.resultSpeed.textContent = `${result.questions}問 / ${result.elapsed}秒 / ${result.speed}文字/分`;
  els.saveScore.textContent = "ランキングに登録";
}

function getBoard() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    return [];
  }
}

function saveLocalScore(result) {
  const board = getBoard();
  board.push(result);
  board.sort((a, b) => b.score - a.score || b.accuracy - a.accuracy || b.speed - a.speed);
  localStorage.setItem(storageKey, JSON.stringify(board.slice(0, 10)));
}

async function submitSurvivalScore(result) {
  const response = await fetch(`${survivalApiUrl}/scores`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: result.name,
      completed: result.completed,
      accuracy: result.accuracy,
      speed: result.speed,
      elapsed: result.elapsed
    })
  });

  if (!response.ok) {
    throw new Error("failed_to_submit_score");
  }

  return response.json();
}

async function fetchSurvivalLeaderboard() {
  const response = await fetch(`${survivalApiUrl}/leaderboard`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("failed_to_fetch_leaderboard");
  }
  return response.json();
}

async function registerPendingScore() {
  if (!state.pendingResult || state.savedResult) {
    return;
  }

  els.saveScore.disabled = true;
  els.saveScore.textContent = "登録中...";

  try {
    if (state.pendingResult.mode === "survival") {
      await submitSurvivalScore(state.pendingResult);
      els.feedback.textContent = "共有ランキングに登録しました。";
    } else {
      saveLocalScore(state.pendingResult);
      els.feedback.textContent = "ランキングに登録しました。";
    }
    state.savedResult = true;
    els.saveScore.textContent = "登録済み";
    await renderLeaderboard();
  } catch {
    els.saveScore.disabled = false;
    els.saveScore.textContent = state.pendingResult.mode === "survival" ? "共有ランキングに登録" : "ランキングに登録";
    els.feedback.textContent = "ランキング登録に失敗しました。通信状態を確認してもう一度試してください。";
  }
}

function skipPendingScore() {
  if (!state.pendingResult || state.savedResult) {
    return;
  }
  els.result.hidden = true;
  els.feedback.textContent = "ランキング登録をスキップしました。もう一度挑戦できます。";
  state.pendingResult = null;
}

async function renderLeaderboard() {
  if (els.mode.value === "survival") {
    await renderSurvivalLeaderboard();
    return;
  }

  els.leaderboardLabel.textContent = "ローカルランキング";
  els.leaderboardTitle.textContent = "通常 上位10件";
  const board = getBoard();
  els.board.textContent = "";

  if (board.length === 0) {
    const empty = document.createElement("li");
    empty.innerHTML = '<div class="rank-row"><strong>まだ記録がありません</strong><span>登録は結果画面から</span></div>';
    els.board.append(empty);
    return;
  }

  board.forEach((entry) => {
    const item = document.createElement("li");
    const row = document.createElement("div");
    const name = document.createElement("strong");
    const score = document.createElement("span");

    row.className = "rank-row";
    name.textContent = `${entry.name} / ${entry.questions || entry.completed}問`;
    score.textContent = `${entry.score}点 / 正確率${entry.accuracy}% / ${entry.speed || entry.wpm || 0}文字/分`;
    row.append(name, score);
    item.append(row);
    els.board.append(item);
  });
}

async function renderSurvivalLeaderboard() {
  els.leaderboardLabel.textContent = "共有ランキング";
  els.leaderboardTitle.textContent = "10ミス耐久 上位10件";
  els.board.textContent = "";

  const loading = document.createElement("li");
  loading.innerHTML = '<div class="rank-row"><strong>読み込み中...</strong><span>online</span></div>';
  els.board.append(loading);

  try {
    const data = await fetchSurvivalLeaderboard();
    const scores = Array.isArray(data.scores) ? data.scores : [];
    els.board.textContent = "";

    if (scores.length === 0) {
      const empty = document.createElement("li");
      empty.innerHTML = '<div class="rank-row"><strong>まだ記録がありません</strong><span>耐久モードで登録</span></div>';
      els.board.append(empty);
      return;
    }

    scores.forEach((entry) => {
      const item = document.createElement("li");
      const row = document.createElement("div");
      const name = document.createElement("strong");
      const score = document.createElement("span");

      row.className = "rank-row";
      name.textContent = `${entry.name} / ${entry.completed}問突破`;
      score.textContent = `正確率${entry.accuracy}% / ${entry.speed}文字/分 / ${entry.elapsed}秒`;
      row.append(name, score);
      item.append(row);
      els.board.append(item);
    });
  } catch {
    els.board.textContent = "";
    const error = document.createElement("li");
    error.innerHTML = '<div class="rank-row"><strong>共有ランキングを取得できません</strong><span>通信確認</span></div>';
    els.board.append(error);
  }
}

function resetBoard() {
  if (els.mode.value === "survival") {
    els.feedback.textContent = "共有ランキングはこの画面から初期化できません。通常モードのローカル記録だけ初期化できます。";
    return;
  }
  localStorage.removeItem(storageKey);
  renderLeaderboard();
  els.feedback.textContent = "ランキングを初期化しました。";
}

function syncModeControls() {
  state.mode = els.mode.value;
  els.questionCount.disabled = els.mode.value === "survival";
  if (els.mode.value === "survival") {
    els.feedback.textContent = state.active
      ? "耐久モードを選びました。再スタートで10ミス耐久が始まります。"
      : "10ミス耐久は、ミス10回までに突破した問題数で競います。";
  } else if (!state.active) {
    els.feedback.textContent = "5問または10問のチャレンジを選んで開始してください。";
  }
  updateStats();
  renderLeaderboard();
}

function setupCanvas() {
  const canvas = document.querySelector("#networkCanvas");
  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(120, Math.max(52, Math.round(width / 12)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: Math.random() * 1.8 + 0.8
    }));
  }

  function drawGrid() {
    ctx.strokeStyle = "rgba(98, 241, 255, 0.08)";
    ctx.lineWidth = 1;
    const gap = 48;
    for (let x = 0; x < width; x += gap) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gap) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    drawGrid();

    for (const point of particles) {
      if (!reduceMotion) {
        point.x += point.vx;
        point.y += point.vy;
      }
      if (point.x < -20) point.x = width + 20;
      if (point.x > width + 20) point.x = -20;
      if (point.y < -20) point.y = height + 20;
      if (point.y > height + 20) point.y = -20;
    }

    for (let i = 0; i < particles.length; i += 1) {
      for (let j = i + 1; j < particles.length; j += 1) {
        const a = particles[i];
        const b = particles[j];
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        if (distance < 128) {
          ctx.strokeStyle = `rgba(98, 241, 255, ${0.24 - distance / 700})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    for (const point of particles) {
      ctx.fillStyle = "rgba(191, 255, 82, 0.72)";
      ctx.beginPath();
      ctx.arc(point.x, point.y, point.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduceMotion) {
      requestAnimationFrame(draw);
    }
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

els.start.addEventListener("click", startGame);
els.input.addEventListener("input", handleInput);
els.input.addEventListener("compositionstart", () => {
  state.composing = true;
});
els.input.addEventListener("compositionend", (event) => {
  state.composing = false;
  handleInput(event);
});
els.resetBoard.addEventListener("click", resetBoard);
els.saveScore.addEventListener("click", registerPendingScore);
els.skipSave.addEventListener("click", skipPendingScore);
els.mode.addEventListener("change", syncModeControls);
els.questionCount.addEventListener("change", () => {
  if (!state.active) {
    state.challengeCount = Number(els.questionCount.value);
    updateStats();
  } else {
    els.feedback.textContent = "問題数を変更しました。再スタートで新しい設定が反映されます。";
  }
});
els.category.addEventListener("change", () => {
  if (!state.active) {
    state.deck = shuffle(getFilteredCards());
    showCard(state.deck.pop());
  } else {
    els.feedback.textContent = "範囲を変更しました。再スタートで新しい設定が反映されます。";
  }
});

state.challengeCount = Number(els.questionCount.value);
renderLeaderboard();
showCard(shuffle(cards).pop());
updateStats();
setupCanvas();
syncModeControls();
