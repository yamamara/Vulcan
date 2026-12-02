'use strict';
const $ = id => document.getElementById(id), clone = o => JSON.parse(JSON.stringify(o));
const tile = (text, emoji, color = 'neutral', target) => ({ text, emoji, color, ...(target ? { target } : {}) });
const words = (entries) => entries.map(([text, emoji, color]) => tile(text, emoji, color));
function starter() { const boards = { home: { name: 'Home', tiles: [tile('I', '🙋', 'pronoun'), tile('want', '✨', 'action'), tile('yes', '👍', 'social'), tile('no', '👎', 'social'), tile('help', '🆘', 'social'), tile('stop', '✋', 'social'), tile('more', '➕', 'action'), tile('all done', '✅', 'social'), tile('Food & drink', '🍎', 'folder', 'food'), tile('Fun things', '🎵', 'folder', 'fun'), tile('People', '👥', 'folder', 'people'), tile('Feelings', '🙂', 'folder', 'feelings'), tile('Places', '🏠', 'folder', 'places'), tile('Actions', '🏃', 'folder', 'actions'), tile('Questions', '❓', 'folder', 'questions'), tile('My needs', '💬', 'folder', 'needs'), ...words([['you', '👉', 'pronoun'], ['he', '👨', 'pronoun'], ['she', '👩', 'pronoun'], ['we', '🧑‍🤝‍🧑', 'pronoun'], ['they', '👥', 'pronoun'], ['it', '🔹', 'pronoun'], ['my', '🙋', 'pronoun'], ['this', '👇', 'pronoun'], ['that', '👉', 'pronoun'], ['not', '🚫', 'social'], ['like', '❤️', 'action'], ['need', '❗', 'action'], ['go', '➡️', 'action'], ['come', '👋', 'action'], ['get', '🤲', 'action'], ['give', '🎁', 'action'], ['do', '🛠️', 'action'], ['make', '🧰', 'action'], ['have', '🤲', 'action'], ['can', '💪', 'action'], ['is', '🟰', 'action'], ['are', '🟰', 'action'], ['was', '⏪', 'action'], ['will', '⏩', 'action'], ['eat', '🍽️', 'action'], ['drink', '🥤', 'action'], ['play', '🎮', 'action'], ['look', '👀', 'action'], ['listen', '👂', 'action'], ['say', '💬', 'action'], ['think', '💭', 'action'], ['know', '🧠', 'action'], ['feel', '💗', 'action'], ['good', '👍', 'descriptive'], ['bad', '👎', 'descriptive'], ['big', '🐘', 'descriptive'], ['small', '🐭', 'descriptive'], ['again', '🔁', 'action'], ['different', '🔀', 'descriptive'], ['and', '➕'], ['but', '↔️'], ['because', '💡'], ['please', '🙏', 'social'], ['thank you', '💙', 'social']])] }, food: { name: 'Food & drink', tiles: words([['water', '💧'], ['juice', '🧃'], ['milk', '🥛'], ['snack', '🍪'], ['apple', '🍎'], ['banana', '🍌'], ['crackers', '🧀'], ['pretzel', '🥨'], ['sandwich', '🥪'], ['pizza', '🍕'], ['breakfast', '🍳'], ['lunch', '🥗'], ['dinner', '🍽️'], ['fruit', '🍇'], ['vegetables', '🥕'], ['dessert', '🍨']]) }, fun: { name: 'Fun things', tiles: words([['music', '🎵'], ['movie', '🎬'], ['ball', '⚽'], ['puzzle', '🧩'], ['swing', '🛝'], ['drawing', '🎨'], ['game', '🎮'], ['book', '📚'], ['outside', '🌳'], ['dance', '💃'], ['walk', '🚶'], ['tablet', '📱'], ['YouTube', '▶️'], ['toy', '🧸'], ['rest', '🛋️'], ['friends', '👥']]) }, people: { name: 'People', tiles: words([['mom', '👩'], ['dad', '👨'], ['sister', '👧'], ['brother', '👦'], ['friend', '🧑‍🤝‍🧑'], ['teacher', '🧑‍🏫'], ['doctor', '🧑‍⚕️'], ['me', '🙋'], ['family', '👪'], ['someone', '🧍']]) }, feelings: { name: 'Feelings', tiles: words([['happy', '😊'], ['sad', '😢'], ['angry', '😠'], ['scared', '😨'], ['tired', '😴'], ['hurt', '🤕'], ['excited', '🤩'], ['calm', '😌'], ['worried', '😟'], ['confused', '😕'], ['bored', '😐'], ['overwhelmed', '😣']]) }, places: { name: 'Places', tiles: words([['home', '🏠'], ['school', '🏫'], ['park', '🌳'], ['store', '🏪'], ['bathroom', '🚻'], ['bedroom', '🛏️'], ['work', '💼'], ['hospital', '🏥'], ['outside', '🌤️'], ['car', '🚗']]) }, actions: { name: 'Actions', tiles: words([['eat', '🍽️'], ['drink', '🥤'], ['play', '🎮'], ['sleep', '😴'], ['look', '👀'], ['listen', '👂'], ['give', '🎁'], ['take', '✋'], ['read', '📖'], ['write', '✏️'], ['open', '🔓'], ['close', '🔒'], ['walk', '🚶'], ['wait', '⏳'], ['sit', '🪑'], ['stand', '🧍']]) }, questions: { name: 'Questions', tiles: words([['what', '❓'], ['where', '📍'], ['when', '⏰'], ['why', '🤔'], ['how', '❔'], ['which', '🔀'], ['who', '👤'], ['how much', '🔢']]) }, needs: { name: 'My needs', tiles: words([['I need help', '🆘'], ['I need a break', '⏸️'], ['I need the bathroom', '🚻'], ['I am thirsty', '💧'], ['I am hungry', '🍽️'], ['I am in pain', '🤕'], ['I feel sick', '🤒'], ['I want to go outside', '🌳'], ['Please stop', '✋'], ['Leave me alone', '↔️'], ['I do not understand', '❓'], ['Please wait', '⏳'], ['Too loud', '🔊'], ['I need my device', '📱'], ['I want to talk', '💬'], ['Something else', '✨']]) } }; return { version: 2, boards, settings: { mode: 'large', tapSpeech: true, voice: '', rate: 1, pin: null, largeCols: 4, denseCols: 10 } }; }
let data = starter(), db = null, boardId = 'home', history = [], page = 0, queue = [], editing = false, modalIntent = '', statusTimer, storeReady = false, writeChain = Promise.resolve(), returnFocus = null, moveIndex = null;
const defaultSettings = starter().settings;
function idb(name, version, upgrade) { return new Promise((resolve, reject) => { const r = version ? indexedDB.open(name, version) : indexedDB.open(name); r.onupgradeneeded = () => upgrade?.(r.result); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); r.onblocked = () => reject(new Error('Storage is blocked by another tab')); }); }
function read(db, store, key) { return new Promise((resolve, reject) => { const r = db.transaction(store).objectStore(store).get(key); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); }); }
function put(snapshot) { return new Promise((resolve, reject) => { const tx = db.transaction('state', 'readwrite'); tx.objectStore('state').put(snapshot, 'main'); tx.oncomplete = resolve; tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error || new Error('Save aborted')); }); }
function persist() { if (!db || !storeReady) {
    notify('Storage unavailable. Changes may not survive closing the app. Export a backup.');
    return Promise.resolve(false);
} const snapshot = clone(data); const result = writeChain.then(() => put(snapshot)).then(() => true).catch(() => { notify('Could not save. Export a backup before closing.'); return false; }); writeChain = result; return result; }
function normalizeLegacy(dict) { const boards = { home: { name: 'Home', tiles: [] } }; const home = dict['99']; if (!home || typeof home !== 'object')
    throw Error('Not a recognized legacy dictionary'); function convert(src) { const out = []; for (const [pos, w] of Object.entries(src || {})) {
    const i = Number(pos);
    if (!Number.isInteger(i) || i < 0 || i > 999 || !w || w.empty || !String(w.text || '').trim())
        continue;
    out[i] = { text: String(w.text).slice(0, 200), emoji: String(w.emoji || ''), color: w.isCategory ? 'folder' : 'neutral', ...(w.useImage && w.imageData ? { image: w.imageData } : {}), ...(w.isCategory ? { target: 'legacy-' + i } : {}) };
} return Array.from(out, x => x || null); } boards.home.tiles = convert(home); for (const t of boards.home.tiles) {
    if (t?.target) {
        const i = t.target.slice(7);
        boards[t.target] = { name: t.text, tiles: convert(dict[i]) };
        for (const child of boards[t.target].tiles) {
            if (child?.target) {
                delete child.target;
                child.color = 'neutral';
            }
        }
    }
} return validate({ version: 2, boards, settings: defaultSettings }); }
const validImage = x => typeof x === 'string' && /^data:image\/(png|jpeg|jpg|webp|gif|avif);base64,[A-Za-z0-9+/=\s]+$/i.test(x) && x.length < 8000000;
function validate(raw) { if (!raw || raw.version !== 2 || !raw.boards || !raw.boards.home)
    throw Error('Invalid Vulcan backup'); const boards = Object.create(null); const entries = Object.entries(raw.boards); if (entries.length > 500)
    throw Error('Too many boards'); for (const [id, b] of entries) {
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(id) || !b || typeof b.name !== 'string' || !Array.isArray(b.tiles) || b.tiles.length > 1000)
        throw Error('Invalid board');
    boards[id] = { name: b.name.slice(0, 200), tiles: b.tiles.map(t => { if (t === null)
            return null; if (!t || typeof t.text !== 'string' || !t.text.trim() || t.text.length > 200)
            throw Error('Invalid tile'); return { text: t.text, emoji: typeof t.emoji === 'string' ? t.emoji.slice(0, 32) : '', color: ['neutral', 'pronoun', 'action', 'social', 'question', 'descriptive', 'folder'].includes(t.color) ? t.color : 'neutral', ...(validImage(t.image) ? { image: t.image } : {}), ...(typeof t.target === 'string' ? { target: t.target } : {}), ...(typeof t.speech === 'string' ? { speech: t.speech.slice(0, 500) } : {}) }; }) };
} for (const b of Object.values(boards))
    for (const t of b.tiles)
        if (t?.target && !Object.hasOwn(boards, t.target))
            throw Error('A folder points to a missing board'); const s = raw.settings || {}; return { version: 2, boards, settings: { ...defaultSettings, mode: s.mode === 'dense' ? 'dense' : 'large', tapSpeech: s.tapSpeech !== false, voice: typeof s.voice === 'string' ? s.voice : '', rate: Math.min(1.5, Math.max(.5, Number(s.rate) || 1)), largeCols: [2, 3, 4, 5].includes(s.largeCols) ? s.largeCols : 4, denseCols: [6, 8, 10, 12].includes(s.denseCols) ? s.denseCols : 10, pin: s.pin && /^[a-f0-9]{32}$/.test(s.pin.salt) && /^[a-f0-9]{64}$/.test(s.pin.hash) ? { salt: s.pin.salt, hash: s.pin.hash } : null } }; }
