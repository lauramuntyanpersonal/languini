const STORAGE_KEY = 'ukrainian-flashcards-sets-v1';
const WORD_BANK_KEY = 'ukrainian-flashcards-word-bank-v1';
const USERNAME_KEY = 'ukrainian-flashcards-username-v1';
const CONTEXT_PROGRESS_KEY = 'ukrainian-flashcards-context-progress-v1';
const CONJUGATION_USED_WORDS_KEY = 'ukrainian-flashcards-conjugation-used-v1';
const SMASH_HIGH_SCORE_KEY = 'ukrainian-flashcards-smash-high-score-v1';
const SMASH_SCORES_KEY = 'ukrainian-flashcards-smash-scores-v1';
const GAME_STATE_KEY = 'ukrainian-flashcards-game-state-v1';
const CONJUGATION_HISTORY_KEY = 'ukrainian-flashcards-conjugation-history-v1';
const SENTENCE_TRANSLATIONS_KEY = 'ukrainian-flashcards-sentence-translations-v1';

const demoSets = [];

const uploadForm = document.getElementById('upload-form');
const fileInput = document.getElementById('file-input');
const uploadStatus = document.getElementById('upload-status');
const selectionPanel = document.getElementById('selection-panel');
const selectionList = document.getElementById('selection-list');
const createSelectedSetButton = document.getElementById('create-selected-set');
const selectAllRowsButton = document.getElementById('select-all-rows');
const setList = document.getElementById('set-list');
const wordsList = document.getElementById('words-list');
const addSetButton = document.getElementById('add-set-button');
const setBuilder = document.getElementById('set-builder');
const setBuilderList = document.getElementById('set-builder-list');
const setNameInput = document.getElementById('set-name-input');
const chunkSetCheckbox = document.getElementById('chunk-set-checkbox');
const chunkSizeRow = document.getElementById('chunk-size-row');
const setSizeInput = document.getElementById('set-size-input');
const createSetFromWordBankButton = document.getElementById('create-set-from-word-bank');
const closeSetBuilderButton = document.getElementById('close-set-builder');
const app = document.getElementById('app');
const studyPanel = document.getElementById('study-panel');
const flashcard = document.getElementById('flashcard');
const studyTitle = document.getElementById('study-title');
const studyHeaderCopy = document.querySelector('.study-header-copy');
const backButton = document.getElementById('back-button');
const navBackButton = document.getElementById('nav-back-button');
const beginStudyButton = document.getElementById('begin-study-btn');
const contextGameStartButton = document.getElementById('context-game-start-btn');
const conjugationGameStartButton = document.getElementById('conjugation-game-start-btn');
const smashGameStartButton = document.getElementById('smash-game-start-btn');
const studySetHeaderButton = document.getElementById('study-set-header-button');
const studyGameOptions = document.getElementById('study-game-options');
const studySettingsButton = document.getElementById('study-settings-button');
const studySettingsMenu = document.getElementById('study-settings-menu');
const shuffleCardsButton = document.getElementById('shuffle-cards-button');
const smashLanguageToggle = document.getElementById('smash-language-toggle');
const setReviewList = document.getElementById('set-review-list');
const contextGame = document.getElementById('context-game');
const contextGameMeaning = document.getElementById('context-game-meaning');
const contextGamePhrase = document.getElementById('context-game-phrase');
const contextGameRetry = document.getElementById('context-game-retry');
const contextGameAnswer = document.getElementById('context-game-answer');
const contextGameSubmit = document.getElementById('context-game-submit');
const contextGameFeedback = document.getElementById('context-game-feedback');
const contextGameNext = document.getElementById('context-game-next');
const contextGameEnd = document.getElementById('context-game-end');
const contextResults = document.getElementById('context-results');
const contextResultsTitle = document.getElementById('context-results-title');
const contextResultsScore = document.getElementById('context-results-score');
const contextResultsMistakes = document.getElementById('context-results-mistakes');
const contextResultsContinue = document.getElementById('context-results-continue');
const contextConfetti = document.getElementById('context-confetti');
const conjugationGame = document.getElementById('conjugation-game');
const smashGame = document.getElementById('smash-game');
const smashPrompt = document.getElementById('smash-prompt');
const smashRound = document.getElementById('smash-round');
const smashTimer = document.getElementById('smash-timer');
const smashGrid = document.getElementById('smash-grid');
const smashFeedback = document.getElementById('smash-feedback');
const smashResults = document.getElementById('smash-results');
const smashScore = document.getElementById('smash-score');
const smashHighScore = document.getElementById('smash-high-score');
const smashPlayAgain = document.getElementById('smash-play-again');
const smashLeaderboard = document.getElementById('smash-leaderboard');
const listeningGameStartButton = document.getElementById('listening-game-start-btn');
const listeningGame = document.getElementById('listening-game');
const listeningResults = document.getElementById('listening-results');
const listeningRoundLabel = document.getElementById('listening-round');
const listeningPlay = document.getElementById('listening-play');
const listeningAnswer = document.getElementById('listening-answer');
const listeningBank = document.getElementById('listening-bank');
const listeningFeedback = document.getElementById('listening-feedback');
const listeningTranslation = document.getElementById('listening-translation');
const listeningClear = document.getElementById('listening-clear');
const listeningCheck = document.getElementById('listening-check');
const listeningNext = document.getElementById('listening-next');
const listeningScore = document.getElementById('listening-score');
const listeningPlayAgain = document.getElementById('listening-play-again');
const testGameStartButton = document.getElementById('test-game-start-btn');
const testGame = document.getElementById('test-game');
const testResults = document.getElementById('test-results');
const testProgress = document.getElementById('test-progress');
const testProgressBar = document.getElementById('test-progress-bar');
const testMeaning = document.getElementById('test-meaning');
const testFeedback = document.getElementById('test-feedback');
const testNext = document.getElementById('test-next');
const testAnswer = document.getElementById('test-answer');
const testSubmit = document.getElementById('test-submit');
const testResultsTitle = document.getElementById('test-results-title');
const testResultsScore = document.getElementById('test-results-score');
const testResultsMistakes = document.getElementById('test-results-mistakes');
const testRetryButton = document.getElementById('test-retry-btn');
const testRestartButton = document.getElementById('test-restart-btn');
const lmatchGameStartButton = document.getElementById('lmatch-game-start-btn');
const lmatchGame = document.getElementById('lmatch-game');
const lmatchResults = document.getElementById('lmatch-results');
const lmatchRoundLabel = document.getElementById('lmatch-round');
const lmatchTimer = document.getElementById('lmatch-timer');
const lmatchPlay = document.getElementById('lmatch-play');
const lmatchGrid = document.getElementById('lmatch-grid');
const lmatchFeedback = document.getElementById('lmatch-feedback');
const lmatchScore = document.getElementById('lmatch-score');
const lmatchPlayAgain = document.getElementById('lmatch-play-again');
const restartGameButton = document.getElementById('restart-game-button');
const flashcardProgress = document.getElementById('flashcard-progress');
const flashcardProgressBar = document.getElementById('flashcard-progress-bar');
const rateRow = document.getElementById('rate-row');
const knowButton = document.getElementById('know-btn');
const learningButton = document.getElementById('learning-btn');
const flashcardResults = document.getElementById('flashcard-results');
const flashcardResultsTitle = document.getElementById('flashcard-results-title');
const flashcardResultsSummary = document.getElementById('flashcard-results-summary');
const flashcardResultsList = document.getElementById('flashcard-results-list');
const flashcardReviewButton = document.getElementById('flashcard-review-btn');
const flashcardRestartButton = document.getElementById('flashcard-restart-btn');
const conjugationGameTitle = document.getElementById('conjugation-game-title');
const conjugationEnglishToggle = document.getElementById('conjugation-english-toggle');
const conjugationGameEnglish = document.getElementById('conjugation-game-english');
const conjugationGameSentence = document.getElementById('conjugation-game-sentence');
const conjugationGameSubmit = document.getElementById('conjugation-game-submit');
const conjugationNewParagraph = document.getElementById('conjugation-new-paragraph');
const conjugationGameFeedback = document.getElementById('conjugation-game-feedback');
const studyActions = document.querySelector('.study-actions');
const studyFooter = document.querySelector('.study-footer');
const tabButtons = document.querySelectorAll('.tab-button');
const tabPanels = document.querySelectorAll('.tab-panel');
const deleteAllWordsButton = document.getElementById('delete-all-words-button');
const selectWordsButton = document.getElementById('select-words-button');
const wordSelectionBar = document.getElementById('word-selection-bar');
const wordSelectionCount = document.getElementById('word-selection-count');
const selectAllWordsButton = document.getElementById('select-all-words-button');
const deleteSelectedWordsButton = document.getElementById('delete-selected-words-button');
const wordCountLabel = document.getElementById('word-count');
const wordSortSelect = document.getElementById('word-sort-select');
const setSortSelect = document.getElementById('set-sort-select');
const toggleAddWordFormButton = document.getElementById('toggle-add-word-form');
const addWordForm = document.getElementById('add-word-form');
const addWordFrontInput = document.getElementById('add-word-front');
const addWordBackInput = document.getElementById('add-word-back');
const addWordPhraseInput = document.getElementById('add-word-phrase');
const tabBar = document.querySelector('.tab-bar');
const usernameInput = document.getElementById('username-input');
const saveUsernameButton = document.getElementById('save-username-button');
const usernameStatus = document.getElementById('username-status');
const usernameModal = document.getElementById('username-modal');
const startUsernameInput = document.getElementById('start-username-input');
const startSaveUsernameButton = document.getElementById('start-save-username-button');
const syncNowButton = document.getElementById('sync-now-button');
const syncStatus = document.getElementById('sync-status');
const accountButton = document.getElementById('account-button');
const appUpdateButton = document.getElementById('update-button');

const frontText = document.getElementById('front-text');
const backText = document.getElementById('back-text');
const phraseText = document.getElementById('phrase-text');
const phraseTranslation = document.getElementById('phrase-translation');
const noteText = document.getElementById('note-text');
const backSide = document.getElementById('back-side');

let currentSetId = null;
let currentIndex = 0;
let flipped = false;
let currentCards = [];
let pendingUploadRows = [];
let selectedWordIndexes = new Set();
let wordSelectMode = false;
let selectedWordKeys = new Set();
let editingWordKey = null;
let isDraggingWordSelection = false;
let draggingSelectionMode = true;
let contextInitialViewportHeight = null;
let contextProgress = null;
let contextQueue = [];
let conjugationExercise = null;
let conjugationBlankIndex = 0;
let conjugationAnswers = {};
let smashRoundIndex = 0;
let smashScoreValue = 0;
let smashWrongCount = 0;
let smashGameStartedAt = 0;
let smashPromptLanguage = 'en';
let smashCurrentTarget = null;
let smashRoundStartedAt = 0;
let smashTimerId = null;
let smashState = null;
let listeningState = null;
let listeningRound = null;
let testState = null;
let lmatchState = null;
let lmatchHeard = false;
let lmatchTarget = null;
let lmatchWrong = 0;
let lmatchActiveSeconds = 0;
let lmatchRoundStartedAt = 0;
let lmatchTimerId = null;
let testAnswered = false;
let smashActiveSeconds = 0;
let flashState = null;
let activeGame = null;

function readConjugationUsedWords() {
  try {
    const stored = JSON.parse(localStorage.getItem(getScopedKey(CONJUGATION_USED_WORDS_KEY)) || '{}');
    return stored && typeof stored === 'object' ? stored : {};
  } catch (error) {
    return {};
  }
}

function saveConjugationUsedWords(usedWords) {
  localStorage.setItem(getScopedKey(CONJUGATION_USED_WORDS_KEY), JSON.stringify(usedWords));
  if (getCloudConfig()) syncUserDataToCloud();
}

function shuffledCopy(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function getSmashWordType(card) {
  const note = String(card?.note || '').toLowerCase();
  if (/(noun|іменник|существитель)/.test(note)) return 'noun';
  if (/(verb|дієслово|глагол)/.test(note)) return 'verb';
  if (/(adjective|прикметник|прилагатель)/.test(note)) return 'adjective';
  if (/(adverb|прислівник|наречие)/.test(note)) return 'adverb';
  return 'unknown';
}

function formatSmashLabel(value) {
  const text = String(value || '');
  const escaped = escapeHtml(text);
  if (text.length <= 14) return escaped;
  return escaped.replace(/(.{10})(?=.)/g, '$1-<wbr>');
}

function cardKey(card) {
  return card.id || getWordKey(card);
}

function readScopedObject(baseKey) {
  try {
    const stored = JSON.parse(localStorage.getItem(getScopedKey(baseKey)) || '{}');
    return stored && typeof stored === 'object' ? stored : {};
  } catch (error) {
    return {};
  }
}

// Where each game was left, per set. Kept on this device only.
function readGameState(game, setId = currentSetId) {
  return readScopedObject(GAME_STATE_KEY)[setId]?.[game] || null;
}

function saveGameState(game, state) {
  const all = readScopedObject(GAME_STATE_KEY);
  all[currentSetId] = { ...(all[currentSetId] || {}), [game]: state };
  localStorage.setItem(getScopedKey(GAME_STATE_KEY), JSON.stringify(all));
}

function clearGameState(game) {
  const all = readScopedObject(GAME_STATE_KEY);
  if (all[currentSetId]) delete all[currentSetId][game];
  localStorage.setItem(getScopedKey(GAME_STATE_KEY), JSON.stringify(all));
}

function readSmashScores() {
  return readScopedObject(SMASH_SCORES_KEY);
}

// Combines two leaderboards (for example this device and the cloud), keeping the 10 best per set.
function mergeSmashScores(first, second) {
  const merged = {};
  [first, second].forEach((source) => {
    Object.entries(source && typeof source === 'object' ? source : {}).forEach(([setId, entries]) => {
      const seen = new Set((merged[setId] || []).map((entry) => `${entry.date}|${entry.score}`));
      (Array.isArray(entries) ? entries : []).forEach((entry) => {
        if (!entry || !Number.isFinite(entry.score) || seen.has(`${entry.date}|${entry.score}`)) return;
        seen.add(`${entry.date}|${entry.score}`);
        merged[setId] = [...(merged[setId] || []), entry];
      });
    });
  });
  Object.keys(merged).forEach((setId) => {
    merged[setId] = merged[setId].sort((a, b) => a.score - b.score).slice(0, 10);
  });
  return merged;
}

function readConjugationHistory() {
  return readScopedObject(CONJUGATION_HISTORY_KEY);
}

// Remembers the paragraphs made by Conjugation Station so other games can reuse them.
function recordConjugationHistory(exercise) {
  const all = readConjugationHistory();
  const entry = { paragraph: exercise.paragraph, blanks: exercise.blanks, translation: exercise.translation || '', createdAt: Date.now() };
  all[currentSetId] = [entry, ...(all[currentSetId] || [])].slice(0, 30);
  localStorage.setItem(getScopedKey(CONJUGATION_HISTORY_KEY), JSON.stringify(all));
}

function readContextProgress() {
  try {
    const allProgress = JSON.parse(localStorage.getItem(getScopedKey(CONTEXT_PROGRESS_KEY)) || '{}');
    return allProgress && typeof allProgress === 'object' ? allProgress : {};
  } catch (error) {
    return {};
  }
}

function saveContextProgress() {
  localStorage.setItem(getScopedKey(CONTEXT_PROGRESS_KEY), JSON.stringify({
    ...readContextProgress(),
    [currentSetId]: contextProgress,
  }));
  if (getCloudConfig()) syncUserDataToCloud();
}

function toId(value) {
  return `${value.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-` + Date.now().toString(36);
}

function getCurrentUsername() {
  const stored = localStorage.getItem(USERNAME_KEY);
  const username = String(stored || '').trim();
  const safeUsername = username || 'default';
  if (!username) {
    localStorage.setItem(USERNAME_KEY, safeUsername);
  }
  return safeUsername;
}

function removeLegacyDemoSetsFromStorage() {
  const seenKeys = Object.keys(localStorage);

  seenKeys.forEach((key) => {
    if (!key.startsWith('ukrainian-flashcards-sets-v1:')) return;

    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return;

      const cleaned = parsed.filter((set) => {
        if (!set || typeof set !== 'object') return true;
        const name = String(set.name || '').trim().toLowerCase();
        const id = String(set.id || '').trim().toLowerCase();
        return name !== 'daily ukrainian' && name !== 'daily-ukrainian' && id !== 'daily-ukrainian' && id !== 'demo-ukrainian';
      });

      if (cleaned.length !== parsed.length) {
        localStorage.setItem(key, JSON.stringify(cleaned));
      }
    } catch (error) {
      // Ignore malformed legacy storage entries.
    }
  });
}

function setCurrentUsername(username) {
  const safeUsername = String(username || '').trim().replace(/\s+/g, '-').replace(/[^a-zA-Z0-9-_]/g, '');
  const finalUsername = safeUsername || 'default';
  localStorage.setItem(USERNAME_KEY, finalUsername);
  return finalUsername;
}

function hasUsername() {
  return Boolean(getCurrentUsername()) && getCurrentUsername() !== 'default';
}

function ensureUsernamePrompt() {
  const username = getCurrentUsername();
  const shouldShowPrompt = username === 'default';

  if (usernameModal) {
    usernameModal.classList.toggle('hidden', !shouldShowPrompt);
  }

  if (startUsernameInput && shouldShowPrompt) {
    startUsernameInput.value = '';
    startUsernameInput.focus();
  }

  if (usernameInput && !shouldShowPrompt) {
    usernameInput.value = username;
  }

  return !shouldShowPrompt;
}

function getScopedKey(baseKey) {
  return `${baseKey}:${getCurrentUsername()}`;
}

function getCloudConfig() {
  const cfg = window.FLASHCARDS_CONFIG || {};
  if (!cfg.supabaseUrl || !cfg.supabaseAnonKey) {
    return null;
  }
  return cfg;
}

