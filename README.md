# SLAYwrapped

Telegram for support: https://t.me/wewwajai

**English** · [Русский](#русский)

Your year in SillyTavern as a set of stories, Spotify Wrapped style: how much you wrote, who you played with most, how late you stayed up, which clichés your bots kept repeating, and which bots you dropped after three messages.

Everything is counted in your browser and no model is needed. Nothing leaves your device. The extension only pulls its official fonts from Google Fonts. If you want jokes, you can call a host: one request to the model you already have connected writes new captions and six extra slides.

<p align="center"><img src="https://raw.githubusercontent.com/wewwaistyping/SLAYwrapped/readme-media/slay-en.gif" width="320" alt="SLAYwrapped stories"></p>

## Requirements

- SillyTavern 1.19.0. Tested only on 1.19.0 in desktop Chrome.
- English and Russian. The language is picked on the start screen.
- The slides are laid out for phones too, but the extension has not been tested on a real phone yet.

## Install

**From SillyTavern.** Extensions → Install extension, paste the repository URL:

```
https://github.com/wewwaistyping/SLAYwrapped
```

**By hand.** Put the folder into `SillyTavern/public/scripts/extensions/third-party/` so that `third-party/SLAYwrapped/manifest.json` exists, then reload SillyTavern.

## How to use

1. Click the gift button. It floats over the page, drag it anywhere.
2. Pick the language and the year. In January it suggests the year that just ended.
3. Optional: "Thinking blocks and tags" and "Helper bot", see [How counting works](#how-counting-works).
4. Press **Count**. On a desktop, about 570 chats take around 25 seconds. Phones read fewer chats at once and take longer.
5. The **Done** screen shows the totals and which tags were skipped. From there: **Watch**, **Call the host** or **Count again**.
6. In the stories: tap the right side for the next slide, the left side to go back, hold to pause. On a desktop, arrow keys and Space work too, Esc closes.
7. The last slide is the final card. **Save** gives you a 1080×1920 PNG. On a phone it opens the share sheet.

The count is kept in your browser, so next time the start screen offers "Open the count from &lt;date&gt;" instead of counting again. "Delete the saved count" removes it. After an update the button says the count was made by an older version: count again to get the new slides and fixes.

## What's in the review

A slide shows up only when there is something to show.

![Slides from SLAYwrapped](https://raw.githubusercontent.com/wewwaistyping/SLAYwrapped/readme-media/hero-en.png)

![More slides](https://raw.githubusercontent.com/wewwaistyping/SLAYwrapped/readme-media/more-en.png)

| Slide | What it shows |
|---|---|
| Cover | The year, how many characters you played with, your longest streak of days in a row |
| How the year began, First message of the year | Date and time of your first message this year, the character, and your first words |
| Words | How many words you and the bots wrote, and how many of them were yours |
| Pop quiz | "Who's number one?" Pick from three portraits |
| Character of the year | Messages with your top character and how many versions of the card you went through |
| Your average reply | Your reply length in tokens against the bots', and who gets your longest and shortest replies |
| Top 5 | Your five most played characters |
| Persona of the year | The persona you wrote as most, and all its looks: the most worn one big, the rest as tiles with message counts |
| Album of the year | One picture per top character plus one random. Blurred until you tap it, with a button to pick another |
| After midnight | Share of messages sent between 00:00 and 05:59 |
| Longest session | Your longest night session if you are a night owl, your longest day session otherwise |
| The year as a heartbeat | Messages per month. Hover or tap a bar to see the month's top character |
| Your busiest day | The day with the most messages and who it was with |
| Your day of the week | Messages per weekday |
| Swipes | How many times you swiped |
| Smut of the year | How many scenes got hot and with whom |
| Your type | The model that wrote most of the replies, and the sloppiest one |
| You broke character, Your OOC this year | Share of OOC messages and the requests you keep repeating |
| Bot clichés per thousand words | The bots' cliché rate against yours |
| Cliché of the year | The cliché the bots used most |
| Slop bingo | 25 classic clichés. A cell is closed at 10 uses |
| Word of the year | The word the bots used most, leaving out names, verbs, body parts, everyday prose words like "voice" or "second", adjectives and adverbs. What is left is usually a thing: a pocket, jeans, a phone |
| Dropped bots | New this year, 1 to 5 of your messages, then silence for over two weeks |
| Back to your exes | The longest break with a character you came back to, if it lasted 30 days or more |
| Final card | Top 3, six numbers, word of the year and your slop bingo score |

With the host you also get six more slides, an archetype on the final card and new captions on the slides above.

## How counting works

- **Where from.** All chats of all your character cards and all group chats, read through SillyTavern itself. Chats whose last message is older than the chosen year are not downloaded at all.
- **Which year.** A message belongs to the year by its send date.
- **Branches.** Branches repeat the messages they were made from. The same message (same character, same timestamp) is counted once.
- **Greetings.** Whatever the bot wrote before your first message in a chat is the card's greeting. It is not counted as a bot reply, its words and swipes are not counted either.
- **Card versions.** "Mira", "Mira ALT" and "Mira 2" are one character, "Mira Lund" is another. The shorter name must be the start of the longer one. Tails in capitals, numbers, anything in brackets and anything after `|` are ignored. A card for several characters ("Mira and Kai", "Mira & Kai", "Mira x Kai", "Mira/Kai", "Mira, Kai") is never merged with anyone.
- **Group chats.** Each reply goes to the character who wrote it, on top of their one-on-one chats. Your message goes to the character who answered it, or to the one who spoke before you if nobody answered. A character whose card was deleted is counted by name, without a portrait.
- **Characters of the year.** A card counts if you exchanged at least one message with it besides the greeting.
- **Words.** Only the visible text of a message is counted. Not counted: thinking blocks (`<think>`, `<thinking>` and any other non-HTML tag), trackers and status panels (tables, code blocks, boxed `div`s, lines like `Time: …` or `a | b | c`, capitalised labels like `[STEP 1:]`), and links. Reasoning that SillyTavern keeps separately is not counted. HTML formatting is stripped and the text inside it stays. The Done screen lists the tags that were cut. If your prose lives in one of them, or a tracker slipped through, name the tag under "Thinking blocks and tags" and count again.
- **Helper bot.** A card you use for pictures, edits and advice rather than roleplay. Tick it under "Helper bot": its messages count toward the totals, but it stays out of the rankings, the quiz, the month leaders, the clichés, the first message and the sessions. Cards with "helper" or "assistant" in the name are ticked as a first guess.
- **SillyTavern's built-in Assistant** is not counted at all. A card of your own that you set as the welcome-screen assistant is counted like any other.
- **Personas.** SillyTavern writes the persona's name and avatar into each of your messages. Versions of a persona are merged by name, case aside, so "Mira" and "Мира" stay two personas. A look is a distinct picture: avatar files with the same image count as one look. Messages to the helper bot are left out. The slide shows up from 30 messages.
- **Tokens.** A sample of 80 messages per side is measured to get tokens per character. On Chat Completion SillyTavern's own tokenizer for your model does it. On Text Completion it is SillyTavern's built-in Llama 3 tokenizer, so the sample never goes to your backend. If the tokenizer does not answer, the estimate is 3.35 characters per token.
- **Clichés.** 38 patterns in Russian and English: "smell of ozone", "white knuckles", "breath hitched", "a smile that didn't reach the eyes", "not X, but Y" and so on. Counted in the bots' replies and in the roleplay part of yours, per thousand words.
- **OOC.** Messages that start with `ooc` (also in Cyrillic, `оос`) or with `//`, messages written entirely in round brackets, and inserts like `(ooc …)`, `[ooc: …]`, `{ooc …}`, `[*OOC: …*]`, `**OOC:** …`, `((…))`, `[[…]]` or a line starting with `//`.
- **Smut.** Each bot reply is checked against a word list with scores, right on your device. A scene is a run of explicit replies, a new one starts after 8 quiet messages. It is a word list, so it can miss a scene or count one that wasn't there.
- **Album.** Pictures that image extensions insert into bot replies as `<img src="/user/images/…">`. Portraits come from the character cards.
- **Swipes.** Only what is saved in the chat file.

## The host

Optional. The host sends one request, two at most, to the model currently connected in SillyTavern. Your chats are not sent. The model gets a short folder:

- totals: messages, words, characters, share at night, swipes, clichés, best streak;
- the top 5 names with message counts;
- each character's signature words, the bots' repeated phrases, what the bots call you;
- the OOC requests you keep repeating.

About smut the model gets only "bed scenes: yes": no counts and no names. The checkbox "Add snippets of my own text" adds the last line you sent to each dropped bot. It is off by default. You see the folder and the full request before sending.

**Hosts:** The Joker, Kind friend, Fluff lover, Smut lover, Gore lover, Wewwa herself, Mafia boss, and **Your own host**: describe who they are and how they write in your own words, in any language, up to 3,000 characters. The model takes the voice and manner from your description; the slide format and the checks stay the same. The description is remembered.

**What it writes:** six slides in fixed forms (a list, a word, a score, a duel, a quote, stickers), an archetype for the final card and new captions for the base slides. Every answer is checked: names and words must come from the folder, numbers must match, lines must fit. If something fails, the host asks once more for the missing part only. Whatever is still missing, the extension builds from your numbers itself, without jokes. The Done screen says what did not pass.

The answer is saved with the count. It is written in one language: switch the language and the jokes hide until you switch back.

### Which model to use

- The request is about 2,000 to 2,500 tokens. The answer is a JSON of a few thousand tokens. A context of 16k is plenty.
- The model has to keep a strict JSON format and short lines. Large cloud models over Chat Completion handle it best. Small local models often break the format, and then you get the auto-built slides without jokes.
- Thinking models spend part of the reply limit on thinking. The host raises the reply limit to at least 8,000 tokens on Chat Completion and 3,000 on Text Completion, and never lowers yours. If the Done screen says the reply was cut off, raise the reply length in your preset or lower the reasoning effort.
- For Russian captions, pick a model that writes natural Russian.
- The request can take a minute or two. A timer shows how long it has been, and **Cancel** stops it.

## Privacy

- The counting happens in your browser. Nothing from your chats leaves it unless you call the host, and then only the short folder described above.
- When the review opens, the browser loads two fonts from Google Fonts (Bricolage Grotesque and Instrument Serif). Like any website request, Google sees your IP address. Nothing from your chats goes there.
- The count is saved in your browser storage, not in SillyTavern's files.
- The saved card has the portraits and names of your top 3, six numbers and the word of the year. Check it before posting.
- Album pictures start blurred.

## Known limits

- The fonts (Bricolage Grotesque, Instrument Serif) have no Cyrillic, so Russian text uses your system fonts.
- Clichés and smut are found by word lists, so the numbers are approximate.
- Deleted messages are not counted. Chats of deleted cards are not visible to SillyTavern and are not counted either.

## More from me

- [SLAYhomepage](https://github.com/wewwaistyping/SLAYhomepage): a start screen for SillyTavern with your recent bots and 30 themes.
- [SLAYintro](https://github.com/wewwaistyping/SLAYintro): your own loading screen, with your icon, background or video, and tips while Tavern loads.
- [SLAYlorebooks](https://github.com/wewwaistyping/SLAYlorebooks): a two-pane World Info editor. Large lorebooks stop lagging, keys can be tested in place. BETA.
- [SLAYimages](https://github.com/wewwaistyping/SLAYimages): inline image generation with a wardrobe and NPC references.

## Credits

Made by wewwa ([@wewwajai](https://t.me/wewwajai)) with Claude.

---

<a id="русский"></a>

# SLAYwrapped

Поддержка в Telegram: https://t.me/wewwajai

[English](#slaywrapped) · **Русский**

Твой год в SillyTavern в виде сторис, как Spotify Wrapped: сколько ты написала, с кем играла больше всех, до скольки сидела ночью, какие штампы боты повторяли раз за разом и каких ботов ты бросила после трёх сообщений.

Всё считается у тебя в браузере, модель не нужна. Наружу ничего не уходит, расширение подтягивает официальные шрифты с Google Fonts. Если хочется шуток, можно позвать ведущего: один запрос к модели, которая уже подключена в таверне, и он перепишет подписи и добавит шесть своих слайдов.

<p align="center"><img src="https://raw.githubusercontent.com/wewwaistyping/SLAYwrapped/readme-media/slay-ru.gif" width="320" alt="Сторис SLAYwrapped"></p>

## Требования

- SillyTavern 1.19.0. Проверено только на 1.19.0, в Chrome на ПК.
- Русский и английский. Язык выбирается на стартовом экране.
- Слайды свёрстаны и под телефон, но на настоящем телефоне расширение ещё не проверялось.

## Установка

**Через таверну.** Extensions → Install extension, вставить адрес репозитория:

```
https://github.com/wewwaistyping/SLAYwrapped
```

**Вручную.** Положить папку в `SillyTavern/public/scripts/extensions/third-party/`, чтобы получилось `third-party/SLAYwrapped/manifest.json`, и перезагрузить таверну.

## Как пользоваться

1. Нажми кнопку с подарком. Она висит поверх страницы, её можно перетащить куда удобно.
2. Выбери язык, год и как к тебе обращаться: "ты написала" или "ты написал". В январе сразу предлагается прошедший год.
3. По желанию: "Думалки и теги" и "Бот-помощник", про них ниже в [Как считается](#как-считается).
4. Нажми **Посчитать**. На ПК около 570 чатов считаются примерно 25 секунд. Телефон читает меньше чатов за раз, там дольше.
5. На экране **Готово** итоговые цифры и теги, которые не считались. Дальше: **Смотреть**, **Позвать шутника** или **Посчитать заново**.
6. В сторис: тап справа листает вперёд, слева назад, удержание ставит на паузу. На ПК работают стрелки и пробел, Esc закрывает.
7. Последний слайд это итоговая карточка. **Сохранить** даёт картинку 1080×1920. На телефоне открывается меню "Поделиться".

Подсчёт хранится в браузере, поэтому в следующий раз на стартовом экране будет кнопка "Открыть подсчёт от …" и пересчитывать не придётся. "Удалить сохранённый подсчёт" его стирает. После обновления кнопка подскажет, что подсчёт сделан старой версией: посчитай заново, чтобы появились новые слайды и исправления.

## Что внутри

Слайд появляется, только если для него есть данные.

![Слайды SLAYwrapped](https://raw.githubusercontent.com/wewwaistyping/SLAYwrapped/readme-media/hero-ru.png)

![Ещё слайды](https://raw.githubusercontent.com/wewwaistyping/SLAYwrapped/readme-media/more-ru.png)

| Слайд | Что показывает |
|---|---|
| Обложка | Год, сколько персонажей было, самая длинная серия дней подряд |
| С чего начался год, Первое сообщение года | Дата и время первого сообщения в году, персонаж и твои первые слова |
| Слова | Сколько слов написали ты и боты и сколько из них твоих |
| Вопрос на засыпку | "Кто лучший?" Выбрать из трёх портретов |
| Главный персонаж года | Сообщения с главным персонажем и сколько версий карточки ты сменила |
| Твой средний ответ | Длина твоего ответа в токенах против ботов и кому ты пишешь длиннее и короче всего |
| Топ-5 | Пять персонажей, с которыми ты играла больше всего |
| Персона года | Персона, от лица которой ты писала чаще всего, и все её образы: самый частый крупно, остальные плиткой с числом сообщений |
| Альбом года | По картинке на каждого из топа и одна случайная. Заблюрены, пока не ткнёшь, есть кнопка "найти другую" |
| После полуночи | Доля сообщений с 00:00 до 05:59 |
| Самая долгая сессия | Самая долгая ночная, если ты сова, иначе самая долгая дневная |
| Актив по месяцам | Сообщения по месяцам. Наведи или ткни на столбик, чтобы увидеть, с кем был месяц |
| Самый плотный день | День, когда сообщений было больше всего, и с кем |
| Твой день недели | Сообщения по дням недели |
| Свайпы | Сколько раз ты свайпала |
| Всякая смута | Сколько раз дошло до горячего и с кем |
| Твой тип | Модель, которая написала больше всего ответов, и самая слопная |
| Ты вышла из роли, Твои ООС за год | Доля ООС и просьбы, которые ты повторяешь |
| Штампов на тысячу слов у ботов | Частота штампов у ботов против твоей |
| Главный слоп года | Штамп, который боты писали чаще всего |
| Слоп-бинго | 25 классических штампов. Клетка закрыта с десяти раз |
| Слово года | Слово, которое боты писали чаще всего, кроме имён, глаголов, частей тела, общих слов прозы вроде «голос» или «секунда», прилагательных и наречий. Обычно остаётся вещь: карман, джинсы, телефон |
| Брошенные боты | Новые в этом году, от 1 до 5 твоих сообщений и больше двух недель тишины |
| Возвращение к бывшим | Самый долгий перерыв с персонажем, к которому ты вернулась, если он был от 30 дней |
| Итоговая карточка | Топ-3, шесть цифр, слово года и счёт в слопобинго |

С ведущим добавляются ещё шесть слайдов, архетип на итоговой карточке и новые подписи на слайдах выше.

## Как считается

- **Откуда.** Все чаты всех карточек и все групповые чаты, через саму таверну. Чаты, где последнее сообщение старше выбранного года, даже не скачиваются.
- **Какой год.** Сообщение относится к году по дате отправки.
- **Ветки.** Ветка повторяет сообщения, из которых её сделали. Одно и то же сообщение (тот же персонаж, то же время) считается один раз.
- **Приветствия.** Всё, что бот написал до твоего первого сообщения в чате, это приветствие карточки. Ответом бота оно не считается, его слова и свайпы тоже.
- **Версии карточки.** "Mira", "Mira ALT" и "Mira 2" это один персонаж, "Mira Lund" другой. Короткое имя должно быть началом длинного. Хвосты капсом, числа, всё в скобках и всё после `|` не учитываются. Карточка на нескольких персонажей ("Mira и Kai", "Mira & Kai", "Mira x Kai", "Mira/Kai", "Mira, Kai") ни с кем не склеивается.
- **Групповые чаты.** Каждый ответ засчитывается персонажу, который его написал, вместе с его личными чатами. Твоё сообщение засчитывается тому, кто на него ответил, а если никто не ответил, тому, кто говорил перед тобой. Персонаж, чью карточку удалили, считается по имени, без портрета.
- **Персонажи года.** Карточка считается, если с ней было хотя бы одно сообщение кроме приветствия.
- **Слова.** Считается только видимый текст сообщения. Не считаются: думалки (`<think>`, `<thinking>` и любой другой не-HTML тег), трекеры и панели статуса (таблицы, блоки кода, оформленные `div`, строки вида `Время: …` или `a | b | c`, служебные метки капсом вроде `[STEP 1:]`) и ссылки. Размышления, которые таверна хранит отдельно, тоже не считаются. HTML-разметка снимается, текст внутри неё остаётся. На экране "Готово" видно, какие теги вырезаны. Если в одном из них твоя проза или, наоборот, трекер проскочил, впиши тег в "Думалки и теги" и посчитай заново.
- **Бот-помощник.** Карточка, у которой ты просишь картинки, правки и советы, а не играешь. Отметь её в "Бот-помощник": её сообщения войдут в общий счёт, но в рейтинги, вопрос, лидеров месяцев, штампы, первое сообщение и сессии она не попадёт. Карточки с "helper", "assistant", "помощник" или "ассистент" в имени отмечены заранее, как первая догадка.
- **Встроенный ассистент таверны** не считается вообще. Своя карточка, выбранная ассистентом стартового экрана, считается как обычная.
- **Персоны.** Таверна записывает в каждое твоё сообщение имя персоны и её аватарку. Версии персоны склеиваются по имени без учёта регистра, поэтому "Mira" и "Мира" останутся двумя персонами. Образ это отдельная картинка: файлы аватарок с одной и той же картинкой считаются одним образом. Сообщения боту-помощнику не учитываются. Слайд появляется от 30 сообщений.
- **Токены.** Токенайзер меряет по 80 сообщений с каждой стороны, отсюда токенов на знак. В Chat Completion это делает токенайзер таверны под твою модель. В Text Completion встроенный в таверну токенайзер Llama 3, поэтому кусочки чатов не уходят на твой бэкенд. Если токенайзер не ответил, берётся 3,35 знака на токен.
- **Штампы.** 38 шаблонов на русском и английском: "запах озона", "костяшки побелели", "дыхание сбилось", "улыбка не коснулась глаз", "не X, а Y" и так далее. Считаются в ответах ботов и в ролевой части твоих сообщений, на тысячу слов.
- **ООС.** Сообщения, которые начинаются с `ooc`, `ООС` русскими буквами, `//` или "останови ролплей", сообщения целиком в круглых скобках, а также вставки вида `(ooc …)`, `[ooc: …]`, `{ООС …}`, `[*OOC: …*]`, `**OOC:** …`, `((…))`, `[[…]]` и строки, которые начинаются с `//`.
- **Смут.** Каждый ответ бота проверяется по списку слов с баллами, прямо на устройстве. Сцена это несколько откровенных ответов подряд, новая начинается после 8 спокойных сообщений. Это список слов, поэтому он может пропустить сцену или найти лишнюю.
- **Альбом.** Картинки, которые расширения для картинок вставляют в ответы ботов как `<img src="/user/images/…">`. Портреты берутся из карточек.
- **Свайпы.** Только те, что сохранены в файле чата.

## Шутник

По желанию. Шутник отправляет один запрос, максимум два, модели, которая сейчас подключена в таверне. Чаты он не отправляет. Модель получает короткую папочку:

- цифры: сообщения, слова, персонажи, доля ночью, свайпы, штампы, лучшая серия;
- топ-5 имён с числом сообщений;
- фирменные слова персонажей, повторяющиеся фразы ботов, как боты тебя называют;
- ООС-просьбы, которые ты повторяешь.

Про смут модель получает только "постельные сцены: были": ни чисел, ни имён. Галочка "Добавить кусочки моего текста" добавляет последнюю фразу, которую ты написала каждому брошенному боту. По умолчанию она выключена. Папочку и весь запрос целиком видно до отправки.

**Ведущие:** Шутник, Добрая подруга, Любитель флаффа, Любитель смута, Любитель жести, Прогрев от Wewwa, Мафиябосс и **Свой ведущий**: опиши своими словами, кто он и как пишет, на любом языке, до 3 000 знаков. Модель возьмёт из описания голос и манеру, а формат слайдов и проверки останутся те же. Описание запоминается.

**Что пишет:** шесть слайдов готовых форм (список, слово, счёт, дуэль, цитата, стикеры), архетип для итоговой карточки и новые подписи к основным слайдам. Каждый ответ проверяется: имена и слова должны быть из папочки, цифры должны совпадать, строки должны влезать. Если что-то не прошло, шутник один раз переспрашивает только про недостающее. Чего так и не хватило, расширение собирает само из твоих цифр, уже без шуток. На экране "Готово" написано, что не прошло проверку.

Ответ сохраняется вместе с подсчётом. Он написан на одном языке: при смене языка шутки прячутся, пока не вернёшь язык обратно.

### Какую модель взять

- Запрос примерно 2 000–2 500 токенов. Ответ это JSON на несколько тысяч токенов. Контекста в 16k хватает с запасом.
- Модель должна держать строгий формат JSON и короткие строки. Лучше всего справляются большие облачные модели через Chat Completion. Маленькие локальные часто ломают формат, и тогда вместо шуток будут слайды, собранные расширением.
- Модели с размышлениями тратят часть лимита ответа на думалку. Шутник поднимает лимит ответа минимум до 8 000 токенов в Chat Completion и до 3 000 в Text Completion, а твой больший лимит не трогает. Если на экране "Готово" написано, что ответ оборвался, подними длину ответа в пресете или убавь размышления.
- Для русских подписей бери модель, которая пишет живым русским.
- Запрос может идти минуту-две. Таймер показывает, сколько прошло, **Отменить** его останавливает.

## Приватность

- Подсчёт идёт у тебя в браузере. Из чатов наружу ничего не уходит, пока ты не позовёшь шутника, и тогда уходит только короткая папочка, описанная выше.
- Когда открываются итоги, браузер загружает два шрифта с Google Fonts (Bricolage Grotesque и Instrument Serif). Как при любом запросе к сайту, Google видит твой IP-адрес. Ничего из чатов туда не уходит.
- Подсчёт хранится в хранилище браузера, а не в файлах таверны.
- На сохранённой карточке портреты и имена топ-3, шесть цифр и слово года. Посмотри на неё, прежде чем выкладывать.
- Картинки в альбоме сначала заблюрены.

## Ограничения

- В шрифтах (Bricolage Grotesque, Instrument Serif) нет кириллицы, поэтому русский текст набирается системными шрифтами.
- Штампы и смут ищутся по спискам слов, цифры приблизительные.
- Удалённые сообщения не считаются. Чаты удалённых карточек таверна не видит, их тоже не считаем.

## Другие расширения wewwa

- [SLAYhomepage](https://github.com/wewwaistyping/SLAYhomepage): стартовый экран для таверны с последними ботами и 30 темами.
- [SLAYintro](https://github.com/wewwaistyping/SLAYintro): свой экран загрузки, со своей иконкой, фоном или видео и подсказками, пока таверна грузится.
- [SLAYlorebooks](https://github.com/wewwaistyping/SLAYlorebooks): редактор лорбуков в две панели. Большие лорбуки перестают тормозить, ключи проверяются на месте. БЕТА.
- [SLAYimages](https://github.com/wewwaistyping/SLAYimages): генерация картинок прямо в чате, с гардеробом и рефами NPC.

## Авторы

wewwa ([@wewwajai](https://t.me/wewwajai)) и Claude.
