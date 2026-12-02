// Шутник: один запрос к модели пользователя. Он видит только папочку и заполняет готовые формы.

import { baseLines } from './slides.js';
import { tr, lang } from './lang.js';

const clip = s => String(s).replace(/\s+/g, ' ').trim();
const low = s => clip(s).toLowerCase().replace(/^[«"„]+|[»"“]+$/g, '');

// пары «слово → число» из папочки: модель может приписать слову чужую цифру, тогда поправим
// «останови ролплей» идёт отдельной строкой, только если его ещё нет среди словечек
const stopRpAlone = R => R.ooc.stopRp && !R.ooc.repeats.some(([k]) => k.startsWith('останови'));
export function folderPairs(R) {
    const m = new Map(), put = (w, n) => { if (w && Number.isFinite(+n) && !m.has(low(w))) m.set(low(w), +n); };
    R.people.forEach(p => put(p.name, p.y));
    R.perChar.forEach(c => c.ws.forEach(([w, n]) => put(w, n)));
    R.phrases.forEach(([k, n]) => put(k, n));
    R.address.forEach(([w, n]) => put(w, n));
    R.ooc.repeats.forEach(([k, n]) => put(k, n));
    if (stopRpAlone(R)) put('останови ролплей', R.ooc.stopRp);
    return m;
}

// Папочка на языке итогов. Слова и имена внутри остаются как в чатах
export function buildFolder(R, { pieces = false, noSwipes = false } = {}) {
    const en = lang() === 'en', ko = lang() === 'ko', q = en || ko ? ['"', '"'] : ['«', '»'], quote = k => q[0] + k + q[1];
    const L = [
        ko ? `수치: 메시지 ${R.total}, 단어 ${R.botWords + R.userWords}, 캐릭터 ${R.charsActive}, 심야 ${Math.round(R.night / R.total * 100)}%${noSwipes ? '' : `, 스와이프 ${R.rerolls}`}, 클리셰 ${R.slopTotal}, 최장 연속 ${R.streak.n}일${R.smut?.scenes ? ', 성적 장면: 있음' : ''}`
        : en ? `NUMBERS: messages ${R.total}, words ${R.botWords + R.userWords}, characters ${R.charsActive}, at night ${Math.round(R.night / R.total * 100)}%${noSwipes ? '' : `, swipes ${R.rerolls}`}, clichés ${R.slopTotal}, best streak ${R.streak.n} days${R.smut?.scenes ? ', bed scenes: yes' : ''}`
            : `ЦИФРЫ: сообщений ${R.total}, слов ${R.botWords + R.userWords}, персонажей ${R.charsActive}, ночью ${Math.round(R.night / R.total * 100)}%${noSwipes ? '' : `, свайпов ${R.rerolls}`}, штампов ${R.slopTotal}, лучшая серия ${R.streak.n} дн.${R.smut?.scenes ? ', постельные сцены: были' : ''}`,
        `${tr('ТОП', 'TOP', '상위')}: ${R.people.map(p => `${clip(p.name)} ${p.y}`).join(', ')}`,
    ];
    if (R.perChar.length) L.push(tr('ФИРМЕННЫЕ ВЕЩИ ПЕРСОНАЖЕЙ:', 'SIGNATURE THINGS OF CHARACTERS:', '캐릭터별 단골 소재:'), ...R.perChar.map(c => `- ${clip(c.name)}: ${c.ws.map(([w, n]) => `${w} ${n}`).join(', ')}`));
    if (R.phrases.length) L.push((tr('ШТАМПЫ ГОДА: ', 'PHRASES OF THE YEAR: ', '올해의 반복 표현: ')) + R.phrases.map(([k, n]) => `${quote(k)} ${n}`).join(', '));
    if (R.address.length) L.push((tr('КАК НАЗЫВАЮТ: ', 'WHAT THEY CALL YOU: ', '너를 부르는 말: ')) + R.address.map(([w, n, c]) => `${w} ${n} (${clip(c)})`).join(', '));
    const you = R.ooc.repeats.map(([k, n]) => `${quote(k)} ${n}`);
    if (stopRpAlone(R)) you.push(`${quote('останови ролплей')} ${R.ooc.stopRp}`);
    if (you.length) L.push((tr('ТВОИ СЛОВЕЧКИ: ', 'YOUR CATCHPHRASES: ', '너의 단골 표현: ')) + you.join(', '));
    if (pieces && R.grave.length) L.push(tr('КУСОЧКИ ТЕКСТА, последнее перед уходом:', 'TEXT SNIPPETS, the last thing before leaving:', '발췌문, 떠나기 전 마지막 말:'), ...R.grave.slice(0, 6).map(g => `- ${clip(g.name)}: ${quote(clip(g.last))}`));
    return L.join('\n');
}