function readScopedJson(baseKey, fallback) {
  try {
    const raw = localStorage.getItem(getScopedKey(baseKey));
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

async function syncUserDataFromCloud() {
  const cfg = getCloudConfig();
  const username = getCurrentUsername();
  if (!cfg || username === 'default') return null;

  try {
    const response = await fetch(`${cfg.supabaseUrl}/rest/v1/flashcards_users?username=eq.${encodeURIComponent(username)}&select=data`, {
      headers: {
        apikey: cfg.supabaseAnonKey,
        Authorization: `Bearer ${cfg.supabaseAnonKey}`,
        Accept: 'application/json',
      },
    });

    if (!response.ok) throw new Error(`Cloud read failed (${response.status}).`);
    const rows = await response.json();
    if (!rows || !rows.length) {
      await syncUserDataToCloud();
      return null;
    }

    const data = rows[0]?.data || { words: [], sets: [] };
    localStorage.setItem(getScopedKey(WORD_BANK_KEY), JSON.stringify(Array.isArray(data.words) ? data.words : []));
    localStorage.setItem(getScopedKey(STORAGE_KEY), JSON.stringify(Array.isArray(data.sets) ? data.sets : []));
    localStorage.setItem(getScopedKey(CONTEXT_PROGRESS_KEY), JSON.stringify(data.contextProgress || {}));
    localStorage.setItem(getScopedKey(CONJUGATION_USED_WORDS_KEY), JSON.stringify(data.conjugationUsedWords || {}));
    localStorage.setItem(getScopedKey(SMASH_SCORES_KEY), JSON.stringify(mergeSmashScores(readSmashScores(), data.smashScores)));
    scheduleSyncWordAudio();

    return data;
  } catch (error) {
    if (syncStatus) syncStatus.textContent = error.message;
    return null;
  }
}

async function syncUserDataToCloud() {
  const cfg = getCloudConfig();
  const username = getCurrentUsername();
  if (!cfg || username === 'default') return null;

  try {
    const localWords = readWordBank();
    const localSets = readSets();
    const contextProgress = readScopedJson(CONTEXT_PROGRESS_KEY, {});
    const conjugationUsedWords = readScopedJson(CONJUGATION_USED_WORDS_KEY, {});
    const smashScores = readSmashScores();
    const payload = {
      username,
      data: {
        words: Array.isArray(localWords) ? localWords : [],
        sets: Array.isArray(localSets) ? localSets : [],
        contextProgress,
        conjugationUsedWords,
        smashScores,
      },
    };

    const response = await fetch(`${cfg.supabaseUrl}/rest/v1/flashcards_users?on_conflict=username`, {
      method: 'POST',
      headers: {
        apikey: cfg.supabaseAnonKey,
        Authorization: `Bearer ${cfg.supabaseAnonKey}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`Cloud save failed (${response.status}): ${await response.text()}`);
    }

    return payload.data;
  } catch (error) {
    if (syncStatus) syncStatus.textContent = error.message;
    return null;
  }
}

function readSets() {
  const key = getScopedKey(STORAGE_KEY);
  const raw = localStorage.getItem(key);
  if (!raw) {
    const fallback = localStorage.getItem(STORAGE_KEY) || JSON.stringify(demoSets);
    localStorage.setItem(key, fallback);
    return JSON.parse(fallback);
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : demoSets;
  } catch (error) {
    return demoSets;
  }
}

function saveSets(sets) {
  localStorage.setItem(getScopedKey(STORAGE_KEY), JSON.stringify(sets));
  if (getCloudConfig()) {
    syncUserDataToCloud();
  }
}

function readWordBank() {
  const key = getScopedKey(WORD_BANK_KEY);
  const raw = localStorage.getItem(key);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function saveWordBank(words) {
  localStorage.setItem(getScopedKey(WORD_BANK_KEY), JSON.stringify(words));
  if (getCloudConfig()) {
    syncUserDataToCloud();
  }
  scheduleSyncWordAudio();
}

function mergeUniqueWordEntries(existingItems, incomingItems) {
  const combined = [...(Array.isArray(existingItems) ? existingItems : []), ...(Array.isArray(incomingItems) ? incomingItems : [])];
  const itemsBySignature = new Map();

  combined.forEach((item) => {
    if (!item || typeof item !== 'object') return false;
    const signature = [
      item.front || '',
      item.back || '',
      item.phrase || '',
      item.note || '',
    ].join('|');

    if (!signature.trim()) return;
    const existing = itemsBySignature.get(signature);
    if (!existing) {
      itemsBySignature.set(signature, item);
      return;
    }

    const enrichedItem = { ...existing };
    Object.entries(item).forEach(([key, value]) => {
      if (!enrichedItem[key] && value) enrichedItem[key] = value;
    });
    itemsBySignature.set(signature, enrichedItem);
  });

  return [...itemsBySignature.values()];
}

function mergeUniqueSets(existingSets, incomingSets) {
  const map = new Map();
  const combined = [...(Array.isArray(existingSets) ? existingSets : []), ...(Array.isArray(incomingSets) ? incomingSets : [])];

  combined.forEach((set) => {
    if (!set || typeof set !== 'object') return;
    const id = set.id || set.name || `${Date.now()}-${Math.random()}`;
    const existing = map.get(id);

    if (!existing) {
      map.set(id, {
        ...set,
        cards: Array.isArray(set.cards) ? [...set.cards] : [],
      });
      return;
    }

    const mergedCards = mergeUniqueWordEntries(existing.cards || [], set.cards || []);
    map.set(id, {
      ...existing,
      ...set,
      cards: mergedCards,
    });
  });

  return [...map.values()];
}

function mergeWordBank(items) {
  const merged = mergeUniqueWordEntries(readWordBank(), items);
  saveWordBank(merged);
  return merged;
}

function normalizeKey(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function getFirstNonEmpty(obj, candidates) {
  const normalized = Object.fromEntries(
    Object.entries(obj || {}).map(([key, value]) => [normalizeKey(key), value])
  );

  for (const key of candidates) {
    const normalizedKey = normalizeKey(key);
    const value = normalized[normalizedKey] ?? obj?.[key] ?? obj?.[key.toUpperCase()] ?? obj?.[key.toLowerCase()];
    if (value !== undefined && value !== null && String(value).trim()) {
      return String(value).trim();
    }
  }

  return '';
}

function makeCard(raw, idx) {
  const front = getFirstNonEmpty(raw, ['lemme', 'lemma', 'word', 'term', 'text', 'ukrainian', 'front', 'f', 'column_f']);
  const back = getFirstNonEmpty(raw, ['definition', 'word_definition', 'meaning', 'def', 'translation', 'english', 'back', 'i', 'column_i']);
  const phrase = getFirstNonEmpty(raw, ['subtitle', 'phrase', 'example', 'sentence', 'context', 'c', 'column_c']);
  const phraseTranslation = getFirstNonEmpty(raw, ['subtitle_translation', 'subtitle_en', 'phrase_translation', 'example_en', 'translation_phrase', 'context_en', 'sentence_translation'])
    || (phrase ? getFirstNonEmpty(raw, ['translation']) : '');
  const note = getFirstNonEmpty(raw, ['note', 'notes', 'comment', 'category', 'part_of_speech']);

  if (!front || (!back && !phrase && !note)) return null;

  return {
    id: raw.id || `card-${idx}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    front,
    back: back || phrase || note,
    phrase: phrase || note || '',
    phrase_translation: phraseTranslation || '',
    note: note || '',
  };
}

function countUnquotedDelimiters(line, delimiter) {
  let count = 0;
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        i++;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === delimiter && !inQuotes) {
      count += 1;
    }
  }

  return count;
}

function parseCsv(text) {
  const cleanedText = String(text || '').replace(/^\uFEFF/, '').trim();
  if (!cleanedText) return [];

  const candidates = [',', ';', '\t', '|'];
  const firstLine = cleanedText.split(/\r?\n/).find((line) => line.trim()) || '';
  const delimiter = candidates
    .map((candidate) => ({ candidate, count: countUnquotedDelimiters(firstLine, candidate) }))
    .sort((a, b) => b.count - a.count)[0]?.candidate || ',';

  const rows = [];
  let currentRow = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < cleanedText.length; i++) {
    const char = cleanedText[i];

    if (char === '"') {
      if (inQuotes && cleanedText[i + 1] === '"') {
        currentField += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === delimiter && !inQuotes) {
      currentRow.push(currentField);
      currentField = '';
    } else if ((char === '\n' || char === '\r') && !inQuotes) {
      if (char === '\r' && cleanedText[i + 1] === '\n') {
        i += 1;
      }
      currentRow.push(currentField);
      if (currentRow.some((value) => String(value).trim())) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = '';
    } else {
      currentField += char;
    }
  }

  if (currentField.length || currentRow.length) {
    currentRow.push(currentField);
    if (currentRow.some((value) => String(value).trim())) {
      rows.push(currentRow);
    }
  }

  if (!rows.length) return [];

  const [header, ...values] = rows;
  if (!header || !header.length) return [];

  const normalizedHeaders = header.map((h) => normalizeKey(String(h).trim()));

  return values
    .filter((row) => row.some((value) => String(value).trim()))
    .map((row) => {
      const obj = {};
      normalizedHeaders.forEach((headerName, index) => {
        obj[headerName] = String(row[index] ?? '').trim();
      });
      return obj;
    });
}

function parseUploadedFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      try {
        const text = String(reader.result || '');
        const lower = file.name.toLowerCase();

        if (lower.endsWith('.json')) {
          const parsed = JSON.parse(text);
          const items = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.cards) ? parsed.cards : (parsed && Array.isArray(parsed.words) ? parsed.words : []));
          resolve(items.map((item, index) => makeCard(item, index)).filter(Boolean));
          return;
        }

        if (lower.endsWith('.csv')) {
          const rows = parseCsv(text);
          const cards = rows.map((row, index) => makeCard(row, index)).filter(Boolean);
          resolve(cards);
          return;
        }

        reject(new Error('Only CSV and JSON files are supported.'));
      } catch (error) {
        reject(new Error('That file could not be read. Please check the format.'));
      }
    };

    reader.onerror = () => reject(new Error('The file could not be loaded.'));
    reader.readAsText(file);
  });
}

function updateUsernameStatus() {
  const username = getCurrentUsername();
  const displayName = username === 'default' ? 'Account' : username;

  if (usernameInput) {
    usernameInput.value = username === 'default' ? '' : username;
  }

  if (accountButton) {
    accountButton.textContent = displayName;
    accountButton.title = hasUsername() ? `Account: ${username}` : 'Set account';
  }

  if (usernameStatus) {
    usernameStatus.textContent = hasUsername() ? `Current user: ${username}` : 'Current user: not set';
  }
}

function persistWordsAndSets(words, sets) {
  localStorage.setItem(getScopedKey(WORD_BANK_KEY), JSON.stringify(words));
  localStorage.setItem(getScopedKey(STORAGE_KEY), JSON.stringify(sets));
  if (getCloudConfig()) syncUserDataToCloud();
  scheduleSyncWordAudio();
}

function deleteWordsByKeys(keys) {
  const keySet = new Set(keys);
  if (!keySet.size) return 0;

  const words = readWordBank();
  const nextWords = words.filter((word) => !keySet.has(getWordKey(word)));
  const nextSets = readSets().map((set) => ({
    ...set,
    cards: (Array.isArray(set.cards) ? set.cards : [])
      .filter((card) => !keySet.has(getWordKey(card))),
  }));

  persistWordsAndSets(nextWords, nextSets);
  currentCards = currentCards.filter((card) => !keySet.has(getWordKey(card)));
  if (keySet.has(editingWordKey)) editingWordKey = null;
  return words.length - nextWords.length;
}

function deleteWordByIndex(index) {
  const deletedWord = readWordBank()[index];
  if (!deletedWord) return;

  deleteWordsByKeys([getWordKey(deletedWord)]);
  renderWordList();
  renderSetList();
  showStatus('Word deleted from your word bank and sets.', 'success');
}

function deleteSelectedWords() {
  const count = selectedWordKeys.size;
  if (!count) return;
  if (!window.confirm(`Delete ${count} selected ${count === 1 ? 'word' : 'words'} from your word bank and sets? This cannot be undone.`)) return;

  const deletedCount = deleteWordsByKeys([...selectedWordKeys]);
  setWordSelectMode(false);
  renderSetList();
  showStatus(`${deletedCount} ${deletedCount === 1 ? 'word' : 'words'} deleted from your word bank and sets.`, 'success');
}

function setWordSelectMode(enabled) {
  wordSelectMode = enabled;
  selectedWordKeys = new Set();
  editingWordKey = null;
  if (selectWordsButton) selectWordsButton.textContent = enabled ? 'Cancel' : 'Select';
  if (wordSelectionBar) wordSelectionBar.classList.toggle('hidden', !enabled);
  renderWordList();
}

function updateWordSelectionBar() {
  const total = readWordBank().length;
  const count = selectedWordKeys.size;
  if (wordSelectionCount) wordSelectionCount.textContent = `${count} selected`;
  if (deleteSelectedWordsButton) {
    deleteSelectedWordsButton.disabled = count === 0;
    deleteSelectedWordsButton.textContent = count ? `Delete selected (${count})` : 'Delete selected';
  }
  if (selectAllWordsButton) {
    selectAllWordsButton.textContent = total > 0 && count === total ? 'Clear' : 'Select all';
  }
}

function toggleWordSelection(row, key) {
  const shouldSelect = !selectedWordKeys.has(key);
  if (shouldSelect) selectedWordKeys.add(key);
  else selectedWordKeys.delete(key);
  row.classList.toggle('is-selected', shouldSelect);
  const checkbox = row.querySelector('.word-select-box');
  if (checkbox) checkbox.checked = shouldSelect;
  updateWordSelectionBar();
}

function toggleSelectAllWords() {
  const keys = readWordBank().map(getWordKey);
  const everythingSelected = keys.length > 0 && keys.every((key) => selectedWordKeys.has(key));
  selectedWordKeys = everythingSelected ? new Set() : new Set(keys);
  wordsList.querySelectorAll('.word-row.is-selectable').forEach((row) => {
    const isSelected = selectedWordKeys.has(row.dataset.wordKey);
    row.classList.toggle('is-selected', isSelected);
    const checkbox = row.querySelector('.word-select-box');
    if (checkbox) checkbox.checked = isSelected;
  });
  updateWordSelectionBar();
}

