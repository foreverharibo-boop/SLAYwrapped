// Всё, что итоги берут у самой программы: настройки, хранилище, портреты, запрос к модели.
// Здесь вариант для SillyTavern. У сборки под другое приложение этот файл свой, остальной код общий.
import { saveSettingsDebounced, amount_gen } from '../../../../script.js';
import { extension_settings } from '../../../extensions.js';
import { localforage } from '../../../../lib.js';

export const HOST = {
    name: 'SillyTavern',
    // где живут чаты, для подписей: «Мой 2026 в таверне»
    place: ['в таверне', 'in the tavern'],
    settings: key => extension_settings[key] ??= {},
    save: () => saveSettingsDebounced(),
    cache: { get: k => localforage.getItem(k), set: (k, v) => localforage.setItem(k, v), del: k => localforage.removeItem(k) },
    face: avatar => avatar ? `/characters/${encodeURIComponent(avatar).replace(/'/g, '%27')}` : '',
    // аватарка персоны по имени файла из сообщения. Нет этого поля: слайда «Персона года» не будет
    personaFace: file => `/User%20Avatars/${encodeURIComponent(file).replace(/'/g, '%27')}`,
    stop: () => SillyTavern.getContext().stopGeneration(),
    amountGen: () => amount_gen,
    // ниже то, чего в таверне нет или что она делает сама: у других приложений эти поля заполнены
    lang: null,       // язык задаёт приложение, своего выбора нет
    onLang: null,     // приложение сменило язык
    source: null,     // свой способ достать список чатов
    tokens: null,     // свой счётчик токенов
    cards: null,      // список карточек для галочек «бот-помощник»
    generate: null,   // свой запрос к модели
    saveFile: null,   // свой способ отдать файл человеку
    onOpen: null,     // итоги открываются не плавающей кнопкой, а командой приложения
    noFab: false,
    noSwipes: false,  // вариантов ответа в чатах не видно
};