async function legacy() { if (!indexedDB.databases)
    return null; const list = await indexedDB.databases(); if (!list.some(d => d.name === 'AAC_Database'))
    return null; const old = await idb('AAC_Database'); try {
    const rows = await new Promise((res, rej) => { const r = old.transaction('words').objectStore('words').getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    if (!rows.length)
        return null;
    const dict = {};
    for (const r of rows)
        (dict[r.category] ??= {})[r.position] = r;
    return normalizeLegacy(dict);
}
finally {
    old.close();
} }
async function init() { try {
    db = await idb('VulcanVoiceV2', 1, d => d.createObjectStore('state'));
    const saved = await read(db, 'state', 'main');
    if (saved)
        data = validate(saved);
    else {
        try {
            const migrated = await legacy();
            if (migrated) {
                data = migrated;
                notify('Your previous Vulcan vocabulary was imported.');
            }
        }
        catch {
            notify('Previous vocabulary could not be read. Import a backup in Settings.');
        }
    }
    storeReady = true;
    if (!saved)
        await persist();
}
catch (e) {
    notify('Local storage is unavailable. Export a backup after editing.');
    console.error(e);
} render(); if (navigator.storage?.persist)
    navigator.storage.persist().catch(() => { }); if ('serviceWorker' in navigator && location.protocol !== 'file:')
    navigator.serviceWorker.register('./sw.js').catch(() => notify('Offline installation unavailable.')); }
function notify(text) { $('status').textContent = text; clearTimeout(statusTimer); statusTimer = setTimeout(() => $('status').textContent = '', 6500); }
function button(text, fn, cls = '') { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.className = cls; b.addEventListener('click', fn); return b; }
function el(tag, cls, text) { const n = document.createElement(tag); if (cls)
    n.className = cls; if (text !== undefined)
    n.textContent = text; return n; }
function current() { return data.boards[boardId] || data.boards.home; }
function cols() { return data.settings.mode === 'dense' ? data.settings.denseCols : data.settings.largeCols; }
function size() { return cols() * (data.settings.mode === 'dense' ? 6 : 4); }
function pageCount() { return Math.max(1, Math.ceil(current().tiles.length / size())); }
function symbol(t) { const s = el('span', 'symbol'); s.setAttribute('aria-hidden', 'true'); if (t.image) {
    const im = el('img');
    im.src = t.image;
    im.alt = '';
    s.append(im);
}
else
    s.textContent = t.emoji || '•'; return s; }
function renderQueue() { const n = $('sentence'); n.replaceChildren(); if (!queue.length)
    n.append(el('span', 'placeholder', 'Tap a word to start speaking'));
else
    for (const t of queue) {
        const chip = el('span', 'word-chip');
        if (t.image) {
            const im = el('img');
            im.src = t.image;
            im.alt = '';
            chip.append(im);
        }
        else if (t.emoji) {
            const icon = el('span', '', t.emoji);
            icon.setAttribute('aria-hidden', 'true');
            chip.append(icon);
        }
        chip.append(document.createTextNode(t.text));
        n.append(chip);
    } $('speak').disabled = $('backspace').disabled = $('clear').disabled = !queue.length; }
function render() { const b = current(), grid = $('grid'), mode = data.settings.mode; page = Math.max(0, Math.min(page, pageCount() - 1)); $('largeMode').setAttribute('aria-pressed', String(mode === 'large')); $('denseMode').setAttribute('aria-pressed', String(mode === 'dense')); $('boardTitle').textContent = b.name; $('boardHint').textContent = moveIndex !== null ? 'TAP DESTINATION TO MOVE TILE' : editing ? 'TAP ANY TILE TO EDIT' : 'COMMUNICATION BOARD'; $('back').hidden = boardId === 'home'; $('editBadge').hidden = $('add').hidden = $('lock').hidden = !editing; $('edit').textContent = editing ? '🔓 Editing' : '🔒 Edit board'; grid.className = 'grid ' + mode; grid.style.gridTemplateColumns = `repeat(${cols()},minmax(0,1fr))`; grid.style.setProperty('--cols', cols()); grid.replaceChildren(); for (let i = page * size(); i < (page + 1) * size(); i++) {
    const t = b.tiles[i];
    if (i >= 1000 || (!t && !editing)) {
        const blank = el('div', 'tile empty');
        blank.setAttribute('aria-hidden', 'true');
        grid.append(blank);
        continue;
    }
    const node = button('', () => editing ? (moveIndex !== null ? finishMove(i) : editTile(i)) : activate(t), 'tile');
    if (!t) {
        node.classList.add('empty', 'editable');
        node.textContent = '＋';
        node.setAttribute('aria-label', 'Add tile at position ' + (i + 1));
    }
    else {
        node.dataset.color = t.color;
        node.setAttribute('aria-label', (editing ? 'Edit ' : '') + t.text + (t.target ? ', folder' : ''));
        node.append(symbol(t), el('span', 'label', t.text));
        if (t.target)
            node.append(el('span', 'folder-mark', '▸'));
        if (editing)
            node.append(el('span', 'edit-mark', moveIndex === i ? '↔' : '✎'));
    }
    grid.append(node);
} $('pageLabel').textContent = `Page ${page + 1} of ${pageCount()}`; $('prev').disabled = page === 0; $('next').disabled = page + 1 >= pageCount(); renderQueue(); }
function activate(t) { if (!t)
    return; if (t.target) {
    if (!data.boards[t.target])
        return;
    if (history.length >= 50) {
        notify('Too many nested folders. Return home.');
        return;
    }
    history.push({ id: boardId, page });
    boardId = t.target;
    page = 0;
    render();
}
else
    addWord(t); }
function addWord(t) { queue.push(clone(t)); renderQueue(); if (data.settings.tapSpeech)
    speak(t.speech || t.text); }
function localVoices() { return 'speechSynthesis' in window ? speechSynthesis.getVoices().filter(v => v.localService) : []; }
function speak(text) { if (!text.trim())
    return; if (!('speechSynthesis' in window)) {
    notify('Speech is not supported in this browser.');
    return;
} const voices = localVoices(); const v = voices.find(x => x.voiceURI === data.settings.voice) || voices.find(x => /^en-US/i.test(x.lang)) || voices.find(x => /^en/i.test(x.lang)) || voices[0]; if (!v) {
    notify('No local voice is available. Install or enable a device speech voice.');
    return;
} const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = data.settings.rate; u.onerror = e => { if (!['canceled', 'interrupted'].includes(e.error))
    notify('Speech could not play. Check your device voice and volume.'); }; speechSynthesis.cancel(); speechSynthesis.speak(u); }
function modal(title, content) { const d = $('modal'); if (!d.open)
    returnFocus = document.activeElement; $('modalTitle').textContent = title; $('modalBody').replaceChildren(content); if (!d.open)
    d.showModal(); }
function close() { if ($('modal').open)
    $('modal').close(); }
$('modal').addEventListener('close', () => { if (returnFocus?.isConnected)
    returnFocus.focus(); });
$('close').onclick = close;
function field(label, node) { const l = el('label'); l.append(document.createTextNode(label), node); return l; }
function input(type = 'text', value = '') { const n = el('input'); n.type = type; n.value = value; return n; }
function select(options, value) { const s = el('select'); for (const [v, label] of options) {
    const o = el('option', '', label);
    o.value = v;
    s.append(o);
} s.value = String(value); return s; }
function form() { return el('form'); }
function submit(text) { const b = el('button', 'primary', text); b.type = 'submit'; return b; }
function actions(...buttons) { const n = el('div', 'dialog-actions'); n.append(...buttons); return n; }
const hex = a => Array.from(new Uint8Array(a), n => n.toString(16).padStart(2, '0')).join('');
async function hashPin(pin, salt) { const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']); return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new Uint8Array(salt.match(/../g).map(s => parseInt(s, 16))), iterations: 150000 }, key, 256)); }
function requestAccess(intent) { if (editing) {
    intent === 'settings' ? settings() : null;
    return;
} if (!globalThis.crypto?.subtle) {
    notify('PIN setup requires HTTPS or localhost.');
    return;
} modalIntent = intent; pinDialog(!data.settings.pin); }
function pinDialog(create) { const f = form(), p = input('password'), err = el('p', 'error'); p.inputMode = 'numeric'; p.autocomplete = 'off'; p.required = true; p.minLength = 4; p.maxLength = 8; p.pattern = '[0-9]{4,8}'; const c = input('password'); c.inputMode = 'numeric'; c.autocomplete = 'off'; c.required = create; c.pattern = p.pattern; c.maxLength = 8; f.append(el('p', 'help', create ? 'Create a caregiver PIN (4 to 8 digits). This protects against accidental board changes, not someone with device or browser administrator access.' : 'Enter the caregiver PIN to change vocabulary or settings.'), field(create ? 'New PIN' : 'PIN', p)); if (create)
    f.append(field('Confirm PIN', c)); const go = submit(create ? 'Create PIN & unlock' : 'Unlock'); f.append(err, actions(button('Cancel', close), go)); f.onsubmit = async (e) => { e.preventDefault(); if (create && p.value !== c.value) {
    err.textContent = 'PINs do not match.';
    return;
} go.disabled = true; try {
    const salt = create ? hex(crypto.getRandomValues(new Uint8Array(16))) : data.settings.pin.salt;
    const hash = await hashPin(p.value, salt);
    if (!create && hash !== data.settings.pin.hash) {
        err.textContent = 'Incorrect PIN.';
        return;
    }
    if (create) {
        data.settings.pin = { salt, hash };
        await persist();
    }
    if (modalIntent === 'settings') {
        editing = true;
        render();
        settings();
    }
    else {
        editing = true;
        close();
        render();
        notify('Editing unlocked. Tap a tile or Add tile.');
    }
}
catch {
    err.textContent = 'Unable to unlock on this device.';
}
finally {
    go.disabled = false;
} }; modal(create ? 'Set caregiver PIN' : 'Unlock editing', f); }
function lock() { moveIndex = null; editing = false; close(); render(); notify('Board locked. Ready to communicate.'); }
function editTile(i) { const b = current(), old = b.tiles[i], f = form(), text = input('text', old?.text || ''), speech = input('text', old?.speech || ''), emoji = input('text', old?.emoji || ''), kind = select([['word', 'Word or phrase'], ['folder', 'Folder / category']], old?.target ? 'folder' : 'word'), color = select([['neutral', 'White'], ['pronoun', 'Yellow'], ['action', 'Green'], ['social', 'Pink'], ['question', 'Purple'], ['descriptive', 'Blue'], ['folder', 'Teal']], old?.color || 'neutral'); text.required = true; text.maxLength = 200; speech.maxLength = 500; emoji.maxLength = 32; let imageData = old?.image || '', pending = false; const file = input('file'); file.accept = 'image/png,image/jpeg,image/webp,image/gif,image/avif'; const preview = el('img', 'photo-preview'); preview.alt = 'Tile photo preview'; function showPhoto() { preview.hidden = !imageData; if (imageData)
    preview.src = imageData;
else
    preview.removeAttribute('src'); } showPhoto(); const err = el('p', 'error'); const pick = el('div', 'emoji-picks'); for (const x of ['😀', '❤️', '👍', '✋', '🏠', '🍎', '💧', '🎵', '👤', '❓', '🆘', '⭐'])
    pick.append(button(x, () => { emoji.value = x; imageData = ''; showPhoto(); })); const save = submit('Save tile'); file.onchange = async () => { const selected = file.files?.[0]; if (!selected)
    return; pending = true; save.disabled = true; try {
    if (selected.size > 15000000)
        throw Error('Choose an image smaller than 15 MB.');
    imageData = await resizePhoto(selected);
    showPhoto();
    err.textContent = '';
}
catch (e) {
    err.textContent = e.message || 'Unable to open image.';
}
finally {
    pending = false;
    save.disabled = false;
} }; const advanced = el('details'); const advBody = el('div', 'stack'); advBody.append(field('Tile type', kind), field('Spoken text (optional, defaults to label)', speech), field('Tile color', color)); advanced.append(el('summary', '', 'More options (folder, spoken text, color)'), advBody); f.append(field('Word or label', text), field('Emoji (optional)', emoji), pick, field('Or use a photo', file), preview, button('Remove photo', () => { imageData = ''; file.value = ''; showPhoto(); }), advanced, err); const remove = button('Delete tile', async () => { if (!confirm('Remove this tile? Its folder contents, if any, will remain in the backup.'))
    return; b.tiles[i] = null; await persist(); close(); render(); }, 'danger'); const row = actions(...(old ? [remove] : []), button('Cancel', close), save); f.append(row); if (old)
    f.append(button('Move tile', () => { moveIndex = i; close(); render(); notify('Tap the destination tile or empty space. Occupied positions will swap.'); })); if (old?.target)
    f.append(button('Open folder to edit contents', () => { close(); activate(old); })); f.onsubmit = async (e) => { e.preventDefault(); if (pending || !editing)
    return; const value = text.value.trim(); if (!value) {
    err.textContent = 'Enter a word or label.';
    return;
} save.disabled = true; let target; if (kind.value === 'folder') {
    target = old?.target || 'board-' + crypto.randomUUID();
    if (!data.boards[target])
        data.boards[target] = { name: value, tiles: [] };
    else
        data.boards[target].name = value;
} const t = { text: value, emoji: emoji.value.trim(), color: kind.value === 'folder' && color.value === 'neutral' ? 'folder' : color.value, ...(speech.value.trim() ? { speech: speech.value.trim() } : {}), ...(imageData ? { image: imageData } : {}), ...(target ? { target } : {}) }; while (b.tiles.length <= i)
    b.tiles.push(null); b.tiles[i] = t; const ok = await persist(); page = Math.floor(i / size()); close(); render(); if (ok)
    notify('Tile saved.'); }; modal(old ? 'Edit tile' : 'Add tile', f); }
async function resizePhoto(file) { const url = URL.createObjectURL(file); try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const ratio = Math.min(1, 512 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(img.naturalWidth * ratio));
    c.height = Math.max(1, Math.round(img.naturalHeight * ratio));
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', .85);
}
finally {
    URL.revokeObjectURL(url);
} }
async function finishMove(i) { const b = current(); const source = moveIndex; moveIndex = null; if (i >= 1000 || source === i) {
    render();
    return;
} while (b.tiles.length <= i)
    b.tiles.push(null); const previous = b.tiles[i]; b.tiles[i] = b.tiles[source]; b.tiles[source] = previous; const ok = await persist(); render(); if (ok)
    notify('Tile moved.'); }
function addTile() { if (moveIndex !== null) {
    moveIndex = null;
    render();
} let i = current().tiles.findIndex((t, idx) => !t && idx >= page * size() && idx < (page + 1) * size()); if (i < 0)
    i = Math.max(page * size(), current().tiles.length); if (i >= 1000) {
    notify('Board limit reached. Add a folder for more tiles.');
    return;
} editTile(i); }
function settings() { const f = form(), tap = input('checkbox'); tap.checked = data.settings.tapSpeech; const voice = select([['', 'Automatic local voice'], ...localVoices().map(v => [v.voiceURI, v.name + ' (' + v.lang + ')'])], data.settings.voice); const rate = select([['0.5', 'Slow (0.5×)'], ['0.75', 'Moderate (0.75×)'], ['1', 'Normal'], ['1.25', 'Fast (1.25×)'], ['1.5', 'Very fast (1.5×)']], data.settings.rate); const large = select([2, 3, 4, 5].map(v => [v, v + ' columns']), data.settings.largeCols), dense = select([6, 8, 10, 12].map(v => [v, v + ' columns']), data.settings.denseCols), check = field('Speak each tile immediately', tap); check.className = 'check-label'; f.append(check, field('Device voice (local only)', voice), field('Speaking speed', rate), field('Large board columns', large), field('Compact board columns', dense), el('p', 'help', 'Changing columns changes tile placement. Choose a stable layout with the communicator.'), actions(button('Test voice', () => speak('Hello, this is Vulcan Voice.')), submit('Save settings'))); const storage = el('div', 'stack section-line'); storage.append(el('strong', '', 'Vocabulary backup'), el('p', 'help', 'Words and photos stay on this device. Export a backup before clearing browser data or switching devices.'), button('Export backup', exportBackup)); const imp = input('file'); imp.accept = '.json,application/json'; imp.onchange = async () => { const file = imp.files?.[0]; if (!file)
    return; try {
    if (file.size > 80000000)
        throw Error('Backup is too large.');
    const raw = JSON.parse(await file.text());
    const restored = raw.version === 2 ? validate(raw) : normalizeLegacy(raw);
    if (!confirm('Replace the current vocabulary with this backup? Export first if needed.'))
        return;
    restored.settings.pin = data.settings.pin;
    data = restored;
    boardId = 'home';
    history = [];
    page = 0;
    queue = [];
    const ok = await persist();
    lock();
    notify(ok ? 'Backup imported.' : 'Backup loaded into memory, but could not be saved. Export before closing.');
}
catch (e) {
    notify('Import failed: ' + e.message);
}
finally {
    imp.value = '';
} }; storage.append(field('Import backup (JSON)', imp), button('Change caregiver PIN', changePin), button('Done / lock board', lock)); f.append(storage); f.onsubmit = async (e) => { e.preventDefault(); const offset = page * size(); Object.assign(data.settings, { tapSpeech: tap.checked, voice: voice.value, rate: Number(rate.value), largeCols: Number(large.value), denseCols: Number(dense.value) }); page = Math.floor(offset / size()); await persist(); lock(); }; modal('Caregiver settings', f); }
function changePin() { const f = form(), p = input('password'), c = input('password'), err = el('p', 'error'); for (const n of [p, c]) {
    n.inputMode = 'numeric';
    n.required = true;
    n.pattern = '[0-9]{4,8}';
    n.maxLength = 8;
} f.append(field('New PIN', p), field('Confirm PIN', c), err, actions(button('Back', settings), submit('Change PIN'))); f.onsubmit = async (e) => { e.preventDefault(); if (p.value !== c.value) {
    err.textContent = 'PINs do not match.';
    return;
} const salt = hex(crypto.getRandomValues(new Uint8Array(16))); data.settings.pin = { salt, hash: await hashPin(p.value, salt) }; await persist(); lock(); notify('Caregiver PIN changed.'); }; modal('Change PIN', f); }
function exportBackup() { const copy = clone(data); copy.settings.pin = null; const u = URL.createObjectURL(new Blob([JSON.stringify(copy)], { type: 'application/json' })); const a = el('a'); a.href = u; a.download = 'vulcan-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); notify('Backup exported. Keep it private; it may contain personal photos and words.'); }
function typing() { const f = form(), t = input(); t.placeholder = 'Type anything you want to say'; t.required = true; t.maxLength = 500; f.append(field('Your message', t), actions(button('Cancel', close), submit('Add to message'))); f.onsubmit = e => { e.preventDefault(); if (t.value.trim()) {
    addWord(tile(t.value.trim(), ''));
    close();
} }; modal('Type a message', f); }
function drawing() { const box = el('div', 'stack'), canvas = el('canvas', 'draw-canvas'); canvas.width = 900; canvas.height = 600; canvas.setAttribute('aria-label', 'Drawing area'); const ctx = canvas.getContext('2d'); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 7; let eraser = false, drawing = false; const point = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) * canvas.width / r.width, (e.clientY - r.top) * canvas.height / r.height]; }; canvas.onpointerdown = e => { drawing = true; canvas.setPointerCapture(e.pointerId); const [x, y] = point(e); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + .1, y + .1); ctx.stroke(); }; canvas.onpointermove = e => { if (drawing) {
    ctx.lineTo(...point(e));
    ctx.stroke();
} }; canvas.onpointerup = canvas.onpointercancel = () => drawing = false; box.append(canvas, actions(button('Pen', () => { eraser = false; ctx.globalCompositeOperation = 'source-over'; ctx.lineWidth = 7; }), button('Eraser', () => { eraser = true; ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 32; }), button('Clear', () => ctx.clearRect(0, 0, canvas.width, canvas.height)), button('Done', close))); modal('Draw a message', box); }
function switchMode(mode) { if (mode === data.settings.mode)
    return; moveIndex = null; const offset = page * size(); data.settings.mode = mode; page = Math.floor(offset / size()); persist(); render(); }
$('largeMode').onclick = () => switchMode('large');
$('denseMode').onclick = () => switchMode('dense');
$('home').onclick = () => { moveIndex = null; boardId = 'home'; history = []; page = 0; render(); };
$('back').onclick = () => { moveIndex = null; const prev = history.pop(); boardId = prev?.id || 'home'; page = prev?.page || 0; render(); };
$('prev').onclick = () => { page--; render(); };
$('next').onclick = () => { page++; render(); };
$('speak').onclick = () => speak(queue.map(t => t.speech || t.text).join(' '));
$('clear').onclick = () => { queue = []; renderQueue(); if ('speechSynthesis' in window)
    speechSynthesis.cancel(); };
$('backspace').onclick = () => { queue.pop(); renderQueue(); };
$('edit').onclick = () => editing ? lock() : requestAccess('edit');
$('settings').onclick = () => requestAccess('settings');
$('lock').onclick = lock;
$('add').onclick = addTile;
$('typing').onclick = typing;
$('drawing').onclick = drawing;
render();
document.querySelector('main').inert = true;
document.querySelector('footer').inert = true;
document.querySelector('header').inert = true;
init().finally(() => { for (const tag of ['main', 'footer', 'header'])
    document.querySelector(tag).inert = false; });