function saveWordEdit(key, values) {
  const words = readWordBank();
  const wordIndex = words.findIndex((word) => getWordKey(word) === key);
  if (wordIndex === -1) return false;

  // Give older words without an id a stable one so the bank and sets stay linked after the edit.
  const id = words[wordIndex].id || `word-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const changes = { ...values, id };
  const nextWords = words.map((word, index) => (index === wordIndex ? { ...word, ...changes } : word));
  const nextSets = readSets().map((set) => ({
    ...set,
    cards: (Array.isArray(set.cards) ? set.cards : [])
      .map((card) => (getWordKey(card) === key ? { ...card, ...changes } : card)),
  }));

  persistWordsAndSets(nextWords, nextSets);
  currentCards = currentCards.map((card) => (getWordKey(card) === key ? { ...card, ...changes } : card));
  return true;
}

function deleteAllWords() {
  if (!window.confirm('Delete all words and flashcard sets? This cannot be undone.')) return;
  localStorage.setItem(getScopedKey(WORD_BANK_KEY), JSON.stringify([]));
  localStorage.setItem(getScopedKey(STORAGE_KEY), JSON.stringify([]));
  localStorage.setItem(getScopedKey(CONTEXT_PROGRESS_KEY), JSON.stringify({}));
  localStorage.setItem(getScopedKey(CONJUGATION_USED_WORDS_KEY), JSON.stringify({}));
  currentSetId = null;
  currentCards = [];
  contextProgress = null;
  contextQueue = [];
  editingWordKey = null;
  setWordSelectMode(false);
  renderSetList();
  if (getCloudConfig()) syncUserDataToCloud();
  showStatus('All words and sets deleted.', 'success');
}

function getWordSortPreference() {
  const stored = localStorage.getItem('ukrainian-flashcards-word-sort-v1');
  return stored === 'oldest' ? 'oldest' : 'newest';
}

function setWordSortPreference(sortOrder) {
  const safeOrder = sortOrder === 'oldest' ? 'oldest' : 'newest';
  localStorage.setItem('ukrainian-flashcards-word-sort-v1', safeOrder);
}

function getSetSortPreference() {
  const stored = localStorage.getItem('ukrainian-flashcards-set-sort-v1');
  return stored === 'oldest' ? 'oldest' : 'newest';
}

function setSetSortPreference(sortOrder) {
  const safeOrder = sortOrder === 'oldest' ? 'oldest' : 'newest';
  localStorage.setItem('ukrainian-flashcards-set-sort-v1', safeOrder);
}

function renderWordList() {
  const words = readWordBank();
  const sortOrder = getWordSortPreference();
  const orderedWords = sortOrder === 'oldest' ? [...words] : [...words].reverse();

  if (wordCountLabel) {
    const totalWordText = `${words.length} ${words.length === 1 ? 'word' : 'words'}`;
    wordCountLabel.textContent = totalWordText;
  }

  if (wordSortSelect) {
    wordSortSelect.value = sortOrder;
  }

  if (!orderedWords.length) {
    wordsList.innerHTML = '<p class="empty-state">No words yet. Upload a CSV or JSON to build your word bank.</p>';
    updateWordSelectionBar();
    return;
  }

  const existingKeys = new Set(words.map(getWordKey));
  selectedWordKeys = new Set([...selectedWordKeys].filter((key) => existingKeys.has(key)));

  wordsList.innerHTML = orderedWords
    .map((word) => {
      const key = getWordKey(word);
      const index = words.indexOf(word);
      const safeKey = escapeHtml(key);

      if (!wordSelectMode && key === editingWordKey) {
        return `
          <div class="word-row is-editing" data-word-index="${index}" data-word-key="${safeKey}">
            <form class="word-edit-form" data-word-key="${safeKey}">
              <label><span>Word</span><input name="front" type="text" maxlength="80" value="${escapeHtml(word.front)}" required lang="uk-UA" autocapitalize="none" autocorrect="off" /></label>
              <label><span>Meaning</span><input name="back" type="text" maxlength="120" value="${escapeHtml(word.back)}" required lang="en-US" /></label>
              <label><span>Context sentence</span><input name="phrase" type="text" maxlength="200" value="${escapeHtml(word.phrase)}" lang="uk-UA" autocapitalize="sentences" autocorrect="off" /></label>
              <label><span>Sentence translation</span><input name="phrase_translation" type="text" maxlength="200" value="${escapeHtml(word.phrase_translation)}" lang="en-US" /></label>
              <label><span>Note</span><input name="note" type="text" maxlength="200" value="${escapeHtml(word.note)}" placeholder="e.g. noun, pronoun, verb" /></label>
              <div class="word-edit-actions">
                <button type="submit" class="mini">Save</button>
                <button type="button" class="ghost mini word-edit-cancel">Cancel</button>
              </div>
            </form>
          </div>
        `;
      }

      const setNames = getWordMembershipInfo(word);
      const content = `
        <div class="word-content" data-word-index="${index}">
          <div class="word-main">
            <strong>${escapeHtml(word.front) || 'Untitled word'}</strong>
            <span>${escapeHtml(word.back || word.phrase || word.note) || 'No definition yet'}</span>
          </div>
          ${word.phrase ? `<small class="word-phrase">${escapeHtml(word.phrase)}</small>` : ''}
          <small class="word-set-status">${escapeHtml(setNames.length ? `In set: ${setNames.join(', ')}` : 'Not in any set')}</small>
        </div>
      `;

      if (wordSelectMode) {
        const isSelected = selectedWordKeys.has(key);
        return `
          <div class="word-row is-selectable${isSelected ? ' is-selected' : ''}" data-word-index="${index}" data-word-key="${safeKey}">
            <input type="checkbox" class="word-select-box" tabindex="-1" aria-label="Select ${escapeHtml(word.front || 'word')}"${isSelected ? ' checked' : ''} />
            ${content}
          </div>
        `;
      }

      return `
        <div class="word-row" data-word-index="${index}" data-word-key="${safeKey}">
          <div class="word-row-actions">
            <button type="button" class="word-edit-button" data-word-key="${safeKey}" aria-label="Edit word ${escapeHtml(word.front || 'word')}">Edit</button>
            <button type="button" class="word-delete-action" data-word-index="${index}" aria-label="Delete word ${escapeHtml(word.front || 'word')}">Delete</button>
          </div>
          ${content}
        </div>
      `;
    })
    .join('');

  updateWordSelectionBar();

  wordsList.querySelectorAll('.word-delete-action').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      deleteWordByIndex(Number(button.dataset.wordIndex));
    });
  });

  wordsList.querySelectorAll('.word-edit-button').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      editingWordKey = button.dataset.wordKey;
      renderWordList();
      wordsList.querySelector('.word-edit-form input')?.focus();
    });
  });

  wordsList.querySelectorAll('.word-edit-form').forEach((form) => {
    form.querySelector('.word-edit-cancel').addEventListener('click', () => {
      editingWordKey = null;
      renderWordList();
    });
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const field = (name) => form.elements[name].value.trim();
      const values = {
        front: field('front'),
        back: field('back'),
        phrase: field('phrase'),
        phrase_translation: field('phrase_translation'),
        note: field('note'),
      };
      if (!values.front || !values.back) {
        showStatus('Please enter both a word and its meaning.', 'error');
        return;
      }
      if (!saveWordEdit(form.dataset.wordKey, values)) {
        showStatus('Could not find that word to save.', 'error');
        return;
      }
      editingWordKey = null;
      renderWordList();
      renderSetList();
      showStatus('Word updated.', 'success');
    });
  });

  wordsList.querySelectorAll('.word-row.is-selectable').forEach((row) => {
    row.addEventListener('click', () => toggleWordSelection(row, row.dataset.wordKey));
  });

  wordsList.querySelectorAll('.word-row:not(.is-selectable):not(.is-editing)').forEach((row) => {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    const maxOffset = 192;

    const applyOffset = (offset) => {
      const clamped = Math.max(-maxOffset, Math.min(0, offset));
      const content = row.querySelector('.word-content');
      if (content) {
        content.style.transform = `translateX(${clamped}px)`;
      }
    };

    const resetSwipe = () => {
      row.classList.remove('is-swiped');
      applyOffset(0);
      isDragging = false;
    };

    row.addEventListener('pointerdown', (event) => {
      if (event.target.closest('button')) return;
      startX = event.clientX;
      currentX = event.clientX;
      isDragging = true;
      row.setPointerCapture(event.pointerId);
    });

    row.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      const delta = event.clientX - startX;
      currentX = event.clientX;
      const isAlreadySwiped = row.classList.contains('is-swiped');

      if (delta < 0) {
        const offset = Math.max(delta, -maxOffset);
        applyOffset(isAlreadySwiped ? Math.min(offset, 0) : offset);
      } else if (isAlreadySwiped) {
        const offset = Math.min(delta, 0);
        applyOffset(offset);
      }
    });

    row.addEventListener('pointerup', () => {
      if (!isDragging) return;
      const delta = currentX - startX;
      if (delta <= -52) {
        row.classList.add('is-swiped');
        applyOffset(-maxOffset);
      } else if (delta >= 48 && row.classList.contains('is-swiped')) {
        resetSwipe();
      } else {
        if (row.classList.contains('is-swiped')) {
          applyOffset(-maxOffset);
        } else {
          resetSwipe();
        }
      }
      isDragging = false;
    });

    row.addEventListener('pointerleave', () => {
      if (!isDragging) return;
      const delta = currentX - startX;
      if (delta <= -52) {
        row.classList.add('is-swiped');
        applyOffset(-maxOffset);
      } else {
        resetSwipe();
      }
      isDragging = false;
    });

    row.addEventListener('pointercancel', resetSwipe);
  });
}

function deleteSetById(setId) {
  const nextSets = readSets().filter((set) => set.id !== setId);
  saveSets(nextSets);
  renderSetList();
  renderWordList();
  showStatus('Set deleted.', 'success');
}

function getWordKey(word) {
  if (!word || typeof word !== 'object') return '';
  return word.id || [word.front || '', word.back || '', word.phrase || '', word.note || ''].join('|');
}

function getUnassignedWords() {
  const words = readWordBank();
  const assignedKeys = new Set();

  readSets().forEach((set) => {
    (Array.isArray(set.cards) ? set.cards : []).forEach((card) => {
      const cardKey = getWordKey(card);
      if (cardKey) assignedKeys.add(cardKey);
    });
  });

  return words.filter((word) => {
    const key = getWordKey(word);
    return key && !assignedKeys.has(key);
  });
}

function getWordMembershipInfo(word) {
  const sets = readSets();
  const wordKey = getWordKey(word);

  const matchingSets = sets.filter((set) => {
    const cards = Array.isArray(set.cards) ? set.cards : [];
    return cards.some((card) => getWordKey(card) === wordKey);
  });

  return matchingSets.map((set) => set.name);
}

function renameSetById(setId, nextName) {
  const trimmedName = String(nextName || '').trim();
  if (!trimmedName) return false;

  const nextSets = readSets().map((set) => {
    if (set.id !== setId) return set;
    return { ...set, name: trimmedName };
  });

  saveSets(nextSets);
  renderSetList();
  renderWordList();
  return true;
}

function renderSetList() {
  const sets = readSets();
  const sortOrder = getSetSortPreference();
  const orderedSets = sortOrder === 'oldest' ? [...sets].reverse() : [...sets];

  if (setSortSelect) {
    setSortSelect.value = sortOrder;
  }

  if (!orderedSets.length) {
    setList.innerHTML = '<p class="empty-state">No sets yet. Create one from your word bank.</p>';
    return;
  }

  setList.innerHTML = orderedSets
    .map((set) => `
      <div class="set-item" data-set-id="${set.id}">
        <button type="button" class="set-delete-action" data-set-id="${set.id}" aria-label="Delete set ${set.name}">Delete</button>
        <div class="set-item-main" data-set-id="${set.id}">
          <button type="button" class="set-item-button" data-set-id="${set.id}">
            <div class="set-item-copy">
              <strong>${set.name}</strong>
              <small>${(set.cards || []).length} cards</small>
            </div>
          </button>
          <button type="button" class="set-rename-action" data-set-id="${set.id}">Rename</button>
        </div>
      </div>
    `)
    .join('');

  setList.querySelectorAll('.set-item-button').forEach((button) => {
    button.addEventListener('click', () => {
      const row = button.closest('.set-item');
      if (row && row.classList.contains('is-swiped')) {
        row.classList.remove('is-swiped');
        return;
      }
      openSet(button.dataset.setId);
    });
  });

  setList.querySelectorAll('.set-rename-action').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      const setId = button.dataset.setId;
      const set = readSets().find((entry) => entry.id === setId);
      const nextName = window.prompt('Rename this set', set?.name || '');
      if (nextName === null) return;
      renameSetById(setId, nextName);
    });
  });

  setList.querySelectorAll('.set-delete-action').forEach((button) => {
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      deleteSetById(button.dataset.setId);
    });
  });

  setList.querySelectorAll('.set-item').forEach((row) => {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;
    const maxOffset = 96;

    const applyOffset = (offset) => {
      const clamped = Math.max(-maxOffset, Math.min(0, offset));
      row.querySelector('.set-item-main').style.transform = `translateX(${clamped}px)`;
    };

    const resetSwipe = () => {
      row.classList.remove('is-swiped');
      applyOffset(0);
      isDragging = false;
    };

    row.addEventListener('pointerdown', (event) => {
      startX = event.clientX;
      currentX = event.clientX;
      isDragging = true;
      row.setPointerCapture(event.pointerId);
    });

    row.addEventListener('pointermove', (event) => {
      if (!isDragging) return;
      const delta = event.clientX - startX;
      currentX = event.clientX;
      const isAlreadySwiped = row.classList.contains('is-swiped');

      if (delta < 0) {
        const offset = Math.max(delta, -maxOffset);
        applyOffset(isAlreadySwiped ? Math.min(offset, 0) : offset);
      } else if (isAlreadySwiped) {
        const offset = Math.min(delta, 0);
        applyOffset(offset);
      }
    });

    row.addEventListener('pointerup', () => {
      if (!isDragging) return;

      const delta = currentX - startX;
      if (delta <= -52) {
        row.classList.add('is-swiped');
        applyOffset(-maxOffset);
      } else if (delta >= 48 && row.classList.contains('is-swiped')) {
        resetSwipe();
      } else {
        if (row.classList.contains('is-swiped')) {
          applyOffset(-maxOffset);
        } else {
          resetSwipe();
        }
      }
      isDragging = false;
    });

    row.addEventListener('pointerleave', () => {
      if (!isDragging) return;
      const delta = currentX - startX;
      if (delta <= -52) {
        row.classList.add('is-swiped');
        applyOffset(-maxOffset);
      } else {
        resetSwipe();
      }
      isDragging = false;
    });

    row.addEventListener('pointercancel', resetSwipe);
  });
}

function renderSetBuilderList() {
  const words = readWordBank();
  if (!setBuilderList) return;

  if (chunkSetCheckbox && chunkSetCheckbox.checked) {
    setBuilderList.innerHTML = '<p class="empty-state">Chunking uses the unassigned words automatically. No word selection needed.</p>';
    return;
  }

  if (!words.length) {
    setBuilderList.innerHTML = '<p class="empty-state">No words yet. Upload a CSV or JSON file first.</p>';
    return;
  }

  setBuilderList.innerHTML = words
    .map((word, index) => `
      <label class="word-select-row ${selectedWordIndexes.has(index) ? 'selected' : ''}" data-word-index="${index}">
        <input type="checkbox" data-word-index="${index}" ${selectedWordIndexes.has(index) ? 'checked' : ''} />
        <div>
          <strong>${word.front || 'Untitled word'}</strong>
          <small>${word.back || word.phrase || word.note || 'No definition yet'}</small>
        </div>
      </label>
    `)
    .join('');
}

function applyWordSelection(index, shouldSelect) {
  if (shouldSelect) {
    selectedWordIndexes.add(index);
  } else {
    selectedWordIndexes.delete(index);
  }

  if (setBuilderList) {
    const row = setBuilderList.querySelector(`.word-select-row[data-word-index="${index}"]`);
    if (row) {
      row.classList.toggle('selected', shouldSelect);
    }
    const checkbox = setBuilderList.querySelector(`input[data-word-index="${index}"]`);
    if (checkbox) {
      checkbox.checked = shouldSelect;
    }
  }
}

function chunkWords(items, chunkSize) {
  const safeChunkSize = Number.isFinite(chunkSize) && chunkSize > 0 ? Math.floor(chunkSize) : 50;
  const chunks = [];

  for (let index = 0; index + safeChunkSize <= items.length; index += safeChunkSize) {
    chunks.push(items.slice(index, index + safeChunkSize));
  }

  return chunks;
}

function updateSetBuilderMode() {
  const isChunked = Boolean(chunkSetCheckbox && chunkSetCheckbox.checked);
  if (chunkSizeRow) {
    chunkSizeRow.classList.toggle('hidden', !isChunked);
  }
  if (setNameInput) {
    setNameInput.placeholder = isChunked ? 'Base name for chunked sets' : 'Name this set';
  }
  if (setBuilderList) {
    renderSetBuilderList();
  }
}

function createSetFromWordBank() {
  if (chunkSetCheckbox && chunkSetCheckbox.checked) {
    createChunkedSetsFromWordBank();
    return;
  }

  const words = readWordBank();
  const selected = [...selectedWordIndexes].map((index) => words[index]).filter(Boolean);

  if (!selected.length) {
    showStatus('Select at least one word before creating a set.', 'error');
    return;
  }

  const name = (setNameInput ? setNameInput.value.trim() : '').replace(/\s+/g, ' ');
  const finalName = name || `Custom set ${readSets().length + 1}`;

  const newSet = {
    id: toId(finalName),
    name: finalName,
    description: `${selected.length} cards`,
    cards: selected,
  };

  const nextSets = [newSet, ...readSets()];
  saveSets(nextSets);
  if (setNameInput) setNameInput.value = '';
  selectedWordIndexes.clear();
  if (setBuilder) setBuilder.classList.add('hidden');
  renderSetBuilderList();
  renderSetList();
  renderWordList();
  showStatus(`Created set: ${finalName}`, 'success');
}

function createChunkedSetsFromWordBank() {
  const words = readWordBank();
  const unassignedWords = getUnassignedWords();
  const selected = [...selectedWordIndexes].map((index) => words[index]).filter(Boolean);
  const eligibleWords = selected.length
    ? selected.filter((word) => unassignedWords.some((candidate) => getWordKey(candidate) === getWordKey(word)))
    : unassignedWords;

  if (!eligibleWords.length) {
    showStatus('There are no unassigned words left to chunk into sets.', 'error');
    return;
  }

  const chunkSizeValue = Number(setSizeInput ? setSizeInput.value : 50);
  const chunkSize = Number.isFinite(chunkSizeValue) && chunkSizeValue > 0 ? Math.min(500, Math.floor(chunkSizeValue)) : 50;
  const baseName = (setNameInput ? setNameInput.value.trim() : '').replace(/\s+/g, ' ') || 'Chunked set';
  const chunks = chunkWords(eligibleWords, chunkSize);

  if (!chunks.length) {
    showStatus(`Not enough words for a full ${chunkSize}-word chunk. The remaining words stay unassigned.`, 'error');
    return;
  }

  const builtSets = chunks.map((chunk, index) => ({
    id: toId(`${baseName} ${index + 1}`),
    name: chunks.length === 1 ? baseName : `${baseName} ${index + 1}`,
    description: `${chunk.length} cards`,
    cards: chunk,
    sourceMode: 'chunked',
  }));

  const nextSets = [...builtSets, ...readSets()];
  saveSets(nextSets);

  if (setNameInput) setNameInput.value = '';
  if (setSizeInput) setSizeInput.value = String(chunkSize);
  selectedWordIndexes.clear();
  if (setBuilder) setBuilder.classList.add('hidden');
  renderSetBuilderList();
  renderSetList();
  renderWordList();
  showStatus(`Created ${builtSets.length} set${builtSets.length === 1 ? '' : 's'} from ${eligibleWords.length} unassigned words.`, 'success');
}

function resetSetBuilderState() {
  selectedWordIndexes.clear();
  if (setNameInput) setNameInput.value = '';
  if (chunkSetCheckbox) chunkSetCheckbox.checked = false;
  if (setSizeInput) setSizeInput.value = '50';
  if (setBuilderList) renderSetBuilderList();
  updateSetBuilderMode();
}

function toggleSetBuilder() {
  if (!setBuilder) return;
  const isHidden = setBuilder.classList.toggle('hidden');
  if (!isHidden && setNameInput) {
    setNameInput.focus();
  }
  if (!setBuilder.classList.contains('hidden')) {
    renderSetBuilderList();
  }
  updateSetBuilderMode();
  if (isHidden) {
    resetSetBuilderState();
  }
}

function showStatus(message, kind = '') {
  uploadStatus.textContent = message;
  uploadStatus.className = `status ${kind}`.trim();
}

function renderPendingUploadRows() {
  if (!pendingUploadRows.length) {
    selectionPanel.classList.add('hidden');
    selectionList.innerHTML = '';
    return;
  }

  selectionPanel.classList.remove('hidden');
  selectionList.innerHTML = pendingUploadRows
    .map((card, index) => `
      <label class="selection-row">
        <input type="checkbox" data-row-index="${index}" checked />
        <span>
          <strong>${card.front}</strong>
          <small>${card.back || card.phrase || card.note || 'No details yet'}</small>
        </span>
      </label>
    `)
    .join('');
}

function createSetFromSelectedRows() {
  if (!pendingUploadRows.length) {
    showStatus('Upload a CSV or JSON file first.', 'error');
    return;
  }

  const checkedInputs = [...selectionList.querySelectorAll('input[type="checkbox"]:checked')];
  const selectedCards = checkedInputs
    .map((input) => pendingUploadRows[Number(input.dataset.rowIndex)])
    .filter(Boolean);

  if (!selectedCards.length) {
    showStatus('Select at least one row before creating a study set.', 'error');
    return;
  }

  const sets = readSets();
  const name = `Custom set ${sets.length + 1}`;
  const description = 'Custom vocabulary set';

  const newSet = {
    id: toId(name),
    name,
    description,
    cards: selectedCards,
  };

  saveSets([newSet, ...sets]);
  pendingUploadRows = [];
  renderPendingUploadRows();
  renderSetList();
  uploadForm.reset();
  showStatus(`Created set: ${name}`, 'success');
  openSet(newSet.id);
}

async function handleUpload(event) {
  event.preventDefault();
  const file = fileInput.files[0];
  if (!file) {
    showStatus('Please choose a CSV or JSON file.', 'error');
    return;
  }

  showStatus('Uploading...', '');

  try {
    const cards = await parseUploadedFile(file);
    if (!cards.length) {
      showStatus('No valid cards were found in that file.', 'error');
      return;
    }

    pendingUploadRows = cards;
    mergeWordBank(cards);
    renderWordList();
    renderPendingUploadRows();
    showStatus(`Loaded ${cards.length} rows into your word bank. Pick the rows you want and create a flashcard set from them.`, 'success');
  } catch (error) {
    pendingUploadRows = [];
    renderPendingUploadRows();
    showStatus(error.message, 'error');
  }
}

function openSet(setId) {
  const sets = readSets();
  const set = sets.find((item) => item.id === setId);
  if (!set) return;

  currentSetId = setId;
  currentIndex = 0;
  flipped = false;
  currentCards = set.cards || [];
  prioritizeWordAudio(currentCards);
  app.classList.add('hidden');
  studyPanel.classList.remove('hidden');
  if (accountButton) accountButton.classList.add('hidden');
  if (appUpdateButton) appUpdateButton.classList.add('hidden');
  if (tabBar) {
    tabBar.classList.add('hidden');
  }
  if (navBackButton) {
    navBackButton.classList.remove('hidden');
  }
  window.scrollTo(0, 0);
  studyTitle.textContent = set.name;
  showSetReviewMode();
}

function showMainView() {
  activeGame = null;
  hideListeningViews();
  window.clearInterval(smashTimerId);
  studyPanel.classList.add('hidden');
  studyPanel.classList.remove('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  app.classList.remove('hidden');
  if (accountButton) accountButton.classList.remove('hidden');
  if (appUpdateButton) appUpdateButton.classList.remove('hidden');
  if (studySettingsMenu) studySettingsMenu.classList.add('hidden');
  if (setReviewList) setReviewList.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (contextGameStartButton) contextGameStartButton.classList.add('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.add('hidden');
  if (smashGameStartButton) smashGameStartButton.classList.add('hidden');
  if (contextGameEnd) contextGameEnd.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.add('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  if (studyTitle) studyTitle.classList.remove('hidden');
  if (flashcard) flashcard.classList.remove('hidden');
  if (studyActions) studyActions.classList.remove('hidden');
  if (studyFooter) studyFooter.classList.remove('hidden');
  currentSetId = null;
  currentIndex = 0;
  flipped = false;
  currentCards = [];
}

function renderSetReviewList() {
  if (!setReviewList || !currentCards.length) {
    if (setReviewList) setReviewList.innerHTML = '<p class="empty-state">No cards in this set yet.</p>';
    return;
  }

  setReviewList.innerHTML = currentCards
    .map((card, index) => `
      <div class="review-item">
        <strong>${index + 1}. ${card.front || 'Untitled word'}</strong>
        <small>${card.back || card.phrase || card.note || 'No definition yet'}</small>
        ${card.phrase ? `<small>Phrase: ${card.phrase}</small>` : ''}
      </div>
    `)
    .join('');
}

function showSetReviewMode() {
  hideListeningViews();
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (studyTitle) studyTitle.classList.remove('hidden');
  if (setReviewList) {
    setReviewList.classList.remove('hidden');
    renderSetReviewList();
  }
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.remove('hidden');
  if (studySettingsButton) studySettingsButton.classList.add('hidden');
  if (studySettingsMenu) studySettingsMenu.classList.add('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.add('hidden');
  if (smashGameStartButton) smashGameStartButton.classList.add('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.add('hidden');
  if (flashcard) flashcard.classList.add('hidden');
  if (studyActions) studyActions.classList.add('hidden');
  if (studyFooter) studyFooter.classList.add('hidden');
}

function renderContextResults() {
  const total = contextProgress?.total || currentCards.length;
  const firstTry = contextProgress?.firstTry || {};
  const correct = Object.values(firstTry).filter(Boolean).length;
  const missed = Object.entries(firstTry)
    .filter(([, wasCorrect]) => !wasCorrect)
    .map(([key]) => contextProgress.mistakes?.[key])
    .filter(Boolean);

  contextResultsScore.textContent = `${correct} correct on the first try out of ${total} words`;
  contextResultsMistakes.innerHTML = missed.length
    ? `<strong>Missed in the first round</strong>${missed.map((word) => `<span>${escapeHtml(word.front)} - ${escapeHtml(word.back)}</span>`).join('')}`
    : '<span>No mistakes in the first round.</span>';
}

function showContextResults(completed = false) {
  studyPanel.classList.remove('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  if (studySettingsMenu) studySettingsMenu.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.add('hidden');
  if (contextGameEnd) contextGameEnd.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.add('hidden');
  if (contextResults) contextResults.classList.remove('hidden');
  contextResultsTitle.textContent = completed ? 'You finished the game!' : 'Context word results';
  if (contextConfetti) {
    contextConfetti.innerHTML = completed
      ? Array.from({ length: 32 }, (_, index) => `<span style="left:${(index * 17) % 100}%; background:hsl(${index * 35}, 75%, 55%); animation-delay:${(index % 10) * 100}ms"></span>`).join('')
      : '';
  }
  renderContextResults();
}

// Shows "Resume" on a game button when that game was left part-way. A finished game shows nothing.
function renderGameOptions() {
  const resumable = new Set();

  const flash = readGameState('flashcards');
  if (flash && Array.isArray(flash.queue) && flash.queue.length && !flash.complete && (flash.position > 0 || flash.round > 1)) {
    resumable.add('flashcards');
  }

  const context = readContextProgress()[currentSetId];
  if (context && Array.isArray(context.queue) && !context.complete && context.position > 0) resumable.add('context');

  const smash = readGameState('smash');
  if (smash && Array.isArray(smash.queue) && !smash.finished && smash.roundIndex > 0) resumable.add('smash');

  const listening = readGameState('listening');
  if (listening && Array.isArray(listening.sentences) && !listening.finished && listening.roundIndex > 0) resumable.add('listening');

  const lmatch = readGameState('lmatch');
  if (lmatch && Array.isArray(lmatch.queue) && !lmatch.finished && lmatch.roundIndex > 0) resumable.add('lmatch');

  const longTest = readGameState('longtest');
  if (longTest && Array.isArray(longTest.queue) && !longTest.finished && longTest.position > 0) resumable.add('longtest');

  document.querySelectorAll('[data-progress]').forEach((element) => {
    element.textContent = resumable.has(element.dataset.progress) ? 'Resume' : '';
  });
}

function restartActiveGame() {
  if (!activeGame || !window.confirm('Start this game over?')) return;
  if (studySettingsMenu) studySettingsMenu.classList.add('hidden');

  if (activeGame === 'flashcards') {
    restartFlashcards();
  } else if (activeGame === 'context') {
    contextProgress = buildContextProgress(null);
    contextQueue = contextProgress.queue;
    saveContextProgress();
    contextResults.classList.add('hidden');
    contextGame.classList.remove('hidden');
    studyPanel.classList.add('context-writing-active');
    currentIndex = 0;
    renderContextGameCard();
  } else if (activeGame === 'smash') {
    startSmashGame(true);
  } else if (activeGame === 'listening') {
    startListeningGame(true);
  } else if (activeGame === 'longtest') {
    startLongTest(true);
  } else if (activeGame === 'lmatch') {
    startListeningMatch(true);
  }
}

function showStudyOptions() {
  activeGame = null;
  hideListeningViews();
  if (listeningGameStartButton) listeningGameStartButton.classList.remove('hidden');
  if (testGameStartButton) testGameStartButton.classList.remove('hidden');
  if (lmatchGameStartButton) lmatchGameStartButton.classList.remove('hidden');
  renderGameOptions();
  window.clearInterval(smashTimerId);
  studyPanel.classList.remove('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  if (studyTitle) studyTitle.classList.remove('hidden');
  if (setReviewList) setReviewList.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.add('hidden');
  if (studySettingsMenu) studySettingsMenu.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.remove('hidden');
  if (contextGameStartButton) contextGameStartButton.classList.remove('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.remove('hidden');
  if (smashGameStartButton) smashGameStartButton.classList.remove('hidden');
  if (contextGameEnd) contextGameEnd.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.add('hidden');
  if (flashcard) flashcard.classList.add('hidden');
  if (studyActions) studyActions.classList.add('hidden');
  if (studyFooter) studyFooter.classList.add('hidden');
  if (studyGameOptions) studyGameOptions.classList.remove('hidden');
  if (contextResults) contextResults.classList.add('hidden');
}

function beginStudySession() {
  hideListeningViews();
  studyPanel.classList.remove('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  if (setReviewList) setReviewList.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (contextGameStartButton) contextGameStartButton.classList.add('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.add('hidden');
  if (smashGameStartButton) smashGameStartButton.classList.add('hidden');
  if (contextGameEnd) contextGameEnd.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.remove('hidden');
  if (studyTitle) studyTitle.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.add('hidden');
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  if (flashcard) flashcard.classList.remove('hidden');
  if (studyActions) studyActions.classList.remove('hidden');
  if (studyFooter) studyFooter.classList.remove('hidden');
  activeGame = 'flashcards';
  flashState = loadFlashState();
  renderCurrentCard();
}

function normalizeAnswer(value) {
  return String(value || '').trim().toLocaleLowerCase('uk-UA').replace(/\s+/g, ' ');
}

function getContextCard() {
  const cardId = contextQueue[contextProgress?.position || 0];
  return currentCards.find((card) => card.id === cardId) || null;
}

function buildContextProgress(savedProgress) {
  const allCardIds = currentCards.map((card) => card.id);
  if (savedProgress && !Array.isArray(savedProgress.queue) && Number.isInteger(savedProgress.index)) {
    return {
      queue: allCardIds,
      position: Math.min(savedProgress.index, allCardIds.length),
      total: currentCards.length,
      correct: savedProgress.correct || 0,
      attempts: savedProgress.attempts || 0,
      mistakes: savedProgress.mistakes || {},
      complete: false,
    };
  }

  if (savedProgress && Array.isArray(savedProgress.queue) && !savedProgress.complete) {
    return {
      ...savedProgress,
      queue: savedProgress.queue.filter((id) => allCardIds.includes(id)),
      position: Math.min(savedProgress.position || 0, savedProgress.queue.length),
      total: savedProgress.total || currentCards.length,
      mistakes: savedProgress.mistakes || {},
    };
  }

  return {
    queue: allCardIds,
    position: 0,
    total: currentCards.length,
    correct: 0,
    attempts: 0,
    mistakes: {},
    complete: false,
  };
}

function renderContextGameCard() {
  const card = getContextCard();
  if (!card) return;

  currentIndex = currentCards.findIndex((candidate) => candidate.id === card.id);

  contextGameMeaning.textContent = card.back || 'Translate the word from context';
  contextGamePhrase.textContent = card.phrase || `(${card.front})`;
  const mistakeCount = contextProgress?.mistakes?.[card.id]?.count || 0;
  contextGameRetry.classList.toggle('hidden', mistakeCount === 0);
  contextGameAnswer.value = '';
  contextGameFeedback.textContent = '';
  contextGameFeedback.className = 'status';
  contextGameNext.classList.add('hidden');
}

function startContextWritingGame() {
  if (!currentCards.length) return;
  hideListeningViews();
  studyPanel.classList.add('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  contextInitialViewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  if (setReviewList) setReviewList.classList.add('hidden');
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.remove('hidden');
  if (studyTitle) studyTitle.classList.add('hidden');
  if (flashcard) flashcard.classList.add('hidden');
  if (studyActions) studyActions.classList.add('hidden');
  if (studyFooter) studyFooter.classList.add('hidden');
  if (contextGame) contextGame.classList.remove('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  if (contextGameEnd) contextGameEnd.classList.remove('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  activeGame = 'context';
  const savedProgress = readContextProgress()[currentSetId];
  contextProgress = buildContextProgress(savedProgress);
  contextQueue = contextProgress.queue;
  currentIndex = 0;
  renderContextGameCard();
}

function getConjugationSentence(card) {
  const source = card.phrase || `Use the word ${card.front} in context.`;
  const escapedFront = String(card.front || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return escapedFront ? source.replace(new RegExp(escapedFront, 'i'), '___') : source;
}

function getConjugationFunctionUrl() {
  const config = window.FLASHCARDS_CONFIG || {};
  return config.supabaseUrl ? `${config.supabaseUrl}/functions/v1/validate-conjugation` : '';
}

async function requestConjugationTranslation(paragraph) {
  const config = window.FLASHCARDS_CONFIG || {};
  const response = await fetch(getConjugationFunctionUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: config.supabaseAnonKey,
      Authorization: `Bearer ${config.supabaseAnonKey}`,
    },
    body: JSON.stringify({ mode: 'translate', paragraph }),
  });
  const result = await response.json();
  if (!response.ok || result.error || !result.translation) {
    throw new Error(result.error || 'No translation returned.');
  }
  return result.translation;
}

async function requestConjugationExercise() {
  const config = window.FLASHCARDS_CONFIG || {};
  const allWordIds = currentCards.map((card) => card.front);
  const usedWords = readConjugationUsedWords();
  let availableCards = shuffledCopy(currentCards.filter((card) => !usedWords[currentSetId]?.includes(card.front)));

  if (!availableCards.length) {
    usedWords[currentSetId] = [];
    saveConjugationUsedWords(usedWords);
    availableCards = shuffledCopy(currentCards);
  }

  const wordCount = Math.min(10, availableCards.length);
  const words = availableCards.slice(0, wordCount).map((card) => ({
    infinitive: card.front,
    meaning: card.back,
    context: card.phrase || '',
  }));

  const response = await fetch(getConjugationFunctionUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: config.supabaseAnonKey,
      Authorization: `Bearer ${config.supabaseAnonKey}`,
    },
    body: JSON.stringify({ mode: 'generate', words }),
  });

  const result = await response.json();
  if (!response.ok || result.error || !result.paragraph || !Array.isArray(result.blanks)) {
    throw new Error(result.error || 'The AI did not return a valid paragraph exercise.');
  }

  usedWords[currentSetId] = [...new Set([...(usedWords[currentSetId] || []), ...words.map((word) => word.infinitive)])]
    .filter((word) => allWordIds.includes(word));
  saveConjugationUsedWords(usedWords);
  recordConjugationHistory(result);
  return result;
}

function escapeHtml(value) {
  return String(value || '').replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
  }[character]));
}

function renderConjugationParagraph() {
  const blank = conjugationExercise?.blanks?.[conjugationBlankIndex];
  if (!blank) return;

  conjugationGameSentence.querySelectorAll('[data-blank-index]').forEach((input) => {
    conjugationAnswers[input.dataset.blankIndex] = input.value;
  });

  const paragraph = String(conjugationExercise.paragraph || '');
  const paragraphHtml = escapeHtml(paragraph).replace(/\{(\d+)\}/g, (_, index) => {
    const blankIndex = Number(index);
    const item = conjugationExercise.blanks[blankIndex] || {};
    const savedAnswer = escapeHtml(conjugationAnswers[blankIndex] || '');
    return `<span class="conjugation-blank-wrap"><input class="conjugation-inline-answer" data-blank-index="${blankIndex}" value="${savedAnswer}" aria-label="Answer for ${escapeHtml(item.infinitive || 'word')}" lang="uk-UA" inputmode="text" autocomplete="off" autocapitalize="none" autocorrect="off" /><small>(${escapeHtml(item.infinitive || 'infinitive')})</small></span>`;
  });

  conjugationGameTitle.textContent = conjugationExercise.title || 'Fill in the paragraph';
  conjugationGameEnglish.textContent = conjugationExercise.translation || '';
  conjugationGameSentence.innerHTML = paragraphHtml;
  updateConjugationSubmitState();
  const activeInput = conjugationGameSentence.querySelector(`[data-blank-index="${conjugationBlankIndex}"]`);
  activeInput?.focus({ preventScroll: true });
  conjugationGameFeedback.textContent = '';
  conjugationGameFeedback.className = 'status';
  if (conjugationNewParagraph) conjugationNewParagraph.classList.add('hidden');
  conjugationGame.classList.remove('context-game-retry-active');
}

function updateConjugationSubmitState() {
  const inputs = [...conjugationGameSentence.querySelectorAll('.conjugation-inline-answer')];
  const allFilled = inputs.length > 0 && inputs.every((input) => input.value.trim());
  conjugationGameSubmit.disabled = !allFilled;
  conjugationGameSubmit.title = allFilled ? 'Validate answers' : 'Fill every blank first';
}

async function startConjugationGame() {
  if (!currentCards.length) return;
  hideListeningViews();
  studyPanel.classList.add('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  if (setReviewList) setReviewList.classList.add('hidden');
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (contextGameStartButton) contextGameStartButton.classList.add('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.add('hidden');
  if (studyTitle) studyTitle.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  if (flashcard) flashcard.classList.add('hidden');
  if (studyActions) studyActions.classList.add('hidden');
  if (studyFooter) studyFooter.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.remove('hidden');
  if (conjugationGameEnglish) conjugationGameEnglish.classList.add('hidden');
  if (conjugationEnglishToggle) conjugationEnglishToggle.textContent = 'English';
  conjugationGameFeedback.textContent = 'Creating your paragraph...';
  conjugationGameFeedback.className = 'status';
  try {
    conjugationExercise = await requestConjugationExercise();
    conjugationBlankIndex = 0;
    conjugationAnswers = {};
    if (conjugationNewParagraph) conjugationNewParagraph.classList.add('hidden');
    renderConjugationParagraph();
  } catch (error) {
    conjugationGameFeedback.textContent = `Could not create the paragraph: ${error.message}`;
    conjugationGameFeedback.className = 'status error';
  }
}

function newSmashState() {
  // Ten different words, preferring ones that were not in the previous game.
  const previous = readGameState('smash');
  const lastKeys = new Set(previous?.queue || []);
  const keys = [...new Set(currentCards.map(cardKey))];
  const queue = [
    ...shuffledCopy(keys.filter((key) => !lastKeys.has(key))),
    ...shuffledCopy(keys.filter((key) => lastKeys.has(key))),
  ].slice(0, 10);
  return { queue, roundIndex: 0, wrong: 0, activeSeconds: 0, language: smashPromptLanguage, finished: false };
}

function loadSmashState() {
  const saved = readGameState('smash');
  if (!saved || saved.finished || !Array.isArray(saved.queue)) return null;
  const validKeys = new Set(currentCards.map(cardKey));
  const queue = saved.queue.filter((key) => validKeys.has(key));
  if (!queue.length || (saved.roundIndex || 0) >= queue.length) return null;
  return { ...saved, queue };
}

function saveSmashState() {
  smashState.roundIndex = smashRoundIndex;
  smashState.wrong = smashWrongCount;
  smashState.activeSeconds = smashActiveSeconds;
  smashState.language = smashPromptLanguage;
  saveGameState('smash', smashState);
}

// ---------------- Listening game ----------------
// Hear a sentence from an earlier Conjugation Station paragraph and put its words in the right order.
const LISTENING_ROUNDS = 5;

function listeningWords(sentence) {
  return String(sentence || '').split(/\s+/)
    .map((word) => word.replace(/^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, ''))
    .filter(Boolean);
}

function listeningNorm(word) {
  return String(word || '').toLocaleLowerCase('uk-UA');
}

// Whole sentences (with the blanks filled in) from a saved paragraph, short enough to rearrange.
function sentencesFromExercise(exercise) {
  const filled = String(exercise.paragraph || '')
    .replace(/\{(\d+)\}/g, (_, index) => exercise.blanks?.[Number(index)]?.answer || '');
  return (filled.match(/[^.!?…]+[.!?…]+|[^.!?…]+$/g) || [])
    .map((sentence) => sentence.trim())
    .filter((sentence) => {
      const count = listeningWords(sentence).length;
      return !/[{}]/.test(sentence) && sentence.length <= 200 && count >= 3 && count <= 14;
    });
}

function getListeningSentencePool() {
  const history = readConjugationHistory()[currentSetId] || [];
  return [...new Set(history.flatMap(sentencesFromExercise))];
}

// Only used when the saved paragraphs do not hold enough sentences. It does not touch the
// Conjugation Station word tracking; the new paragraph is just added to the saved ones.
async function generateParagraphForListening() {
  const config = window.FLASHCARDS_CONFIG || {};
  const words = shuffledCopy(currentCards).slice(0, 10).map((card) => ({
    infinitive: card.front,
    meaning: card.back,
    context: card.phrase || '',
  }));
  const response = await fetch(getConjugationFunctionUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: config.supabaseAnonKey,
      Authorization: `Bearer ${config.supabaseAnonKey}`,
    },
    body: JSON.stringify({ mode: 'generate', words }),
  });
  const result = await response.json();
  if (!response.ok || result.error || !result.paragraph || !Array.isArray(result.blanks)) {
    throw new Error(result.error || 'The AI did not return a valid paragraph.');
  }
  recordConjugationHistory(result);
}

async function newListeningState() {
  const previous = readGameState('listening');
  const recent = new Set(previous?.sentences || []);
  let pool = getListeningSentencePool();
  let fresh = pool.filter((sentence) => !recent.has(sentence));

  for (let attempt = 0; attempt < 2 && fresh.length < LISTENING_ROUNDS; attempt += 1) {
    try {
      await generateParagraphForListening();
    } catch (error) {
      break;
    }
    pool = getListeningSentencePool();
    fresh = pool.filter((sentence) => !recent.has(sentence));
  }

  const sentences = [
    ...shuffledCopy(fresh),
    ...shuffledCopy(pool.filter((sentence) => recent.has(sentence))),
  ].slice(0, LISTENING_ROUNDS);
  return { sentences, roundIndex: 0, correct: 0, finished: false };
}

function loadListeningState() {
  const saved = readGameState('listening');
  if (!saved || saved.finished || !Array.isArray(saved.sentences) || !saved.sentences.length) return null;
  if ((saved.roundIndex || 0) >= saved.sentences.length) return null;
  return saved;
}

function saveListeningState() {
  saveGameState('listening', listeningState);
}

function hideListeningViews() {
  hideTestViews();
  if (listeningGame) listeningGame.classList.add('hidden');
  if (listeningResults) listeningResults.classList.add('hidden');
  if (listeningGameStartButton) listeningGameStartButton.classList.add('hidden');
}

function drawListeningRound() {
  const { words, placed, finished } = listeningRound;
  const correctWords = listeningWords(listeningRound.sentence);
  const locked = finished || !listeningRound.heard;
  const chip = (word, extra = '') => `<button type="button" class="listening-word ${extra}" data-word-id="${word.id}"${locked ? ' disabled' : ''}>${escapeHtml(word.text)}</button>`;

  listeningAnswer.innerHTML = placed.map((word, index) => {
    const state = listeningRound.checked
      ? (listeningNorm(word.text) === listeningNorm(correctWords[index]) ? 'correct' : 'wrong')
      : '';
    return chip(word, state);
  }).join('');
  listeningBank.innerHTML = words.filter((word) => !placed.includes(word)).map((word) => chip(word)).join('');
  listeningCheck.disabled = locked || placed.length !== words.length;
  listeningClear.disabled = locked || !placed.length;
}

function renderListeningRound() {
  const sentence = listeningState.sentences[listeningState.roundIndex];
  const words = listeningWords(sentence).map((text, id) => ({ id, text }));
  const original = words.map((word) => word.id).join();
  let shuffled = shuffledCopy(words);
  for (let attempt = 0; attempt < 5 && shuffled.map((word) => word.id).join() === original && words.length > 1; attempt += 1) {
    shuffled = shuffledCopy(words);
  }
  listeningRound = { sentence, words: shuffled, placed: [], attempts: 0, checked: false, finished: false, heard: false };
  listeningRoundLabel.textContent = `Sentence ${listeningState.roundIndex + 1} of ${listeningState.sentences.length}`;
  listeningFeedback.textContent = 'Press play and listen to the whole sentence first.';
  listeningFeedback.className = 'status';
  listeningTranslation.classList.add('hidden');
  listeningTranslation.textContent = '';
  listeningNext.classList.add('hidden');
  drawListeningRound();
  // Start loading the sound now so it is ready when you tap play.
  downloadAndCacheClip(audioText(sentence)).catch(() => {});
}

// After a sentence is done, reveal what it means. Each translation is requested once and then kept.
async function showListeningTranslation(round) {
  const sentence = round.sentence;
  const saved = readScopedObject(SENTENCE_TRANSLATIONS_KEY);
  listeningTranslation.classList.remove('hidden');
  if (saved[sentence]) {
    listeningTranslation.textContent = saved[sentence];
    return;
  }

  listeningTranslation.textContent = 'Translating...';
  try {
    const translation = await requestConjugationTranslation(sentence);
    saved[sentence] = translation;
    localStorage.setItem(getScopedKey(SENTENCE_TRANSLATIONS_KEY), JSON.stringify(saved));
    if (listeningRound === round) listeningTranslation.textContent = translation;
  } catch (error) {
    if (listeningRound === round) listeningTranslation.textContent = 'The English translation could not be loaded.';
  }
}

// The words stay locked until the whole sentence has played once. If the sound cannot be loaded the
// words are unlocked anyway, so the game never gets stuck.
function unlockListeningWords(round, message = '') {
  if (listeningRound !== round || round.heard) return;
  round.heard = true;
  listeningFeedback.textContent = message;
  listeningFeedback.className = 'status';
  drawListeningRound();
}

function playListeningSentence() {
  if (!listeningRound) return;
  const round = listeningRound;
  speakUkrainianWithCloudVoice(round.sentence, listeningPlay, '🔊 Play sentence', {
    onEnded: () => unlockListeningWords(round),
    onFailed: () => unlockListeningWords(round, 'The sentence could not be played, but you can still put the words in order.'),
  });
}

function handleListeningWord(event) {
  const button = event.target.closest('.listening-word');
  if (!button || !listeningRound || listeningRound.finished || !listeningRound.heard) return;
  const id = Number(button.dataset.wordId);
  const word = listeningRound.words.find((candidate) => candidate.id === id);
  if (!word) return;
  listeningRound.checked = false;
  if (listeningRound.placed.includes(word)) listeningRound.placed = listeningRound.placed.filter((placed) => placed !== word);
  else listeningRound.placed.push(word);
  listeningFeedback.textContent = '';
  listeningFeedback.className = 'status';
  drawListeningRound();
}

function checkListeningAnswer() {
  if (!listeningRound || listeningRound.finished) return;
  const correctWords = listeningWords(listeningRound.sentence);
  const isCorrect = listeningRound.placed.every((word, index) => listeningNorm(word.text) === listeningNorm(correctWords[index]));
  listeningRound.attempts += 1;
  listeningRound.checked = true;

  if (isCorrect) {
    if (listeningRound.attempts === 1) listeningState.correct += 1;
    listeningRound.finished = true;
    listeningFeedback.textContent = `Correct! ${listeningRound.sentence}`;
    listeningFeedback.className = 'status success';
  } else if (listeningRound.attempts >= 2) {
    listeningRound.finished = true;
    // Fill the answer in the right order, using each word chip once.
    const unused = [...listeningRound.words];
    listeningRound.placed = correctWords.map((text) => {
      const index = unused.findIndex((word) => listeningNorm(word.text) === listeningNorm(text));
      return unused.splice(index, 1)[0];
    });
    listeningRound.checked = false;
    listeningFeedback.textContent = `The sentence is: ${listeningRound.sentence}`;
    listeningFeedback.className = 'status error';
  } else {
    listeningFeedback.textContent = 'Not quite. The red words are in the wrong place. Try again.';
    listeningFeedback.className = 'status error';
  }

  if (listeningRound.finished) {
    listeningNext.classList.remove('hidden');
    showListeningTranslation(listeningRound);
  }
  drawListeningRound();
}

function advanceListeningGame() {
  listeningState.roundIndex += 1;
  if (listeningState.roundIndex >= listeningState.sentences.length) {
    listeningState.finished = true;
    saveListeningState();
    listeningGame.classList.add('hidden');
    listeningResults.classList.remove('hidden');
    listeningScore.textContent = `${listeningState.correct} of ${listeningState.sentences.length} right on the first try.`;
    return;
  }
  saveListeningState();
  renderListeningRound();
}

async function startListeningGame(forceNew = false) {
  if (!currentCards.length) return;
  activeGame = 'listening';
  hideTestViews();
  window.clearInterval(smashTimerId);

  app.classList.add('hidden');
  studyPanel.classList.remove('hidden');
  studyPanel.classList.add('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  if (tabBar) tabBar.classList.add('hidden');
  if (navBackButton) navBackButton.classList.remove('hidden');
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (setReviewList) setReviewList.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (contextGameStartButton) contextGameStartButton.classList.add('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.add('hidden');
  if (smashGameStartButton) smashGameStartButton.classList.add('hidden');
  if (listeningGameStartButton) listeningGameStartButton.classList.add('hidden');
  if (testGameStartButton) testGameStartButton.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.remove('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.add('hidden');
  if (studyTitle) studyTitle.classList.add('hidden');
  if (flashcard) flashcard.classList.add('hidden');
  if (studyActions) studyActions.classList.add('hidden');
  if (studyFooter) studyFooter.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  if (listeningResults) listeningResults.classList.add('hidden');
  listeningGame.classList.remove('hidden');

  const saved = forceNew ? null : loadListeningState();
  if (saved) {
    listeningState = saved;
  } else {
    listeningRound = null;
    listeningAnswer.innerHTML = '';
    listeningBank.innerHTML = '';
    listeningCheck.disabled = true;
    listeningClear.disabled = true;
    listeningNext.classList.add('hidden');
    listeningTranslation.classList.add('hidden');
    listeningFeedback.textContent = 'Getting sentences...';
    listeningFeedback.className = 'status';
    listeningState = await newListeningState();
    if (activeGame !== 'listening') return;
    if (!listeningState.sentences.length) {
      listeningFeedback.textContent = 'No sentences are available yet. Play Conjugation Station once, or try again when you are online.';
      listeningFeedback.className = 'status error';
      return;
    }
    saveListeningState();
  }
  renderListeningRound();
}

// ---------------- Long test ----------------
// Every word in the set, one at a time: you see the English meaning and type the Ukrainian word.
function normalizeTestAnswer(value) {
  return normalizeAnswer(String(value || '').normalize('NFC').replace(/́/g, '').replace(/[’ʼ`´‘]/g, "'"));
}