// Кто ведёт итоги. Ключ хранится в настройках, label в селекте, voice уходит в промпт
export const PERSONAS = {
    joker: { labelKo: "장난꾸러기", voiceKo: "건조한 유머를 구사하는 친구. 짧고 날카롭게 놀리되, 거창하거나 달콤한 말은 하지 않아.", label: 'Шутник', labelEn: 'The Joker', voiceEn: 'a friend with dry humour: short jabs, no pathos, no sweetness', voice: 'подруга с сухим юмором: подколки короткие, без пафоса, без нежностей' },
    soft: { labelKo: "다정한 친구", voiceKo: "살살 놀려 주는 따뜻한 친구. 모든 수치를 자랑할 거리로 만들어 주고, 짓궂은 농담은 하지 않아.", label: 'Добрая подруга', labelEn: 'Kind friend', voiceEn: 'a warm friend: teases gently, turns every number into a reason to be proud, not a single mean joke', voice: 'тёплая подруга: подтрунивает ласково, каждую цифру превращает в повод гордиться, ни одной злой шутки' },
    fluff: { labelKo: "달달한 이야기 애호가", voiceKo: "숫자에서도 다정함과 포근함을 찾아내는 진행자. 사소한 일에도 감탄하고 말로 꼭 안아 줘.", label: 'Любитель флаффа', labelEn: 'Fluff lover', voiceEn: 'melts over everything: finds tenderness and cosiness in the numbers, exclaims "oh, how sweet", hugs with words', voice: 'умиляется всему: ищет в цифрах нежность, уют и трогательность, восклицания «боже, как мило», обнимашки словами' },
    smut: { labelKo: "야릇한 이야기 애호가", voiceKo: "장난스러운 유혹과 은근한 중의적 표현을 즐겨. 성행위를 직접 묘사하지는 않아.", label: 'Любитель смута', labelEn: 'Smut lover', voiceEn: 'a playful flirt full of innuendo, a raised eyebrow in every line, but no explicit descriptions of sex', voice: 'игривый пошляк с намёками и двусмысленностями, вздёрнутая бровь в каждой фразе, но без прямых описаний секса' },
    gore: { labelKo: "잔혹한 이야기 애호가", voiceKo: "숫자를 사건 현장의 증거처럼 다루는 어두운 기록자. 블랙 유머와 극적인 판결을 즐겨.", label: 'Любитель жести', labelEn: 'Gore lover', voiceEn: 'a grim chronicler: dark humour, numbers as evidence from a crime scene, dramatic verdicts', voice: 'мрачный хроникёр: чёрный юмор, цифры как улики с места преступления, драматичные приговоры' },
    wewwa: { labelKo: "Wewwa 본인", voiceKo: "확장 제작자가 직접 진행해. 과장 없이 인터넷 말투와 이모티콘을 쓰고, 클리셰에는 질색하며 숫자로 장난스럽게 꼬집어. 칭찬은 드물고 짧아.", label: 'Прогрев от Wewwa', labelEn: 'Wewwa herself', voiceEn: 'the author of the extension hosts it herself: all lowercase, no pathos and no exclamation marks, internet slang (in Russian: «чекай», «навайбкодила», «ну и что это за слоп»), sometimes "xDD", "OwO", ":O" or «ыыы» at the end of a line, blunt but not rude, clichés cause her physical pain, praise is rare and short, but she loves numbers and jabs them at you as proof, the tone of a friend who has built more bots than she can count, has seen plenty of other people\'s screenshots and cannot be surprised by anything', voice: 'автор расширения ведёт итоги сама: всё строчными буквами, без пафоса и без восклицаний, сетевой сленг («чекай», «навайбкодила», «ну и что это за слоп»), иногда «xDD», «OwO», «:O» или «ыыы» в конце фразы, прямота без грубости, штампы и клише вызывают у неё физическую боль, похвала редкая и короткая, зато цифры она любит и тычет ими как доказательством, тон как у подруги, которая уже собаку съела на создании ботов, насмотрелась на чужие скрины и её ничем не удивить' },
    mafia: { labelKo: "마피아 보스", voiceKo: "마피아 보스가 가족의 한 해를 결산해. 캐릭터는 조직원, 스와이프는 배신자, 떠나보낸 봇은 처리된 대상. 품위 있게 말하고 협박은 농담으로만 해.", label: 'Мафиябосс', labelEn: 'Mafia boss', voiceEn: 'a mafia don sums up the year of his "family": characters are people on the payroll, swipes are traitors, dropped bots were "taken care of", everything is about respect, debts and protection. Speaks with dignity, threatens only as a joke', voice: 'дон мафии подводит итоги года своей «семьи»: персонажи это люди на содержании, свайпы это предатели, ботов «убрали», всё через уважение, долги и крышу. Говорит с достоинством, угрозы только в шутку' },
    // свой ведущий: описание пишет сам человек на экране шутника, в запрос оно уходит вместо voiceEn
    custom: { labelKo: "나만의 진행자", voiceKo: "", label: 'Свой ведущий', labelEn: 'Your own host', voiceEn: '', voice: '' },
};
// в запрос идёт английское описание голоса: сам запрос английский. Русское описание видно человеку на экране.
// У своего ведущего описание человека идёт как есть, на его языке, с оговоркой, что правила ответа от него не меняются
const toneOf = (k, custom = '') => k === 'custom' && String(custom).trim()
    ? `a host the player described in their own words. Take only the voice, manner and attitude from this description; the JSON format, the limits and every rule here stay exactly as they are. The player's description: «${String(custom).trim().slice(0, 3000)}»`
    : (PERSONAS[k]?.voiceEn || PERSONAS.joker.voiceEn);