// A word saved as "дякую / спасибі" is accepted with either form (or the whole text).
function testAcceptedAnswers(card) {
  const whole = normalizeTestAnswer(card.front);
  const parts = String(card.front || '').split(/\s*[\/;,]\s*/).map(normalizeTestAnswer).filter(Boolean);
  return [...new Set([whole, ...parts])];
}

function newTestState(onlyKeys) {
  const keys = onlyKeys || [...new Set(currentCards.map(cardKey))];
  return { queue: shuffledCopy(keys), position: 0, results: {}, round: 1, finished: false };
}

function loadTestState() {
  const saved = readGameState('longtest');
  if (!saved || saved.finished || !Array.isArray(saved.queue)) return null;
  const validKeys = new Set(currentCards.map(cardKey));
  const queue = saved.queue.filter((key) => validKeys.has(key));
  if (!queue.length || (saved.position || 0) >= queue.length) return null;
  return { ...saved, queue };
}

function saveTestState() {
  saveGameState('longtest', testState);
}

function getTestCard() {
  const key = testState.queue[testState.position];
  return currentCards.find((card) => cardKey(card) === key) || null;
}

function renderTestCard() {
  const card = getTestCard();
  if (!card) {
    finishLongTest();
    return;
  }
  testAnswered = false;
  const total = testState.queue.length;
  testProgress.textContent = `Word ${testState.position + 1} of ${total}${testState.round > 1 ? ` · practice round ${testState.round}` : ''}`;
  testProgressBar.style.width = `${(testState.position / total) * 100}%`;
  testMeaning.textContent = card.back || '(no meaning saved)';
  testFeedback.textContent = '';
  testFeedback.className = 'status';
  testNext.classList.add('hidden');
  testAnswer.value = '';
  testAnswer.readOnly = false;
  testSubmit.disabled = false;
  testAnswer.focus({ preventScroll: true });
}

function checkTestAnswer() {
  if (testAnswered) {
    advanceLongTest();
    return;
  }
  const card = getTestCard();
  if (!card || !testAnswer.value.trim()) return;

  const isCorrect = testAcceptedAnswers(card).includes(normalizeTestAnswer(testAnswer.value));
  testState.results[cardKey(card)] = isCorrect;
  saveTestState();
  testAnswered = true;
  testAnswer.readOnly = true;
  testFeedback.textContent = isCorrect ? 'Correct!' : `Not quite. The word is ${card.front}.`;
  testFeedback.className = `status ${isCorrect ? 'success' : 'error'}`;
  testNext.classList.remove('hidden');
}

function advanceLongTest() {
  if (!testAnswered) return;
  testState.position += 1;
  if (testState.position >= testState.queue.length) {
    finishLongTest();
    return;
  }
  saveTestState();
  renderTestCard();
}

function finishLongTest() {
  testState.finished = true;
  saveTestState();
  const total = testState.queue.length;
  const missedKeys = testState.queue.filter((key) => testState.results[key] === false);
  const cardsByKey = new Map(currentCards.map((card) => [cardKey(card), card]));

  testGame.classList.add('hidden');
  testResults.classList.remove('hidden');
  studyPanel.classList.remove('keyboard-visible');
  testResultsTitle.textContent = missedKeys.length ? 'Test complete' : 'Perfect score! 🎉';
  testResultsScore.textContent = `${total - missedKeys.length} of ${total} correct.`;
  testResultsMistakes.innerHTML = missedKeys.length
    ? `<strong>Words to practice</strong>${missedKeys.map((key) => cardsByKey.get(key)).filter(Boolean).map((card) => `<span>${escapeHtml(card.back)} - ${escapeHtml(card.front)}</span>`).join('')}`
    : '<span>No mistakes.</span>';
  testRetryButton.classList.toggle('hidden', missedKeys.length === 0);
  testRetryButton.textContent = `Practice ${missedKeys.length} missed ${missedKeys.length === 1 ? 'word' : 'words'}`;
  testRetryButton.dataset.keys = JSON.stringify(missedKeys);
}

function hideTestViews() {
  window.clearInterval(lmatchTimerId);
  if (lmatchGame) lmatchGame.classList.add('hidden');
  if (lmatchResults) lmatchResults.classList.add('hidden');
  if (lmatchGameStartButton) lmatchGameStartButton.classList.add('hidden');
  if (testGame) testGame.classList.add('hidden');
  if (testResults) testResults.classList.add('hidden');
  if (testGameStartButton) testGameStartButton.classList.add('hidden');
}