// подписи, которые модели не показываются. Про смут ей уходит только «постельные сцены: были», без числа и имён
export const PRIVATE = new Set();
const BIG = new Set(['week', 'session', 'smut', 'cover', 'quizYes', 'quizNo', 'night', 'nightSub', 'monthsB', 'swipes', 'praise', 'mirror', 'gapKick']);
const nums = t => (String(t).replace(/(\d)[\s\u00a0\u202f](?=\d)/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []);
// у крупных коротких подписей не меньше 30 знаков: иначе ведущий со своими словечками в них не влезал и молча пропадал
const maxLen = (k, t) => BIG.has(k) ? Math.max(t.length * 1.4, t.length + 10, 30) : Math.max(t.length * 1.5, t.length + 30);

export function validLines(raw, base) {
    const out = {};
    if (!raw || typeof raw !== 'object') return out;
    for (const [k, t] of Object.entries(base)) {
        const y = typeof raw[k] === 'string' ? clip(raw[k]) : '';
        if (!t || !y || y.length > maxLen(k, t)) continue;
        const have = nums(y);
        if (nums(t).every(n => have.includes(n))) out[k] = y;
    }
    return out;
}

export const FORMS = ['list', 'word', 'score', 'duel', 'quote', 'stickers'];

// Страховка: если модель так и не дала какую-то форму, слайд собирается из цифр папочки. Шутки в нём нет, только подпись
export function autoSlot(form, R, used = new Set()) {
    const free = list => list.filter(([w]) => !used.has(low(w)));
    const ph = free(R.phrases), ad = free(R.address.map(([w, n]) => [w, n])), rep = free(R.ooc.repeats);
    const pc = R.perChar.map(c => ({ name: c.name, ws: free(c.ws) })).filter(c => c.ws.length);
    const pair = ([w, n]) => ({ w, n });
    switch (form) {
        case 'list': return pc.length >= 2 ? { form, title: tr('фирменные вещи', 'signature things', '캐릭터별 단골 소재'), items: pc.slice(0, 4).map(c => ({ name: clip(c.name), words: c.ws.slice(0, 3).map(pair), joke: '' })) } : null;
        case 'stickers': return ph.length >= 2 ? { form, kicker: tr('боты говорят хором', 'the bots speak in chorus', '입을 맞춘 봇들'), items: ph.slice(0, 4).map(pair), joke: tr('Они сговорились.', 'They are in on it.', '서로 짠 게 분명해.') } : null;
        case 'duel': { const src = ad.length >= 2 ? ad : rep.length >= 2 ? rep : ph.slice(4); return src.length >= 2 ? { form, kicker: ad.length >= 2 ? tr('как тебя называют', 'what they call you', '너를 부르는 말') : rep.length >= 2 ? tr('твои словечки', 'your catchphrases', '너의 단골 표현') : tr('дуэль штампов', 'duel of clichés', '클리셰 대결'), a: pair(src[0]), b: pair(src[1]), joke: tr('Счёт на табло.', 'The score is on the board.', '점수판을 봐.') } : null; }
        case 'score': { const ppl = R.people.filter(p => clip(p.name).length <= 24), src = ppl.length >= 2 ? ppl.slice(0, 2).map(p => [clip(p.name), p.y]) : ph.slice(2); return src.length >= 2 ? { form, kicker: tr('счёт года', 'score of the year', '올해의 점수'), char: ppl[0] ? clip(ppl[0].name) : '', a: pair(src[0]), b: pair(src[1]), joke: tr('Отрыв заметный.', 'A clear lead.', '격차가 확실하네.') } : null; }
        case 'word': { const c = pc[0]; return c ? { form, kicker: tr('слово персонажа', "a character's word", '캐릭터의 단골 단어'), char: c.name, word: c.ws[0][0], n: c.ws[0][1], joke: tr(`Это ${clip(c.name)}.`, `That is ${clip(c.name)}.`, `이게 바로 ${clip(c.name)}.`) } : null; }
        case 'quote': { const q = ph[0]?.[0]; return q ? { form, kicker: tr('цитата года', 'quote of the year', '올해의 인용문'), quote: q, who: tr('боты, хором', 'the bots, in chorus', '봇들이 입을 모아'), joke: tr(`${ph[0][1]} раз за год.`, `${ph[0][1]} times this year.`, `올해만 ${ph[0][1]}번.`) } : null; }
    }
    return null;
}
// Запрос всегда на английском: модели точнее следуют английским инструкциям. Язык ответа задаётся отдельной строкой,
// папочка и подписи идут на языке итогов. only: второй заход, просим только формы, которых не хватило; why: что не прошло
export function buildPrompt(folder, { gender, tone, custom = '', lines, only = null, why = [], used = [], app = 'SillyTavern' }) {
    const ru = lang() === 'ru';
    const H = lang() === 'ko' ? { things: '캐릭터별 단골 소재', phr: '올해의 반복 표현', call: '너를 부르는 말', you: '너의 단골 표현', top: '상위', bits: '발췌문' } : ru ? { things: 'ФИРМЕННЫЕ ВЕЩИ', phr: 'ШТАМПЫ ГОДА', call: 'КАК НАЗЫВАЮТ', you: 'ТВОИ СЛОВЕЧКИ', top: 'ТОП', bits: 'КУСОЧКИ ТЕКСТА' }
        : { things: 'SIGNATURE THINGS', phr: 'PHRASES OF THE YEAR', call: 'WHAT THEY CALL YOU', you: 'YOUR CATCHPHRASES', top: 'TOP', bits: 'TEXT SNIPPETS' };
    const out = lang() === 'ko'
        ? `Write every caption, joke, slide title and archetype name in natural Korean (한국어), using friendly informal speech (반말). Do not switch to Russian or English because of the folder, host description or JSON examples. Keep JSON keys in English and preserve evidence words, character names and verbatim quotes exactly as supplied. Avoid AI clichés such as "X가 아니라 Y". The titles "올해의 단어" and "올해의 클리셰" are taken, do not use them.`
        : ru
        ? `Write every caption, joke and the archetype name in Russian. Address the person informally as «ты», in the ${gender === 'm' ? 'masculine' : 'feminine'} grammatical gender. No AI clichés («не X, а Y», «и это нормально»). The titles «Слово года» and «Главный слоп года» are taken, do not use them.`
        : `Write every caption, joke and the archetype name in English. Address the person as "you". No AI clichés ("not X, but Y", "and that's okay"). The titles "Word of the year" and "Cliché of the year" are taken, do not use them.`;
    const task = only && !only.length
        ? 'Do not fill in any slide forms this time: return "slots" as an empty array.'
        : only
        ? `Fill in only these slide forms: ${only.join(', ')}. Each exactly once.${why.length ? ` Last time these failed the check: ${why.slice(0, 6).join('; ')}.` : ''}${used.length ? ` These words are already taken by other slides, do not repeat them: ${used.join(', ')}.` : ''}`
        : 'Fill in all six slide forms, each exactly once.';
    return `This is an automatic "evidence folder" on one person's roleplay chats in ${app} over a year, for a year-in-review in the spirit of Spotify Wrapped. Some of the evidence is junk: the script does not understand meaning, so ignore function words and adverbs. You do not know who these characters are or what happened between them, so do not invent a plot.

<folder>
${folder}
</folder>

${task} Where to take material: list from "${H.things}"; stickers from "${H.phr}"; duel and score are pairs from "${H.call}", "${H.you}", "${H.phr}" or "${H.top}"; word is any single word with its number; quote from "${H.bits}", or if there are none, one phrase from "${H.phr}" verbatim. Do not use the same word in two slides. If the folder has no material at all for a form, skip it.

${out} Words and names taken from the folder stay exactly as they are, in their own language. The host of the review: ${toneOf(tone, custom)}. Stay in this role in every caption and in the archetype name. No emoji, no pathos.

Hard rules: take numbers and words only from the folder, exactly as written there. In the quote form, the quote field is a verbatim piece of the folder. Respect the length limits in characters.

Do not think out loud and do not write drafts: the reply is only the finished JSON, with no explanations and no markup. Field order:
{"archetype":{"name":"up to 18, a funny two-word player type"},"slots":[...]}

Forms for the slots array:
{"form":"list","title":"up to 24","items":[{"name":"up to 16, a character name from the folder","words":[{"w":"word","n":123}],"joke":"up to 60"}]}  (3–4 items, 1–3 words each)
{"form":"word","kicker":"up to 28","char":"a character name or empty","word":"up to 10","n":123,"joke":"up to 80"}
{"form":"score","kicker":"up to 28","char":"a name or empty","a":{"w":"word","n":13},"b":{"w":"word","n":13},"joke":"up to 60"}
{"form":"duel","kicker":"up to 28","a":{"w":"word","n":23},"b":{"w":"word","n":21},"joke":"up to 80"}
{"form":"quote","kicker":"up to 28","quote":"up to 90, verbatim from the folder","who":"up to 20","joke":"up to 80"}
{"form":"stickers","kicker":"up to 28","items":[{"w":"word","n":42},{"w":"word","n":36},{"w":"word","n":32}],"joke":"up to 70"}
${lines ? `
Also rewrite, in the host's voice and in the same language, the ready-made captions for the other slides. Keep the meaning, keep every number and name as it is, add nothing of your own, about the same length. Return them in the "lines" field with the same keys, after "slots".
<captions>
${JSON.stringify(lines, null, 0)}
</captions>` : ''}`;
}

const LIM = { title: 24, kicker: 28, word: 12, who: 20, quote: 90, joke: 80 };

// пары приходят объектами {w, n}, слайдам нужны [слово, число]
const toPair = p => Array.isArray(p) ? p : p && typeof p === 'object' ? [p.w ?? p.word, p.n] : p;
const tidy = x => {
    if (!x || typeof x !== 'object') return x;
    const y = { ...x };
    if (y.a) y.a = toPair(y.a);
    if (y.b) y.b = toPair(y.b);
    // лишние пункты режем: вёрстка рассчитана на четыре строки
    if (y.form === 'stickers') y.items = y.items?.slice?.(0, 4).map(toPair);
    if (y.form === 'list') y.items = y.items?.slice?.(0, 4).map(i => ({ ...i, words: i?.words?.slice?.(0, 3).map(toPair) }));
    return y;
};

// why: сюда складываются причины, по которым слайд не прошёл, их видно на экране «Готово»
// whyEn: те же причины по-английски, они уходят модели во втором запросе
export function validSlots(raw, folder, pairs = new Map(), why = [], whyEn = []) {
    let cur = '';
    const no = (ru, en, ko) => { why.push(`${cur}: ${tr(ru, en, ko)}`); whyEn.push(`${cur}: ${en}`); return false; };
    const flat = folder.replace(/\s+/g, ' '), flatLow = flat.toLowerCase();
    const hasN = n => Number.isFinite(+n) && new RegExp(`(?<![\\d.,])${+n}(?![\\d])`).test(flat);
    const inFolder = w => typeof w === 'string' && w.trim() && flatLow.includes(low(w));
    // слово обязано быть в папочке; если у него там своё число, берём его, а не то, что написала модель
    const pair = p => {
        if (!Array.isArray(p) || typeof p[0] !== 'string') return no('пара «слово и число» не разобралась', 'a word-and-number pair could not be read', '단어와 숫자 쌍을 읽지 못했어');
        if (p[0].length > 40 || !inFolder(p[0])) return no(`слова «${p[0].slice(0, 30)}» нет в папочке`, `the word "${p[0].slice(0, 30)}" is not in the folder`, `요약에 없는 단어: "${p[0].slice(0, 30)}"`);
        if (pairs.has(low(p[0]))) { p[1] = pairs.get(low(p[0])); return true; }
        return hasN(p[1]) || no(`числа ${p[1]} у слова «${p[0]}» нет в папочке`, `the number ${p[1]} for "${p[0]}" is not in the folder`, `요약에 없는 숫자: "${p[0]}"의 ${p[1]}`);
    };
    // небольшой перебор по длине не страшен: шрифт ужмётся под текст
    // шутке и цитате можно вдвое больше: слайд ужмёт шрифт
    const fits = x => Object.entries(LIM).every(([k, n]) => x[k] === undefined || String(x[k]).length <= n * (k === 'joke' || k === 'quote' ? 2 : 1.5) || no(`поле ${k} длиннее лимита (${String(x[k]).length})`, `the ${k} field is over the limit (${String(x[k]).length})`, `${k} 항목이 글자 수 제한을 넘었어 (${String(x[k]).length}자)`));
    const ok = x => {
        cur = x?.form || tr('слайд без формы', 'a slide with no form', '형식이 없는 슬라이드');
        if (!x || typeof x !== 'object') return no('не разобрался', 'could not be read', '읽지 못했어');
        if (!fits(x)) return false;
        switch (x.form) {
            // плохой пункт выпадает один, а не тянет за собой весь список
            case 'list':
                x.items = (x.items || []).filter(i => i && (inFolder(i.name) || no(`имени «${String(i.name).slice(0, 30)}» нет в папочке`, `the name "${String(i.name).slice(0, 30)}" is not in the folder`, `요약에 없는 이름: "${String(i.name).slice(0, 30)}"`)) && String(i.name).length <= 28 && String(i.joke ?? '').length <= 140 && i.words?.length && i.words.every(pair));
                return x.items.length >= 2 || no('в списке осталось меньше двух пунктов', 'fewer than two items left in the list', '목록에 항목이 두 개 미만으로 남았어');
            case 'word': if (!inFolder(x.word)) return no(`слова «${String(x.word).slice(0, 30)}» нет в папочке`, `the word "${String(x.word).slice(0, 30)}" is not in the folder`, `요약에 없는 단어: "${String(x.word).slice(0, 30)}"`); if (pairs.has(low(x.word))) x.n = pairs.get(low(x.word)); return hasN(x.n) || no(`числа ${x.n} нет в папочке`, `the number ${x.n} is not in the folder`, `요약에 없는 숫자: ${x.n}`);
            case 'score': case 'duel': return pair(x.a) && pair(x.b);
            case 'quote': return (x.quote && flat.includes(clip(x.quote).replace(/…$/, ''))) || no('цитата не дословно из папочки', 'the quote is not verbatim from the folder', '인용문이 요약의 원문과 달라');
            case 'stickers': return x.items?.length >= 2 && x.items.every(pair);
            default: return no('такой формы нет', 'no such form', '지원하지 않는 형식이야');
        }
    };
    // каждая форма один раз и не больше шести слайдов, даже если модель разошлась
    const used = new Set();
    return (Array.isArray(raw) ? raw : []).map(tidy).filter(ok).filter(x => { cur = x.form; return !used.has(x.form) ? used.add(x.form) : no('эта форма уже была', 'this form was already used', '이미 사용한 형식이야'); }).slice(0, 6);
}

// объект от позиции открывающей скобки до парной закрывающей
function objectAt(t, from) {
    let depth = 0, str = false;
    for (let i = from; i < t.length; i++) {
        const c = t[i];
        if (str) { if (c === '\\') i++; else if (c === '"') str = false; continue; }
        if (c === '"') str = true;
        else if (c === '{') depth++;
        else if (c === '}' && --depth === 0) return t.slice(from, i + 1);
    }
    return null;
}

// один битый слайд не должен ронять весь ответ
export function looseParse(text) {
    const t = String(text).replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/g, '');
    const a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch { /* разберём по кускам */ } }
    const slots = [];
    for (const m of t.matchAll(/\{\s*"form"/g)) {
        const part = objectAt(t, m.index);
        if (!part) continue;
        try { slots.push(JSON.parse(part)); } catch { /* этот слайд потерян */ }
    }
    let lines = null;
    const li = t.search(/"lines"\s*:\s*\{/);
    if (li >= 0) { const part = objectAt(t, t.indexOf('{', li)); try { lines = JSON.parse(part); } catch { /* без подписей */ } }
    return { slots, lines, archetype: { name: t.match(/"archetype"\s*:\s*\{\s*"name"\s*:\s*"([^"]{1,24})"/)?.[1] } };
}

export async function askJoker(R, opts) {
    const folder = buildFolder(R, opts), base = baseLines(R, opts.gender);
    const lines = Object.fromEntries(Object.entries(base).filter(([k, t]) => t && !PRIVATE.has(k)));
    // запрос к модели: у таверны свой, у другого приложения его даёт opts.generate(prompt, limit) и возвращает готовый текст
    const own_ = !!opts.generate, ctx = own_ ? null : SillyTavern.getContext();
    if (!own_ && (typeof ctx.generateRawData !== 'function' || typeof ctx.extractMessageFromData !== 'function')) throw new Error(tr('эта версия SillyTavern слишком старая для шутника, обнови таверну', 'this SillyTavern version is too old for the host, please update', '진행자 기능을 쓰기에는 SillyTavern 버전이 너무 낮아. 업데이트해 줘'));
    // напрямую, без чистки таверны: регулярки и обрезка имён рассчитаны на сообщения чата и портят JSON.
    // Лимит ответа: свой у человека не занижаем. Он подобран под его модель, а размышления берут долю именно от него:
    // у модели с большой думалкой он большой, и если его срезать, на сам JSON ничего не останется.
    // Маленький лимит поднимаем до запаса на ответ. Если модель такого размера не принимает, повторяем с лимитом человека
    const cloud = own_ || ctx.mainApi === 'openai', own = own_ ? 0 : Math.max(0, +(cloud ? ctx.chatCompletionSettings?.openai_max_tokens : opts.amountGen) || 0);
    let limit = Math.max(own, cloud ? 8000 : 3000);
    const stopped = () => !!opts.isCancelled?.();
    const send = prompt => own_ ? opts.generate(prompt, limit) : ctx.generateRawData({ prompt, responseLength: limit });
    const gen = async prompt => {
        try { return await send(prompt); } catch (e) {
            if (stopped() || limit <= own || own < 1500) throw e;
            console.warn('[SLAYwrapped] запрос с поднятым лимитом не прошёл, повторяем с лимитом из пресета', e);
            limit = own;
            return await send(prompt);
        }
    };
    const pairs = folderPairs(R), why = [], whyEn = [];
    const ask = async more => {
        const raw = await gen(buildPrompt(folder, { ...opts, ...more }));
        const fin = own_ ? '' : String(raw?.choices?.[0]?.finish_reason ?? raw?.stop_reason ?? raw?.candidates?.[0]?.finishReason ?? '');
        const text = own_ ? raw : ctx.extractMessageFromData(raw);
        console.debug('[SLAYwrapped] ответ модели', text);
        const data = looseParse(String(text || ''));
        return { text, data, cut: /length|max_tokens/i.test(fin), slots: validSlots(data.slots, folder, pairs, why, whyEn), lines: validLines(data.lines, lines) };
    };
    // Большой ответ модель пишет долго, и на телефоне соединение за это время иногда рвётся.
    // Тогда просим заново и покороче: только слайды, а подписи отдельным вторым запросом ниже
    let first;
    try { first = await ask({ lines }); } catch (e) {
        if (stopped()) throw e;
        console.warn('[SLAYwrapped] первый запрос не прошёл, пробуем короче', e);
        try { first = await ask({ lines: null }); } catch { throw e; }
    }
    if (!String(first.text || '').trim()) throw new Error(tr('модель ничего не ответила, проверь подключение', 'the model returned nothing, check the connection', '모델 응답이 비어 있어. 연결을 확인해 줘'));
    let { slots } = first, good = first.lines, cutOff = first.cut, asked = 1;
    const total = first.data.slots?.length || 0, archetype = String(first.data.archetype?.name || '').slice(0, 24);
    // второй заход: только за формами, которых не хватило, и за подписями, если их пришло меньше половины
    const missing = FORMS.filter(f => !slots.some(x => x.form === f)), needLines = Object.keys(good).length < Object.keys(lines).length / 2;
    if ((missing.length || needLines) && opts.retry !== false && !stopped()) {
        try {
            const usedWords = slots.flatMap(x => [x.word, x.a?.[0], x.b?.[0], ...(x.items || []).flatMap(i => Array.isArray(i) ? [i[0]] : (i.words || []).map(w => w[0]))]).filter(Boolean);
            const second = await ask({ lines: needLines ? lines : null, only: missing, why: [...new Set(whyEn)], used: [...new Set(usedWords)].slice(0, 30) });
            asked = 2;
            for (const x of second.slots) if (!slots.some(y => y.form === x.form)) slots.push(x);
            good = { ...second.lines, ...good };
            cutOff = cutOff && second.cut;
        } catch (e) { console.warn('[SLAYwrapped] второй заход не удался', e); }
    }
    // чего модель так и не дала, собираем сами: шесть слайдов должны быть всегда, если в папочке есть из чего
    const taken = new Set(slots.flatMap(x => [x.word, x.a?.[0], x.b?.[0], x.quote, ...(x.items || []).flatMap(i => Array.isArray(i) ? [i[0]] : (i.words || []).map(w => w[0]))]).filter(Boolean).map(low));
    let auto = 0;
    for (const f of FORMS.filter(f => !slots.some(x => x.form === f))) {
        const made = validSlots([autoSlot(f, R, taken)].filter(Boolean), folder, pairs, []);
        if (made[0]) { made[0].auto = true; slots.push(made[0]); auto++; }
    }
    slots = FORMS.flatMap(f => slots.filter(x => x.form === f));
    const text = first.text, data = first.data;
    if (cutOff) why.unshift(tr(`ответ оборвался на лимите длины (${limit} токенов): модель потратила его на размышления`, `the reply was cut off at the length limit (${limit} tokens): the model spent it on thinking`, `응답이 ${limit}토큰 제한에 걸려 끊겼어. 모델이 추론에 한도를 사용했어`));
    if (!slots.some(x => !x.auto) && !Object.keys(good).length) { const e = new Error(cutOff ? tr(`ответ оборвался раньше, чем модель дошла до слайдов: лимит ответа ${limit} токенов ушёл на размышления. Подними лимит ответа в пресете или убавь размышления и попробуй ещё раз`, `the reply was cut off before the model reached the slides: the ${limit}-token reply limit went to thinking. Raise the reply limit in your preset or lower the thinking, then try again`, `슬라이드 작성 전에 응답이 끊겼어. ${limit}토큰 한도를 추론에 사용했어. 프리셋의 응답 길이를 늘리거나 추론량을 줄여서 다시 시도해 줘`) : tr('ни один слайд не прошёл проверку. Скорее всего, модель не дописала ответ: дай ей больше места (длина ответа в пресете), смени модель или попробуй ещё раз', 'not a single slide passed the check. Most likely the model did not finish its reply: give it more room (the reply length in your preset), switch the model or try again', '검증을 통과한 슬라이드가 없어. 모델이 답변을 끝내지 못했을 수 있어. 프리셋의 응답 길이를 늘리거나, 모델을 바꾸거나, 다시 시도해 줘')); e.raw = String(text).slice(0, 400); throw e; }
    return { slots, asked, auto, missing: FORMS.filter(f => !slots.some(x => x.form === f)), dropped: Math.max(0, total - slots.length), archetype, lines: good, linesAll: Object.keys(lines).length, why: FORMS.some(f => !slots.some(x => x.form === f)) || cutOff ? [...new Set(why)].slice(0, 12) : [] }; // причины нужны, только если чего-то так и не хватило
}