function startLongTest(forceNew = false, onlyKeys = null, round = 1) {
  if (!currentCards.length) return;
  activeGame = 'longtest';
  window.clearInterval(smashTimerId);
  hideListeningViews();

  app.classList.add('hidden');
  studyPanel.classList.remove('hidden');
  studyPanel.classList.add('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  contextInitialViewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  if (tabBar) tabBar.classList.add('hidden');
  if (navBackButton) navBackButton.classList.remove('hidden');
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (setReviewList) setReviewList.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (contextGameStartButton) contextGameStartButton.classList.add('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.add('hidden');
  if (smashGameStartButton) smashGameStartButton.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.remove('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.add('hidden');
  if (contextGameEnd) contextGameEnd.classList.add('hidden');
  if (studyTitle) studyTitle.classList.add('hidden');
  if (flashcard) flashcard.classList.add('hidden');
  if (studyActions) studyActions.classList.add('hidden');
  if (studyFooter) studyFooter.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  testResults.classList.add('hidden');
  testGame.classList.remove('hidden');

  if (onlyKeys) {
    testState = newTestState(onlyKeys);
    testState.round = round;
  } else {
    testState = (!forceNew && loadTestState()) || newTestState();
  }
  saveTestState();
  renderTestCard();
}

// ---------------- Listening Match ----------------
// A word saved as "to read, to study" or "to read; to study" shows only its first meaning on a tile.
function firstMeaning(text) {
  let depth = 0;
  let end = text.length;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '(') depth += 1;
    else if (character === ')') depth = Math.max(0, depth - 1);
    else if (depth === 0 && (character === ',' || character === ';' || character === '/')) {
      end = index;
      break;
    }
  }
  return text.slice(0, end).trim() || text.trim();
}

// Hear a Ukrainian word (the word is not shown) and tap its English meaning, like Smash the Match.
function newLmatchState() {
  const previous = readGameState('lmatch');
  const lastKeys = new Set(previous?.queue || []);
  const keys = [...new Set(currentCards.map(cardKey))];
  const queue = [
    ...shuffledCopy(keys.filter((key) => !lastKeys.has(key))),
    ...shuffledCopy(keys.filter((key) => lastKeys.has(key))),
  ].slice(0, 10);
  return { queue, roundIndex: 0, wrong: 0, activeSeconds: 0, finished: false };
}

function loadLmatchState() {
  const saved = readGameState('lmatch');
  if (!saved || saved.finished || !Array.isArray(saved.queue)) return null;
  const validKeys = new Set(currentCards.map(cardKey));
  const queue = saved.queue.filter((key) => validKeys.has(key));
  if (!queue.length || (saved.roundIndex || 0) >= queue.length) return null;
  return { ...saved, queue };
}

function saveLmatchState() {
  lmatchState.wrong = lmatchWrong;
  lmatchState.activeSeconds = lmatchActiveSeconds;
  saveGameState('lmatch', lmatchState);
}

function renderLmatchRound() {
  if (lmatchState.roundIndex >= lmatchState.queue.length) {
    finishLmatchGame();
    return;
  }
  const target = currentCards.find((card) => cardKey(card) === lmatchState.queue[lmatchState.roundIndex]);
  if (!target) {
    lmatchState.roundIndex += 1;
    renderLmatchRound();
    return;
  }

  // Tiles show English meanings, all different from each other, preferring the same kind of word.
  const targetType = getSmashWordType(target);
  const others = currentCards.filter((card) => card !== target && card.back && firstMeaning(card.back) !== firstMeaning(target.back));
  const ordered = [
    ...shuffledCopy(others.filter((card) => getSmashWordType(card) === targetType)),
    ...shuffledCopy(others.filter((card) => getSmashWordType(card) !== targetType)),
  ];
  const seen = new Set([firstMeaning(target.back)]);
  const distractors = ordered.filter((card) => !seen.has(firstMeaning(card.back)) && seen.add(firstMeaning(card.back))).slice(0, 8);
  const choices = shuffledCopy([target, ...distractors]);

  lmatchTarget = target;
  lmatchHeard = false;
  window.clearInterval(lmatchTimerId);
  lmatchRoundLabel.textContent = `Round ${lmatchState.roundIndex + 1} of ${lmatchState.queue.length}`;
  lmatchTimer.textContent = '0.0s';
  lmatchFeedback.textContent = 'Press play to hear the word.';
  lmatchFeedback.className = 'status';
  lmatchGrid.innerHTML = choices.map((card) => `<button class="smash-choice" type="button" data-card-id="${escapeHtml(cardKey(card))}">${formatSmashLabel(firstMeaning(card.back))}</button>`).join('');
}

// You can tap an answer at any time. The clock starts when the word starts playing, or on your first tap.
function startLmatchClock(target) {
  if (lmatchTarget !== target || lmatchHeard) return;
  lmatchHeard = true;
  lmatchRoundStartedAt = performance.now();
  window.clearInterval(lmatchTimerId);
  lmatchTimerId = window.setInterval(() => {
    lmatchTimer.textContent = `${((performance.now() - lmatchRoundStartedAt) / 1000).toFixed(1)}s`;
  }, 100);
}

function playLmatchWord() {
  if (!lmatchTarget) return;
  const target = lmatchTarget;
  speakUkrainianWithCloudVoice(target.front, lmatchPlay, '🔊 Play word', {
    onStarted: () => startLmatchClock(target),
    onFailed: () => {
      startLmatchClock(target);
      lmatchFeedback.textContent = 'The word could not be played, but you can still choose.';
      lmatchFeedback.className = 'status';
    },
  });
}

function handleLmatchChoice(event) {
  const choice = event.target.closest('.smash-choice');
  if (!choice || choice.disabled) return;
  choice.blur();
  startLmatchClock(lmatchTarget);
  const isCorrect = choice.dataset.cardId === cardKey(lmatchTarget);
  const elapsed = (performance.now() - lmatchRoundStartedAt) / 1000;
  choice.disabled = true;

  if (isCorrect) {
    choice.classList.add('correct');
    lmatchFeedback.textContent = `Correct! ${lmatchTarget.front}`;
    lmatchFeedback.className = 'status success';
    [...lmatchGrid.children].forEach((button) => { button.disabled = true; });
    window.clearInterval(lmatchTimerId);
    lmatchActiveSeconds += elapsed;
    lmatchState.roundIndex += 1;
    saveLmatchState();
    window.setTimeout(() => {
      if (activeGame === 'lmatch') renderLmatchRound();
    }, 700);
  } else {
    lmatchWrong += 1;
    saveLmatchState();
    choice.classList.add('wrong');
    lmatchFeedback.textContent = 'WRONG';
    lmatchFeedback.className = 'status error';
    window.setTimeout(() => {
      choice.classList.remove('wrong');
      choice.disabled = false;
      lmatchFeedback.textContent = '';
    }, 500);
  }
}

function finishLmatchGame() {
  window.clearInterval(lmatchTimerId);
  lmatchGrid.innerHTML = '';
  lmatchGame.classList.add('hidden');
  lmatchResults.classList.remove('hidden');
  const total = Number((lmatchActiveSeconds + lmatchWrong * 2).toFixed(1));
  lmatchState.finished = true;
  saveLmatchState();
  lmatchScore.textContent = `Time: ${total.toFixed(1)} seconds (${lmatchWrong} wrong-click ${lmatchWrong === 1 ? 'penalty' : 'penalties'}, 2 seconds each)`;
}

function startListeningMatch(forceNew = false) {
  if (!currentCards.length) return;
  activeGame = 'lmatch';
  window.clearInterval(smashTimerId);
  hideListeningViews();

  app.classList.add('hidden');
  studyPanel.classList.remove('hidden');
  studyPanel.classList.add('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  if (tabBar) tabBar.classList.add('hidden');
  if (navBackButton) navBackButton.classList.remove('hidden');
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (setReviewList) setReviewList.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (contextGameStartButton) contextGameStartButton.classList.add('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.add('hidden');
  if (smashGameStartButton) smashGameStartButton.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.remove('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.add('hidden');
  if (contextGameEnd) contextGameEnd.classList.add('hidden');
  if (studyTitle) studyTitle.classList.add('hidden');
  if (flashcard) flashcard.classList.add('hidden');
  if (studyActions) studyActions.classList.add('hidden');
  if (studyFooter) studyFooter.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (smashGame) smashGame.classList.add('hidden');
  if (smashResults) smashResults.classList.add('hidden');
  lmatchResults.classList.add('hidden');
  lmatchGame.classList.remove('hidden');

  lmatchState = (!forceNew && loadLmatchState()) || newLmatchState();
  lmatchWrong = lmatchState.wrong;
  lmatchActiveSeconds = lmatchState.activeSeconds;
  saveLmatchState();
  renderLmatchRound();
}

function startSmashGame(forceNew = false) {
  if (!currentCards.length) return;

  hideListeningViews();
  smashState = (!forceNew && loadSmashState()) || newSmashState();
  smashRoundIndex = smashState.roundIndex;
  smashWrongCount = smashState.wrong;
  smashActiveSeconds = smashState.activeSeconds;
  if (smashState.language) smashPromptLanguage = smashState.language;
  activeGame = 'smash';

  app.classList.add('hidden');
  studyPanel.classList.remove('hidden');
  studyPanel.classList.add('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  if (tabBar) tabBar.classList.add('hidden');
  if (studyGameOptions) studyGameOptions.classList.add('hidden');
  if (navBackButton) navBackButton.classList.remove('hidden');
  if (setReviewList) setReviewList.classList.add('hidden');
  if (beginStudyButton) beginStudyButton.classList.add('hidden');
  if (contextGameStartButton) contextGameStartButton.classList.add('hidden');
  if (conjugationGameStartButton) conjugationGameStartButton.classList.add('hidden');
  if (smashGameStartButton) smashGameStartButton.classList.add('hidden');
  if (studySetHeaderButton) studySetHeaderButton.classList.add('hidden');
  if (studySettingsButton) studySettingsButton.classList.remove('hidden');
  if (smashLanguageToggle) {
    smashLanguageToggle.classList.remove('hidden');
    smashLanguageToggle.textContent = smashPromptLanguage === 'en' ? 'Prompt: English' : 'Prompt: Ukrainian';
  }
  if (studyTitle) studyTitle.classList.add('hidden');
  if (flashcard) flashcard.classList.add('hidden');
  if (studyActions) studyActions.classList.add('hidden');
  if (studyFooter) studyFooter.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (conjugationGame) conjugationGame.classList.add('hidden');
  if (contextResults) contextResults.classList.add('hidden');
  if (smashGame) smashGame.classList.remove('hidden');
  if (smashResults) smashResults.classList.add('hidden');

  saveSmashState();
  renderSmashRound();
}

function renderSmashRound() {
  if (smashRoundIndex >= smashState.queue.length) {
    finishSmashGame();
    return;
  }

  const target = currentCards.find((card) => cardKey(card) === smashState.queue[smashRoundIndex]);
  if (!target) {
    smashRoundIndex += 1;
    renderSmashRound();
    return;
  }

  const targetType = getSmashWordType(target);
  const sameType = currentCards.filter((card) => card !== target && getSmashWordType(card) === targetType);
  const otherWords = currentCards.filter((card) => card !== target && !sameType.includes(card));
  const distractors = shuffledCopy([...sameType, ...otherWords]).slice(0, 8);
  const choices = shuffledCopy([target, ...distractors]);
  smashCurrentTarget = target;
  smashPrompt.textContent = smashPromptLanguage === 'en' ? target.back : target.front;
  smashRound.textContent = `Round ${smashRoundIndex + 1} of ${smashState.queue.length}`;
  smashFeedback.textContent = '';
  smashFeedback.className = 'status';
  smashGrid.innerHTML = choices.map((card) => `<button class="smash-choice" type="button" data-card-id="${escapeHtml(cardKey(card))}">${formatSmashLabel(smashPromptLanguage === 'en' ? card.front : card.back)}</button>`).join('');
  smashRoundStartedAt = performance.now();
  window.clearInterval(smashTimerId);
  smashTimerId = window.setInterval(() => {
    smashTimer.textContent = `${((performance.now() - smashRoundStartedAt) / 1000).toFixed(1)}s`;
  }, 100);
}

function handleSmashChoice(event) {
  const choice = event.target.closest('.smash-choice');
  if (!choice || choice.disabled) return;
  choice.blur();
  const isCorrect = choice.dataset.cardId === cardKey(smashCurrentTarget);
  const elapsed = (performance.now() - smashRoundStartedAt) / 1000;
  choice.disabled = true;

  if (isCorrect) {
    choice.classList.add('correct');
    smashFeedback.textContent = 'Correct!';
    smashFeedback.className = 'status success';
    [...smashGrid.children].forEach((button) => { button.disabled = true; });
    smashActiveSeconds += elapsed;
    smashRoundIndex += 1;
    saveSmashState();
    window.setTimeout(() => {
      if (activeGame === 'smash') renderSmashRound();
    }, 450);
  } else {
    smashWrongCount += 1;
    saveSmashState();
    choice.classList.add('wrong');
    smashFeedback.textContent = 'WRONG';
    smashFeedback.className = 'status error';
    window.setTimeout(() => {
      choice.classList.remove('wrong');
      choice.disabled = false;
      smashFeedback.textContent = '';
    }, 500);
  }
}

function recordSmashScore(score, wrong) {
  const all = readSmashScores();
  const entry = { score, wrong, date: Date.now() };
  const list = [...(all[currentSetId] || []), entry].sort((a, b) => a.score - b.score);
  all[currentSetId] = list.slice(0, 10);
  localStorage.setItem(getScopedKey(SMASH_SCORES_KEY), JSON.stringify(all));
  if (getCloudConfig()) syncUserDataToCloud();
  return { entries: all[currentSetId], current: entry };
}

function renderSmashLeaderboard(entries, current) {
  if (!smashLeaderboard) return;
  smashLeaderboard.innerHTML = entries.map((entry) => {
    const date = new Date(entry.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    return `<li class="${entry === current ? 'current' : ''}">${entry.score.toFixed(1)}s · ${entry.wrong} wrong · ${date}</li>`;
  }).join('') || '<li>No scores yet.</li>';
}

function finishSmashGame() {
  window.clearInterval(smashTimerId);
  smashGrid.innerHTML = '';
  smashGame.classList.add('hidden');
  smashResults.classList.remove('hidden');
  const penaltySeconds = smashWrongCount * 2;
  smashScoreValue = Number((smashActiveSeconds + penaltySeconds).toFixed(1));
  smashState.finished = true;
  saveSmashState();
  const highScoreKey = getScopedKey(SMASH_HIGH_SCORE_KEY);
  const previousHighScore = Number(localStorage.getItem(highScoreKey));
  const hasValidHighScore = Number.isFinite(previousHighScore) && previousHighScore > 0;
  const isNewBest = !hasValidHighScore || smashScoreValue < previousHighScore;
  if (isNewBest) localStorage.setItem(highScoreKey, String(smashScoreValue));
  smashScore.textContent = `Time: ${smashScoreValue.toFixed(1)} seconds (${smashWrongCount} wrong-click ${smashWrongCount === 1 ? 'penalty' : 'penalties'})`;
  const bestTime = isNewBest ? smashScoreValue : previousHighScore;
  smashHighScore.textContent = `Best time: ${bestTime.toFixed(1)} seconds${isNewBest ? ' — new best!' : ''}`;
  const { entries, current } = recordSmashScore(smashScoreValue, smashWrongCount);
  renderSmashLeaderboard(entries, current);
  if (studySettingsButton) studySettingsButton.classList.remove('hidden');
  if (smashLanguageToggle) smashLanguageToggle.classList.remove('hidden');
}

async function validateConjugationAnswer() {
  const inputs = [...conjugationGameSentence.querySelectorAll('.conjugation-inline-answer')];
  const missing = inputs.filter((input) => !input.value.trim());
  if (missing.length) {
    conjugationGameFeedback.textContent = `Fill in all ${missing.length} remaining blank${missing.length === 1 ? '' : 's'} first.`;
    conjugationGameFeedback.className = 'status error';
    missing[0].focus({ preventScroll: true });
    return;
  }

  let correctCount = 0;
  const wrongAnswers = [];
  inputs.forEach((input) => {
    const index = Number(input.dataset.blankIndex);
    const blank = conjugationExercise.blanks[index];
    const typedAnswer = input.value.trim();
    conjugationAnswers[index] = typedAnswer;
    const acceptedAnswers = [blank.answer, ...(Array.isArray(blank.alternatives) ? blank.alternatives : [])]
      .filter(Boolean)
      .map(normalizeAnswer);
    const isCorrect = acceptedAnswers.includes(normalizeAnswer(typedAnswer));
    input.classList.toggle('conjugation-answer-correct', isCorrect);
    input.classList.toggle('conjugation-answer-wrong', !isCorrect);
    if (isCorrect) correctCount += 1;
    else wrongAnswers.push(`${index + 1}: ${blank.answer}`);
  });

  if (!wrongAnswers.length) {
    conjugationGameFeedback.textContent = 'Congratulations! You finished this paragraph!';
    conjugationGameFeedback.className = 'status success';
    conjugationGameSubmit.disabled = true;
    if (conjugationNewParagraph) conjugationNewParagraph.classList.remove('hidden');
    return;
  }

  conjugationGameFeedback.textContent = `${correctCount} of ${inputs.length} correct. Corrections: ${wrongAnswers.join(' | ')}`;
  conjugationGameFeedback.className = 'status error';
}

function updateContextKeyboardLayout() {
  if (!studyPanel.classList.contains('context-writing-active')) return;

  const viewportHeight = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  const keyboardVisible = contextInitialViewportHeight !== null
    && contextInitialViewportHeight - viewportHeight > 120;
  studyPanel.classList.toggle('keyboard-visible', keyboardVisible);
}

function advanceContextGame() {
  const currentScrollPosition = window.scrollY;
  const currentPanelScrollPosition = studyPanel.scrollTop;
  if ((contextProgress.position || 0) >= contextQueue.length - 1) {
    contextProgress.complete = true;
    contextProgress.position = contextQueue.length;
    saveContextProgress();
    showContextResults(true);
    return;
  }
  contextProgress.position += 1;
  saveContextProgress();
  renderContextGameCard();
  window.scrollTo(0, currentScrollPosition);
  studyPanel.scrollTop = currentPanelScrollPosition;
  contextGameAnswer.focus({ preventScroll: true });
}

function newFlashState() {
  return { queue: currentCards.map(cardKey), position: 0, ratings: {}, round: 1, complete: false };
}

function loadFlashState() {
  const saved = readGameState('flashcards');
  const validKeys = new Set(currentCards.map(cardKey));
  const queue = Array.isArray(saved?.queue) ? saved.queue.filter((key) => validKeys.has(key)) : [];
  if (!queue.length) return newFlashState();
  return {
    queue,
    position: Math.min(Math.max(saved.position || 0, 0), queue.length - 1),
    ratings: saved.ratings && typeof saved.ratings === 'object' ? saved.ratings : {},
    round: saved.round || 1,
    complete: Boolean(saved.complete),
  };
}

function saveFlashState() {
  saveGameState('flashcards', flashState);
}

function getFlashCard() {
  if (!flashState) return null;
  const key = flashState.queue[flashState.position];
  return currentCards.find((card) => cardKey(card) === key) || null;
}

function getStudiedCard() {
  return (activeGame === 'flashcards' && getFlashCard()) || currentCards[currentIndex];
}

function setFlashcardControlsHidden(hidden) {
  [document.getElementById('speak-btn'), document.getElementById('flip-btn'), document.getElementById('nav-row')]
    .forEach((element) => element && element.classList.toggle('hidden', hidden));
  if (hidden && rateRow) rateRow.classList.add('hidden');
}

function renderFlashcardResults() {
  const { queue, ratings } = flashState;
  const review = queue.filter((key) => ratings[key] === 'review');
  const know = queue.filter((key) => ratings[key] === 'know').length;
  const unrated = queue.length - know - review.length;
  const cardsByKey = new Map(currentCards.map((card) => [cardKey(card), card]));

  flashcardResultsTitle.textContent = review.length ? 'Round complete' : 'All done! 🎉';
  flashcardResultsSummary.textContent = `You went through ${queue.length} ${queue.length === 1 ? 'card' : 'cards'}. `
    + `Got it: ${know}. Still learning: ${review.length}.${unrated ? ` Not rated: ${unrated}.` : ''}`;
  flashcardResultsList.innerHTML = review
    .map((key) => cardsByKey.get(key))
    .filter(Boolean)
    .map((card) => `<span><strong>${escapeHtml(card.front)}</strong> – ${escapeHtml(card.back)}</span>`)
    .join('');
  if (flashcardReviewButton) {
    flashcardReviewButton.classList.toggle('hidden', review.length === 0);
    flashcardReviewButton.textContent = `Review ${review.length} ${review.length === 1 ? 'word' : 'words'} again`;
  }
  flashcardResults.classList.remove('hidden');
}

function renderFlashcardState() {
  const finished = flashState.complete;
  flashcard.classList.toggle('hidden', finished);
  setFlashcardControlsHidden(finished);
  if (finished) {
    renderFlashcardResults();
    return;
  }
  flashcardResults.classList.add('hidden');

  const card = getFlashCard();
  if (!card) {
    frontText.textContent = 'No cards left';
    backText.textContent = 'Delete or add a card to continue';
    phraseText.textContent = '';
    phraseTranslation.textContent = '';
    noteText.textContent = '';
    flashcardProgress.textContent = '';
    flashcardProgressBar.style.width = '0%';
    backSide.classList.add('hidden');
    flipped = false;
    return;
  }

  currentIndex = currentCards.indexOf(card);
  const total = flashState.queue.length;
  flashcardProgress.textContent = `Card ${flashState.position + 1} of ${total}${flashState.round > 1 ? ` · review round ${flashState.round}` : ''}`;
  flashcardProgressBar.style.width = `${(flashState.position / total) * 100}%`;
  frontText.textContent = card.front || 'No term';
  backText.textContent = card.back || 'No translation';
  phraseText.textContent = card.phrase ? `Example: ${card.phrase}` : 'No phrase saved';
  phraseTranslation.textContent = card.phrase_translation || '';
  noteText.textContent = card.note ? `Note: ${card.note}` : '';
  backSide.classList.add('hidden');
  if (rateRow) rateRow.classList.add('hidden');
  flipped = false;
}

function renderCurrentCard() {
  if (activeGame === 'flashcards' && flashState) {
    renderFlashcardState();
    return;
  }

  const card = currentCards[currentIndex];
  if (!card) {
    frontText.textContent = 'No cards left';
    backText.textContent = 'Delete or add a card to continue';
    phraseText.textContent = '';
    phraseTranslation.textContent = '';
    noteText.textContent = '';
    backSide.classList.add('hidden');
    flipped = false;
    return;
  }

  frontText.textContent = card.front || 'No term';
  backText.textContent = card.back || 'No translation';
  phraseText.textContent = card.phrase ? `Example: ${card.phrase}` : 'No phrase saved';
  phraseTranslation.textContent = card.phrase_translation || '';
  noteText.textContent = card.note ? `Note: ${card.note}` : '';

  backSide.classList.add('hidden');
  flipped = false;
}

function flipCard() {
  if (!getStudiedCard()) return;
  flipped = !flipped;
  backSide.classList.toggle('hidden', !flipped);
  if (activeGame === 'flashcards' && rateRow) rateRow.classList.toggle('hidden', !flipped);
}

function goNext() {
  if (activeGame === 'flashcards' && flashState) {
    if (!flashState.queue.length) return;
    if (flashState.position >= flashState.queue.length - 1) flashState.complete = true;
    else flashState.position += 1;
    saveFlashState();
    renderCurrentCard();
    return;
  }

  if (!currentCards.length) return;
  currentIndex = (currentIndex + 1) % currentCards.length;
  renderCurrentCard();
}

function goPrevious() {
  if (activeGame === 'flashcards' && flashState) {
    if (flashState.position === 0) return;
    flashState.position -= 1;
    saveFlashState();
    renderCurrentCard();
    return;
  }

  if (!currentCards.length) return;
  currentIndex = (currentIndex - 1 + currentCards.length) % currentCards.length;
  renderCurrentCard();
}

function rateFlashcard(rating) {
  const card = getFlashCard();
  if (!card) return;
  flashState.ratings[cardKey(card)] = rating;
  goNext();
}

function startFlashcardReviewRound() {
  const review = flashState.queue.filter((key) => flashState.ratings[key] === 'review');
  if (!review.length) return;
  const ratings = { ...flashState.ratings };
  review.forEach((key) => { delete ratings[key]; });
  flashState = { queue: shuffledCopy(review), position: 0, ratings, round: flashState.round + 1, complete: false };
  saveFlashState();
  renderCurrentCard();
}

function restartFlashcards() {
  flashState = newFlashState();
  saveFlashState();
  renderCurrentCard();
}

function openGoogleTranslateText(text, language = 'uk-UA') {
  if (!text) return;

  const cleanText = String(text).trim();
  if (!cleanText) return;

  const targetLanguage = language === 'uk-UA' ? 'uk' : 'en';
  const fromLanguage = language === 'uk-UA' ? 'uk' : 'en';
  const translateUrl = `https://translate.google.com/?sl=${fromLanguage}&tl=${targetLanguage}&text=${encodeURIComponent(cleanText)}&op=translate`;
  window.open(translateUrl, '_blank', 'noopener,noreferrer');
}

// Browsers load their speech voices asynchronously, so keep a cached list that updates itself.
let speechVoices = [];

function loadSpeechVoices() {
  if (!('speechSynthesis' in window)) return;
  speechVoices = window.speechSynthesis.getVoices();
}

if ('speechSynthesis' in window) {
  loadSpeechVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', loadSpeechVoices);
}

function findSpeechVoice(language) {
  const wanted = language.toLowerCase();
  const prefix = wanted.slice(0, 2);
  const normalized = (voice) => String(voice.lang || '').toLowerCase().replace('_', '-');
  const matches = speechVoices.filter((voice) => normalized(voice).startsWith(prefix));
  // Prefer an exact locale match, then the higher-quality "Premium" or "Enhanced" downloads.
  // Apple marks the quality in the voice id (for example com.apple.voice.enhanced.uk-UA.Lesya) as well as the name.
  const label = (voice) => `${voice.name} ${voice.voiceURI || ''}`;
  const quality = (voice) => (/premium/i.test(label(voice)) ? 2 : /enhanced/i.test(label(voice)) ? 1 : 0);
  const rank = (voice) => (normalized(voice) === wanted ? 10 : 0) + quality(voice);
  return matches.sort((a, b) => rank(b) - rank(a))[0] || null;
}

function speakText(text, language = 'uk-UA') {
  if (!text) return;

  const cleanText = String(text).trim();
  if (!cleanText) return;

  if (!('speechSynthesis' in window)) {
    openGoogleTranslateText(cleanText, language);
    return;
  }

  if (!speechVoices.length) loadSpeechVoices();
  const voice = findSpeechVoice(language);

  // The voice list is empty until the browser has loaded it, so only give up when it is loaded
  // and has no voice for this language. Then Google Translate in a new tab is the last resort.
  if (!voice && speechVoices.length) {
    openGoogleTranslateText(cleanText, language);
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = voice ? voice.lang : language;
  if (voice) utterance.voice = voice;
  utterance.rate = 0.95;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

// Ukrainian pronunciation comes from Gemini text-to-speech. The Edge Function generates a clip for each
// word in the background on the server and stores it in a public Supabase Storage bucket, so this works
// even while the app is closed and every device shares the same clip. The app downloads a clip when it
// is needed and keeps a copy on the device, so replays are instant and work offline.
const AUDIO_DB_NAME = 'languini-audio';
const AUDIO_STORE = 'clips';
const AUDIO_CACHE_VERSION = 'v1';
const AUDIO_PREPARE_BATCH = 100;
const AUDIO_RECHECK_MS = 45000;
const AUDIO_MAX_RECHECKS = 12;
const AUDIO_DOWNLOAD_WORKERS = 4;
const speakButton = document.getElementById('speak-btn');
const speakButtonLabel = speakButton ? speakButton.textContent : '';
const audioStatus = document.getElementById('audio-status');
let cloudAudio = null;
let speakRequestId = 0;
let audioDbPromise = null;
let audioSyncTimer = null;
let audioRecheckTimer = null;
let audioSyncRunning = false;
let audioReadyTexts = new Set();
let audioTotalTexts = new Set();
let audioQueuedCount = 0;
let audioServiceProblem = false;
let audioPausedSeconds = 0;

function audioText(text) {
  return String(text || '').trim().slice(0, 200);
}

function audioKey(text) {
  return `${AUDIO_CACHE_VERSION}|uk|${text}`;
}

async function audioClipUrl(text) {
  const config = window.FLASHCARDS_CONFIG || {};
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${config.supabaseUrl}/storage/v1/object/public/pronunciations/${AUDIO_CACHE_VERSION}/${hex}.wav`;
}

function updateAudioStatus() {
  if (!audioStatus) return;
  const total = audioTotalTexts.size;
  const ready = audioReadyTexts.size;
  let message = '';
  if (!total) message = '';
  else if (ready >= total) message = `Pronunciation audio: all ${total} ${total === 1 ? 'word is' : 'words are'} ready.`;
  else if (audioPausedSeconds > 0) {
    const hours = Math.max(1, Math.round(audioPausedSeconds / 3600));
    message = `Pronunciation audio: ${ready} of ${total} ready. Google limits voice generation to a number of words per day and that limit was reached. The rest continue automatically the next time you open the app after it resets (in about ${hours} ${hours === 1 ? 'hour' : 'hours'}).`;
  } else if (audioServiceProblem) message = `Pronunciation audio: ${ready} of ${total} ready. The audio service could not be reached, so it will try again next time you open the app.`;
  else if (audioQueuedCount > 0) message = `Preparing pronunciation audio on the server: ${ready} of ${total} ready. You can close the app.`;
  else message = `Pronunciation audio: ${ready} of ${total} ready.`;
  audioStatus.textContent = message;
}

function openAudioDb() {
  if (!audioDbPromise) {
    audioDbPromise = new Promise((resolve) => {
      if (!('indexedDB' in window)) return resolve(null);
      const request = indexedDB.open(AUDIO_DB_NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(AUDIO_STORE);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    });
  }
  return audioDbPromise;
}

async function readCachedClip(key) {
  const db = await openAudioDb();
  if (!db) return null;
  return new Promise((resolve) => {
    const request = db.transaction(AUDIO_STORE).objectStore(AUDIO_STORE).get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => resolve(null);
  });
}

async function readCachedKeys() {
  const db = await openAudioDb();
  if (!db) return new Set();
  return new Promise((resolve) => {
    const request = db.transaction(AUDIO_STORE).objectStore(AUDIO_STORE).getAllKeys();
    request.onsuccess = () => resolve(new Set(request.result));
    request.onerror = () => resolve(new Set());
  });
}

async function saveCachedClip(key, blob) {
  const db = await openAudioDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const transaction = db.transaction(AUDIO_STORE, 'readwrite');
      transaction.objectStore(AUDIO_STORE).put(blob, key);
      transaction.oncomplete = () => resolve(true);
      transaction.onerror = () => resolve(false);
      transaction.onabort = () => resolve(false);
    } catch (error) {
      resolve(false);
    }
  });
}

function base64ToBlob(base64, mimeType) {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new Blob([bytes], { type: mimeType });
}

async function callAudioFunction(body) {
  const config = window.FLASHCARDS_CONFIG || {};
  const response = await fetch(getConjugationFunctionUrl(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: config.supabaseAnonKey,
      Authorization: `Bearer ${config.supabaseAnonKey}`,
    },
    body: JSON.stringify(body),
  });
  const result = await response.json();
  if (!response.ok || result.error) throw new Error(result.error || 'The audio service returned an error.');
  return result;
}

// Gets a clip from the server's storage, asking the server to generate it right now if it is missing.
async function downloadClip(text) {
  try {
    const response = await fetch(await audioClipUrl(text));
    if (response.ok) return await response.blob();
  } catch (error) {
    // Fall through to the function, which also covers a browser that cannot read the storage address.
  }
  const result = await callAudioFunction({ mode: 'speak', text });
  if (!result.audio) throw new Error('No audio returned.');
  return base64ToBlob(result.audio, result.mimeType || 'audio/wav');
}

// Downloads a clip once, even if a tap and a background download ask for the same word together.
const audioInflight = new Map();
function downloadAndCacheClip(text) {
  const key = audioKey(text);
  if (!audioInflight.has(key)) {
    const promise = downloadClip(text)
      .then(async (clip) => {
        await saveCachedClip(key, clip);
        audioReadyTexts.add(text);
        updateAudioStatus();
        return clip;
      })
      .finally(() => audioInflight.delete(key));
    audioInflight.set(key, promise);
  }
  return audioInflight.get(key);
}

// Tells the server which words need clips. The server answers straight away and generates the missing
// ones in the background. Returns the words that are ready now and how many are still being made.
async function prepareWordAudio(texts) {
  const ready = [];
  let queued = 0;
  let pausedSeconds = 0;
  for (let offset = 0; offset < texts.length; offset += AUDIO_PREPARE_BATCH) {
    const result = await callAudioFunction({ mode: 'prepare', words: texts.slice(offset, offset + AUDIO_PREPARE_BATCH) });
    ready.push(...(result.ready || []));
    queued += (result.queued || []).length;
    if (result.paused) pausedSeconds = Math.max(pausedSeconds, result.retryAfterSeconds || 3600);
  }
  return { ready, queued, pausedSeconds };
}

async function syncWordAudio(recheckCount = 0) {
  if (!getConjugationFunctionUrl() || audioSyncRunning) return;
  audioSyncRunning = true;
  window.clearTimeout(audioRecheckTimer);

  try {
    const savedKeys = await readCachedKeys();
    audioTotalTexts = new Set();
    audioReadyTexts = new Set();
    const toPrepare = [];
    readWordBank().forEach((word) => {
      const text = audioText(word.front);
      if (!text || audioTotalTexts.has(text)) return;
      audioTotalTexts.add(text);
      if (savedKeys.has(audioKey(text))) audioReadyTexts.add(text);
      else toPrepare.push(text);
    });
    updateAudioStatus();

    if (!toPrepare.length || navigator.onLine === false) {
      audioQueuedCount = 0;
      return;
    }

    const { ready, queued, pausedSeconds } = await prepareWordAudio(toPrepare);
    ready.forEach((text) => audioReadyTexts.add(text));
    audioQueuedCount = queued;
    audioServiceProblem = false;
    audioPausedSeconds = queued > 0 ? pausedSeconds : 0;
    // The server is still working on some words, so look again shortly (while the app stays open).
    // When Google's daily limit has been reached, waiting a few minutes will not help.
    if (queued > 0 && !audioPausedSeconds && recheckCount < AUDIO_MAX_RECHECKS) {
      audioRecheckTimer = window.setTimeout(() => syncWordAudio(recheckCount + 1), AUDIO_RECHECK_MS);
    }
  } catch (error) {
    audioServiceProblem = true;
  } finally {
    audioSyncRunning = false;
    updateAudioStatus();
  }
}

function scheduleSyncWordAudio() {
  window.clearTimeout(audioSyncTimer);
  audioSyncTimer = window.setTimeout(() => syncWordAudio(), 800);
}

// When a set is opened, ask for its words first and keep copies on the device so they play instantly.
async function prioritizeWordAudio(cards) {
  if (!getConjugationFunctionUrl()) return;
  const texts = [...new Set((cards || []).map((card) => audioText(card.front)).filter(Boolean))];
  try {
    const savedKeys = await readCachedKeys();
    const missing = texts.filter((text) => !savedKeys.has(audioKey(text)));
    if (!missing.length || navigator.onLine === false) return;

    const { ready } = await prepareWordAudio(missing);
    const queue = [...ready];
    const worker = async () => {
      while (queue.length) {
        try {
          await downloadAndCacheClip(queue.shift());
        } catch (error) {
          // This word is fetched when it is tapped instead.
        }
      }
    };
    await Promise.all(Array.from({ length: Math.min(AUDIO_DOWNLOAD_WORKERS, queue.length) }, worker));
  } catch (error) {
    // The words are still prepared by the regular check.
  }
}

// A tiny silent clip. Playing it inside the tap lets iOS allow the real clip to play after the
// network request finishes, which would otherwise be blocked as "not started by the user".
function silentClipUrl() {
  const samples = 200;
  const buffer = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(buffer);
  const writeText = (offset, text) => [...text].forEach((character, index) => view.setUint8(offset + index, character.charCodeAt(0)));
  writeText(0, 'RIFF');
  view.setUint32(4, 36 + samples * 2, true);
  writeText(8, 'WAVEfmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, 24000, true);
  view.setUint32(28, 48000, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeText(36, 'data');
  view.setUint32(40, samples * 2, true);
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function unlockCloudAudio() {
  if (!cloudAudio) cloudAudio = new Audio();
  cloudAudio.pause();
  cloudAudio.src = silentClipUrl();
  cloudAudio.play().catch(() => {});
}

function showSpeakButtonMessage(message, button = speakButton, label = speakButtonLabel) {
  if (!button) return;
  button.textContent = message;
  window.setTimeout(() => {
    if (button.textContent === message) button.textContent = label;
  }, 3000);
}

// Only the Gemini voice is used for Ukrainian. If it cannot be loaded the button says so, because
// quietly switching to the much poorer device voice just made the same word sound different each time.
async function speakUkrainianWithCloudVoice(text, button = speakButton, label = speakButtonLabel, callbacks = {}) {
  const cleanText = audioText(text);
  if (!cleanText) return;

  const requestId = speakRequestId + 1;
  speakRequestId = requestId;
  unlockCloudAudio();

  let failureMessage = '';
  try {
    let clip = await readCachedClip(audioKey(cleanText));
    if (!clip) {
      // Not on this device yet: download it from the server, which generates it first if it is missing.
      if (button) {
        button.disabled = true;
        button.textContent = 'Loading...';
      }
      try {
        clip = await downloadAndCacheClip(cleanText);
      } catch (error) {
        await new Promise((resolve) => window.setTimeout(resolve, 600));
        clip = await downloadAndCacheClip(cleanText);
      }
    }
    if (requestId !== speakRequestId) return;
    const clipUrl = URL.createObjectURL(clip);
    cloudAudio.src = clipUrl;
    cloudAudio.onended = () => {
      URL.revokeObjectURL(clipUrl);
      if (callbacks.onEnded) callbacks.onEnded();
    };
    await cloudAudio.play();
    if (callbacks.onStarted) callbacks.onStarted();
  } catch (error) {
    if (callbacks.onFailed && requestId === speakRequestId) callbacks.onFailed();
    if (error && error.name === 'NotAllowedError') failureMessage = '🔊 Tap again to play';
    else if (/rate limit|too_many_requests/i.test(String(error && error.message))) failureMessage = '🔊 Daily voice limit reached';
    else failureMessage = '🔊 Could not load, tap to retry';
  } finally {
    if (button) {
      button.disabled = false;
      button.textContent = label;
      if (failureMessage && requestId === speakRequestId) showSpeakButtonMessage(failureMessage, button, label);
    }
  }
}

function handleSpeak() {
  const card = getStudiedCard();
  if (!card) return;
  if (flipped) {
    speakText(card.back, 'en-US');
    return;
  }
  speakUkrainianWithCloudVoice(card.front);
}

uploadForm.addEventListener('submit', handleUpload);
createSelectedSetButton.addEventListener('click', createSetFromSelectedRows);
selectAllRowsButton.addEventListener('click', () => {
  const checkboxes = selectionList.querySelectorAll('input[type="checkbox"]');
  const allChecked = [...checkboxes].every((checkbox) => checkbox.checked);
  checkboxes.forEach((checkbox) => {
    checkbox.checked = !allChecked;
  });
});
backButton.addEventListener('click', () => {
  const contextGameIsOpen = contextGame && !contextGame.classList.contains('hidden');
  const conjugationGameIsOpen = conjugationGame && !conjugationGame.classList.contains('hidden');
  const smashGameIsOpen = smashGame && !smashGame.classList.contains('hidden');
  const smashResultsAreOpen = smashResults && !smashResults.classList.contains('hidden');
  const contextResultsAreOpen = contextResults && !contextResults.classList.contains('hidden');
  const flashcardStudyIsOpen = flashcard && !flashcard.classList.contains('hidden');
  const listeningIsOpen = (listeningGame && !listeningGame.classList.contains('hidden'))
    || (listeningResults && !listeningResults.classList.contains('hidden'));
  if (activeGame || listeningIsOpen || contextGameIsOpen || conjugationGameIsOpen || smashGameIsOpen || smashResultsAreOpen || contextResultsAreOpen || flashcardStudyIsOpen) {
    showStudyOptions();
    return;
  }
  showMainView();
});

if (deleteAllWordsButton) {
  deleteAllWordsButton.addEventListener('click', deleteAllWords);
}

if (selectWordsButton) {
  selectWordsButton.addEventListener('click', () => setWordSelectMode(!wordSelectMode));
}

if (selectAllWordsButton) {
  selectAllWordsButton.addEventListener('click', toggleSelectAllWords);
}

if (deleteSelectedWordsButton) {
  deleteSelectedWordsButton.addEventListener('click', deleteSelectedWords);
}

if (wordSortSelect) {
  wordSortSelect.addEventListener('change', (event) => {
    const nextSort = event.target.value === 'oldest' ? 'oldest' : 'newest';
    setWordSortPreference(nextSort);
    renderWordList();
  });
}

if (setSortSelect) {
  setSortSelect.addEventListener('change', (event) => {
    const nextSort = event.target.value === 'oldest' ? 'oldest' : 'newest';
    setSetSortPreference(nextSort);
    renderSetList();
  });
}

function applyWordInputKeyboardHints() {
  if (addWordFrontInput) {
    addWordFrontInput.setAttribute('lang', 'uk-UA');
    addWordFrontInput.setAttribute('inputmode', 'text');
    addWordFrontInput.setAttribute('autocapitalize', 'none');
    addWordFrontInput.setAttribute('autocorrect', 'off');
  }

  if (addWordBackInput) {
    addWordBackInput.setAttribute('lang', 'en-US');
    addWordBackInput.setAttribute('inputmode', 'latin');
    addWordBackInput.setAttribute('autocapitalize', 'sentences');
    addWordBackInput.setAttribute('autocorrect', 'on');
  }

  if (addWordPhraseInput) {
    addWordPhraseInput.setAttribute('lang', 'uk-UA');
    addWordPhraseInput.setAttribute('inputmode', 'text');
    addWordPhraseInput.setAttribute('autocapitalize', 'sentences');
    addWordPhraseInput.setAttribute('autocorrect', 'off');
  }
}

if (toggleAddWordFormButton && addWordForm) {
  toggleAddWordFormButton.addEventListener('click', () => {
    const isHidden = addWordForm.classList.toggle('hidden');
    toggleAddWordFormButton.textContent = isHidden ? 'Add word' : 'Close';
    if (!isHidden) {
      applyWordInputKeyboardHints();
      if (addWordFrontInput) {
        addWordFrontInput.focus();
      }
    }
  });
}

if (addWordForm) {
  applyWordInputKeyboardHints();
  addWordForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const front = (addWordFrontInput ? addWordFrontInput.value : '').trim();
    const back = (addWordBackInput ? addWordBackInput.value : '').trim();
    const phrase = (addWordPhraseInput ? addWordPhraseInput.value : '').trim();

    if (!front || !back) {
      showStatus('Please enter both a word and its meaning.', 'error');
      return;
    }

    const nextWords = mergeUniqueWordEntries(readWordBank(), [{
      id: `manual-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      front,
      back,
      phrase,
      note: '',
    }]);

    saveWordBank(nextWords);
    renderWordList();
    addWordForm.reset();
    addWordForm.classList.add('hidden');
    toggleAddWordFormButton.textContent = 'Add word';
    showStatus('Word added.', 'success');
  });
}

if (beginStudyButton) {
  beginStudyButton.addEventListener('click', beginStudySession);
}

if (contextGameStartButton) {
  contextGameStartButton.addEventListener('click', startContextWritingGame);
}

if (conjugationGameStartButton) {
  conjugationGameStartButton.addEventListener('click', startConjugationGame);
}

if (smashGameStartButton) {
  smashGameStartButton.addEventListener('click', () => startSmashGame(false));
}

if (smashGrid) {
  smashGrid.addEventListener('click', handleSmashChoice);
}

if (smashLanguageToggle) {
  smashLanguageToggle.addEventListener('click', () => {
    smashPromptLanguage = smashPromptLanguage === 'en' ? 'uk' : 'en';
    smashLanguageToggle.textContent = smashPromptLanguage === 'en' ? 'Prompt: English' : 'Prompt: Ukrainian';
    if (smashGame && !smashGame.classList.contains('hidden')) renderSmashRound();
  });
}

if (lmatchGameStartButton) lmatchGameStartButton.addEventListener('click', () => startListeningMatch(false));
if (lmatchPlayAgain) lmatchPlayAgain.addEventListener('click', () => startListeningMatch(true));
if (lmatchPlay) lmatchPlay.addEventListener('click', playLmatchWord);
if (lmatchGrid) lmatchGrid.addEventListener('click', handleLmatchChoice);
if (testGameStartButton) testGameStartButton.addEventListener('click', () => startLongTest(false));
if (testSubmit) testSubmit.addEventListener('click', checkTestAnswer);
if (testNext) testNext.addEventListener('click', advanceLongTest);
if (testRestartButton) testRestartButton.addEventListener('click', () => startLongTest(true));
if (testRetryButton) {
  testRetryButton.addEventListener('click', () => {
    const keys = JSON.parse(testRetryButton.dataset.keys || '[]');
    startLongTest(true, keys, (testState?.round || 1) + 1);
  });
}
if (testAnswer) {
  testAnswer.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      checkTestAnswer();
    }
  });
  testAnswer.addEventListener('focus', () => {
    updateContextKeyboardLayout();
    window.setTimeout(updateContextKeyboardLayout, 250);
  });
  testAnswer.addEventListener('blur', () => {
    if (!window.visualViewport) studyPanel.classList.remove('keyboard-visible');
  });
}
if (listeningGameStartButton) listeningGameStartButton.addEventListener('click', () => startListeningGame(false));
if (listeningPlayAgain) listeningPlayAgain.addEventListener('click', () => startListeningGame(true));
if (listeningPlay) listeningPlay.addEventListener('click', playListeningSentence);
if (listeningCheck) listeningCheck.addEventListener('click', checkListeningAnswer);
if (listeningNext) listeningNext.addEventListener('click', advanceListeningGame);
if (listeningClear) {
  listeningClear.addEventListener('click', () => {
    if (!listeningRound || listeningRound.finished) return;
    listeningRound.placed = [];
    listeningRound.checked = false;
    listeningFeedback.textContent = '';
    listeningFeedback.className = 'status';
    drawListeningRound();
  });
}
if (listeningAnswer) listeningAnswer.addEventListener('click', handleListeningWord);
if (listeningBank) listeningBank.addEventListener('click', handleListeningWord);

if (smashPlayAgain) {
  smashPlayAgain.addEventListener('click', () => startSmashGame(true));
}

if (conjugationGameSubmit) {
  conjugationGameSubmit.addEventListener('click', validateConjugationAnswer);
}

if (conjugationNewParagraph) {
  conjugationNewParagraph.addEventListener('click', startConjugationGame);
}

if (conjugationEnglishToggle && conjugationGameEnglish) {
  conjugationEnglishToggle.addEventListener('click', () => {
    const isHidden = conjugationGameEnglish.classList.toggle('hidden');
    conjugationEnglishToggle.textContent = isHidden ? 'English' : 'Hide English';
    // The translation is only requested (and paid for) the first time it is shown.
    if (isHidden || !conjugationExercise || conjugationExercise.translation) return;
    const exercise = conjugationExercise;
    conjugationGameEnglish.textContent = 'Translating...';
    requestConjugationTranslation(exercise.paragraph)
      .then((translation) => { exercise.translation = translation; })
      .catch(() => {})
      .finally(() => {
        if (conjugationExercise === exercise) {
          conjugationGameEnglish.textContent = exercise.translation || 'English translation is not available for this paragraph.';
        }
      });
  });
}

if (conjugationGameSentence) {
    conjugationGameSentence.addEventListener('input', updateConjugationSubmitState);
  conjugationGameSentence.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      validateConjugationAnswer();
    }
  });
}

function checkContextAnswer() {
  const card = getContextCard();
    if (!card) return;

    const isCorrect = normalizeAnswer(contextGameAnswer.value) === normalizeAnswer(card.front);
    contextProgress.attempts = (contextProgress.attempts || 0) + 1;
    // The score only counts the first time each word is answered. Words missed then come back for
    // practice, but a correct answer on the retry does not add to the score.
    const wordKey = card.id || card.front;
    contextProgress.firstTry = contextProgress.firstTry || {};
    if (contextProgress.firstTry[wordKey] === undefined) {
      contextProgress.firstTry[wordKey] = isCorrect;
      contextProgress.correct = Object.values(contextProgress.firstTry).filter(Boolean).length;
    }
    if (!isCorrect) {
      const mistakeKey = card.id || card.front;
      const existingMistake = contextProgress.mistakes[mistakeKey] || { front: card.front, back: card.back, count: 0 };
      existingMistake.count += 1;
      contextProgress.mistakes[mistakeKey] = existingMistake;
      if (!contextQueue.slice((contextProgress.position || 0) + 1).includes(card.id)) {
        contextQueue.push(card.id);
        contextProgress.queue = contextQueue;
      }
    }
    saveContextProgress();
    contextGameFeedback.textContent = isCorrect
      ? 'Correct!'
      : `Not quite. The word is ${card.front}.`;
    contextGameFeedback.className = `status ${isCorrect ? 'success' : 'error'}`;
    contextGameNext.classList.remove('hidden');
    contextGameAnswer.focus({ preventScroll: true });
}

if (contextGameSubmit) {
  contextGameSubmit.addEventListener('click', checkContextAnswer);
}

if (contextGameAnswer) {
  contextGameAnswer.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      checkContextAnswer();
    }
  });

  contextGameAnswer.addEventListener('focus', () => {
    updateContextKeyboardLayout();
    window.setTimeout(updateContextKeyboardLayout, 250);
  });
  contextGameAnswer.addEventListener('blur', () => {
    if (!window.visualViewport) {
      studyPanel.classList.remove('keyboard-visible');
    }
  });
}

if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', updateContextKeyboardLayout);
}

if (contextGameNext) {
  contextGameNext.addEventListener('click', advanceContextGame);
}

if (contextGameEnd) {
  contextGameEnd.addEventListener('click', () => {
    showContextResults(false);
  });
}

if (contextResultsContinue) {
  contextResultsContinue.addEventListener('click', () => {
    contextProgress = buildContextProgress(null);
    contextQueue = contextProgress.queue;
    saveContextProgress();
    contextResults.classList.add('hidden');
    contextGame.classList.remove('hidden');
    studyPanel.classList.add('context-writing-active');
    currentIndex = 0;
    renderContextGameCard();
  });
}

if (studySetHeaderButton) {
  studySetHeaderButton.addEventListener('click', showStudyOptions);
}

if (studySettingsButton && studySettingsMenu) {
  studySettingsButton.addEventListener('click', () => {
    if (restartGameButton) restartGameButton.classList.toggle('hidden', !activeGame);
    studySettingsMenu.classList.toggle('hidden');
  });
}

if (restartGameButton) {
  restartGameButton.addEventListener('click', restartActiveGame);
}


if (shuffleCardsButton) {
  shuffleCardsButton.addEventListener('click', () => {
    if (studySettingsMenu) studySettingsMenu.classList.add('hidden');
    if (activeGame === 'flashcards' && flashState) {
      flashState.queue = shuffledCopy(flashState.queue);
      flashState.position = 0;
      flashState.complete = false;
      saveFlashState();
      renderCurrentCard();
      return;
    }

    for (let index = currentCards.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [currentCards[index], currentCards[randomIndex]] = [currentCards[randomIndex], currentCards[index]];
    }
    currentIndex = 0;
    flipped = false;
    if (contextGame && !contextGame.classList.contains('hidden')) {
      contextQueue = shuffledCopy(contextQueue);
      contextProgress.queue = contextQueue;
      contextProgress.position = 0;
      saveContextProgress();
      renderContextGameCard();
    }
  });
}

function setActiveTab(selectedTab) {
  tabButtons.forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === selectedTab));
  tabPanels.forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.panel === selectedTab);
  });
}

function showHomeScreen() {
  app.classList.remove('hidden');
  studyPanel.classList.add('hidden');
  studyPanel.classList.remove('context-writing-active');
  studyPanel.classList.remove('keyboard-visible');
  if (accountButton) accountButton.classList.remove('hidden');
  if (appUpdateButton) appUpdateButton.classList.remove('hidden');
  if (studySettingsMenu) studySettingsMenu.classList.add('hidden');
  if (contextGame) contextGame.classList.add('hidden');
  if (tabBar) {
    tabBar.classList.remove('hidden');
  }
  if (navBackButton) {
    navBackButton.classList.add('hidden');
  }
  setActiveTab('words');
}

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (tabBar) {
      tabBar.classList.remove('hidden');
    }
    if (navBackButton) {
      navBackButton.classList.add('hidden');
    }
    setActiveTab(button.dataset.tab);
  });
});

if (navBackButton) {
  navBackButton.addEventListener('click', showHomeScreen);
}

async function saveCurrentUsername(rawValue) {
  const value = String(rawValue || '').trim();
  if (!value) {
    showStatus('Please enter a username before continuing.', 'error');
    return false;
  }

  const username = setCurrentUsername(value);
  updateUsernameStatus();
  if (usernameModal) {
    usernameModal.classList.add('hidden');
  }
  await syncUserDataFromCloud();
  renderWordList();
  renderSetList();
  showStatus(`Saved user: ${username}`, 'success');
  return true;
}

if (saveUsernameButton) {
  saveUsernameButton.addEventListener('click', async () => {
    await saveCurrentUsername(usernameInput ? usernameInput.value : '');
  });
}

if (accountButton) {
  accountButton.addEventListener('click', () => {
    if (usernameModal) {
      const username = getCurrentUsername();
      if (startUsernameInput) {
        startUsernameInput.value = username === 'default' ? '' : username;
      }
      usernameModal.classList.remove('hidden');
      if (startUsernameInput) {
        startUsernameInput.focus();
      }
    }
  });
}

if (startSaveUsernameButton) {
  startSaveUsernameButton.addEventListener('click', async () => {
    await saveCurrentUsername(startUsernameInput ? startUsernameInput.value : '');
  });
}

if (syncNowButton) {
  syncNowButton.addEventListener('click', async () => {
    syncNowButton.disabled = true;
    if (syncStatus) syncStatus.textContent = 'Syncing...';
    try {
      if (getCurrentUsername() === 'default' && startUsernameInput?.value.trim()) {
        await saveCurrentUsername(startUsernameInput.value);
      }
      const data = await syncUserDataFromCloud();
      renderWordList();
      renderSetList();
      if (syncStatus) syncStatus.textContent = data ? 'Synced successfully.' : 'Saved locally; no cloud record was found yet.';
    } catch (error) {
      if (syncStatus) syncStatus.textContent = error.message;
    } finally {
      syncNowButton.disabled = false;
    }
  });
}

if (usernameInput) {
  usernameInput.addEventListener('keydown', async (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      await saveCurrentUsername(usernameInput.value);
    }
  });
}

if (startUsernameInput) {
  startUsernameInput.addEventListener('keydown', async (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      await saveCurrentUsername(startUsernameInput.value);
    }
  });
}

if (addSetButton) {
  addSetButton.addEventListener('click', toggleSetBuilder);
}

if (createSetFromWordBankButton) {
  createSetFromWordBankButton.addEventListener('click', createSetFromWordBank);
}

if (closeSetBuilderButton) {
  closeSetBuilderButton.addEventListener('click', () => {
    if (!setBuilder) return;
    setBuilder.classList.add('hidden');
    resetSetBuilderState();
    if (addSetButton) {
      addSetButton.textContent = 'Add set';
    }
  });
}

if (chunkSetCheckbox) {
  chunkSetCheckbox.addEventListener('change', updateSetBuilderMode);
}

if (setBuilderList) {
  setBuilderList.addEventListener('change', (event) => {
    const checkbox = event.target.closest('input[type="checkbox"][data-word-index]');
    if (!checkbox) return;
    const index = Number(checkbox.dataset.wordIndex);
    applyWordSelection(index, checkbox.checked);
  });
}

removeLegacyDemoSetsFromStorage();
updateUsernameStatus();
ensureUsernamePrompt();
scheduleSyncWordAudio();
if (getCloudConfig()) {
  syncUserDataFromCloud().then(() => {
    renderWordList();
    renderSetList();
  });
}
setActiveTab('words');

document.getElementById('flip-btn').addEventListener('click', flipCard);
document.getElementById('next-btn').addEventListener('click', goNext);
document.getElementById('prev-btn').addEventListener('click', goPrevious);
if (knowButton) knowButton.addEventListener('click', () => rateFlashcard('know'));
if (learningButton) learningButton.addEventListener('click', () => rateFlashcard('review'));
if (flashcardReviewButton) flashcardReviewButton.addEventListener('click', startFlashcardReviewRound);
if (flashcardRestartButton) flashcardRestartButton.addEventListener('click', restartFlashcards);
document.getElementById('speak-btn').addEventListener('click', handleSpeak);
flashcard.addEventListener('click', flipCard);

renderPendingUploadRows();
renderWordList();
renderSetList();
showStatus('');
