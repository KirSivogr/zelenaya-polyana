import { createContext, useContext, useState } from "react";

type Language = "ru" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ru: {
    // Header
    "header.contact_label": "Связаться с нами",
    "header.phone": "+375 44 123 45 67",
    // Hero
    "hero.tagline": "Отдых в гармонии с природой",
    "hero.subtitle": "Загородный комплекс в сердце белорусского леса",
    "hero.cta": "Забронировать",
    "nav.services": "Услуги",
    "nav.about": "О нас",
    "nav.events": "Мероприятия",
    "nav.gallery": "Галерея",
    "nav.accommodation": "Размещение",
    "nav.rules": "Правила проживания",
    // Description
    "desc.title": "Добро пожаловать в Лесную поляну",
    "desc.text":
      "Загородный комплекс «Лесная поляна» — это место, где можно отдохнуть от городской суеты, насладиться природой и провести время с близкими. Уютные домики, свежий воздух и тишина создают идеальные условия для отдыха в любое время года.",
    // Booking
    "booking.title": "Забронировать проживание",
    "booking.checkin": "Дата заезда",
    "booking.checkout": "Дата выезда",
    "booking.guests": "Количество гостей",
    "booking.name": "Ваше имя",
    "booking.email": "Электронная почта",
    "booking.btn": "Забронировать",
    "booking.success":
      "Ваша заявка отправлена! Мы свяжемся с вами в ближайшее время.",
    // About
    "about.label": "О нас",
    "about.title": "Место, где природа и уют встречаются",
    "about.text1":
      "Загородный комплекс «Лесная поляна» расположена в живописном уголке Могилевской области, вблизи города Осиповичи. Окружённая вековыми лесами и рекой Свислочь, усадьба предлагает уникальное сочетание природного отдыха и домашнего комфорта.",
    "about.text2":
      "Мы принимаем до 90 гостей одновременно и располагаем разнообразными вариантами размещения: уютные номера гостиничного типа и отдельные дома для всей семьи.",
    "about.capacity": "До 90 гостей",
    "about.capacity_label": "Вместимость",
    "about.accommodation": "4 варианта",
    "about.accommodation_label": "Размещение",
    "about.nature": "360°",
    "about.nature_label": "Природа вокруг",
    // Accommodation
    "about.rooms": "Гостиничные номера",
    "about.house1": "2 одноэтажных дома",
    "about.house2": "1 двухэтажный дом",
    // Accommodation page
    "accom.label": "Варианты размещения",
    "accom.title": "Выберите ваш идеальный отдых",
    "accom.subtitle":
      "От уютных номеров до просторных домиков — найдите пространство, которое станет вашим домом на природе",
    "accom.filter.all": "Все варианты",
    "accom.filter.hotel": "Номера",
    "accom.filter.house": "Домики",
    "accom.filter.camping": "Кемпинг",
    "accom.filter.bath": "Баня",
    "accom.filter.gazebo": "Беседки",
    "accom.price.per_person": "с чел/сутки",
    "accom.price.per_house": "домик/сутки",
    "accom.price.per_session": "до 8 чел.",
    "accom.price.per_gazebo": "беседка",
    "accom.price_from": "от",
    "accom.per_night": "/ ночь",
    "accom.currency": "BYN",
    "accom.price.weekday": "Будни",
    "accom.price.weekend": "Выходные",
    "accom.price.any": "От",
    "accom.price.from_label": "от",
    "accom.guests": "гостей",
    "accom.rooms_count": "комнат",
    "accom.book": "Забронировать",
    "accom.details": "Подробнее",
    "accom.capacity_label": "Вместимость",
    "accom.area_label": "Площадь",
    "accom.badge.popular": "Популярный",
    "accom.badge.best": "Лучший выбор",
    "accom.badge.spacious": "Просторный",
    "accom.badge.nature": "На природе",
    "accom.breakfast_badge": "Завтрак включён",
    // Rooms — Корпус №1
    "accom.r1.title": "Номер Стандарт",
    "accom.r1.type": "Гостиничный корпус",
    "accom.r1.guests": "от 1 до 2",
    "accom.r1.area": "Корпус № 1 (серый)",
    "accom.r1.price": "55",
    "accom.r1.note": "1 одноместный, 5 двухместных",
    "accom.r1.desc":
      "Уютные номера со всеми удобствами и видом на сосновый лес. Идеально для комфортного отдыха.",
    "accom.r1.a1": "Односпальные кровати",
    "accom.r1.a2": "Ванная комната",
    "accom.r1.a3": "Wi-Fi",
    "accom.r1.a4": "Мини-кухня",
    "accom.r1.a5": "Номер для некурящих",
    "accom.r1.a6": "Завтрак «Шведский стол» — 15 р./чел.",
    // Корпус №2
    "accom.r2.title": "Номер Стандарт+",
    "accom.r2.type": "Гостиничный корпус",
    "accom.r2.guests": "от 2 до 5",
    "accom.r2.area": "Корпус № 2",
    "accom.r2.price": "68",
    "accom.r2.note": "2-мест., 3-мест., 4-мест., 5-мест.",
    "accom.r2.desc":
      "Уютные номера со всеми удобствами и видом на сосновый лес. Идеально для комфортного отдыха.",
    "accom.r2.a1": "Односпальные/двуспальные кровати",
    "accom.r2.a2": "Ванная комната",
    "accom.r2.a3": "Wi-Fi",
    "accom.r2.a4": "Мини-кухня",
    "accom.r2.a5": "Номер для некурящих",
    "accom.r2.a6": "Завтрак «Шведский стол» — 15 р./чел.",
    "accom.r2.solo_note":
      "При заселении 1 человека в 2-мест. номер: 100 р. будни / 120 р. выходные",
    "accom.r2.weekend_note": "Пт–Вс: бронь выходного дня",
    // Домики
    "accom.h1.title": "Домик",
    "accom.h1.type": "Гостевой домик",
    "accom.h1.guests": "4",
    "accom.h1.area": "Одноэтажный",
    "accom.h1.price": "290",
    "accom.h1.desc":
      "Уютный деревянный дом с печью-камином и собственной ванной комнатой. Идеально для семьи или компании друзей.",
    // Домик двухэтажный
    "accom.h1b.title": "Домик двухэтажный",
    "accom.h1b.type": "Гостевой домик",
    "accom.h1b.guests": "8",
    "accom.h1b.area": "Двухэтажный",
    "accom.h1b.price": "500",
    "accom.h1b.desc":
      "Уютный деревянный дом с печью-камином и собственной ванной комнатой. Идеально для семьи или компании друзей. В стоимость проживания включены 2 часа бани.",
    "accom.h1b.a1": "Угловой диван/кровати",
    "accom.h1b.a2": "Печь-камин",
    "accom.h1b.a3": "Wi-Fi",
    "accom.h1b.a4": "Мини-кухня",
    "accom.h1b.a5": "Домик для некурящих",
    "accom.h1b.a6": "Завтрак «Шведский стол» — 15 р./чел.",
    "accom.h1.a1": "Угловой диван/кровати",
    "accom.h1.a2": "Печь-камин",
    "accom.h1.a6": "Завтрак «Шведский стол» — 15 р./чел.",
    "accom.h1.a4": "Мини-кухня",
    "accom.h1.a3": "Wi-Fi",
    "accom.h1.a5": "Домик для некурящих",
    // Баня
    "accom.h2.title": "Баня",
    "accom.h2.type": "Баня / Сауна",
    "accom.h2.guests": "8",
    "accom.h2.area": "от 3 часов",
    "accom.h2.price": "180",
    "accom.h2.desc":
      "3 часа — 180 р. для компании 8 человек. Последующие часы — 60 р./час. Дополнительный человек (свыше 8) — 20 р./человек.",
    "accom.h2.a1": "3 часа — 180 р.",
    "accom.h2.a2": "8 человек",
    "accom.h2.a3": "Доп. час — 60 р.",
    "accom.h2.a4": "Доп. человек — 20 р.",
    "accom.h2.a5": "Веники и принадлежности",
    "accom.h2.a6": "Предварительная запись",
    // Беседки малые
    "accom.h3.title": "Беседка",
    "accom.h3.type": "Беседки с мангалом",
    "accom.h3.guests": "10",
    "accom.h3.area": "9 беседок",
    "accom.h3.price": "40",
    "accom.h3.desc":
      "В стоимость входит мангал. Будни: 40 р. (свыше 10 человек) +10 р./чел. Выходные: 60 р. (свыше 10 человек) +15 р./чел. Дрова — 10 р. по запросу.",
    "accom.h3.a1": "Мангал включён",
    "accom.h3.a3": "Будни: +10 р./чел. свыше 10",
    "accom.h3.a4": "Выходные: +15 р./чел. свыше 10",
    "accom.h3.a5": "Дрова — 10 р./запрос",
    "accom.h3.a6": "Предварительная запись",
    // Беседка большая
    "accom.c1.title": "Беседка",
    "accom.c1.type": "Беседка с мангалом",
    "accom.c1.guests": "25",
    "accom.c1.area": "1 беседка",
    "accom.c1.price": "150",
    "accom.c1.desc":
      "Большая уютная беседка. Мангал включён. Будни: 150 р. (свыше 25 человек) +10 р./чел. Выходные: 200 р. (свыше 25 человек) +15 р./чел. Дрова — 10 р. по запросу.",
    "accom.c1.a1": "Мангал включён",
    "accom.c1.a2": "Вместимость 25 чел.",
    "accom.c1.a3": "Будни: +10 р./чел. свыше 25",
    "accom.c1.a4": "Выходные: +15 р./чел. свыше 25",
    "accom.c1.a5": "Дрова — 10 р./запрос",
    "accom.c1.a6": "Предварительная запись",
    // Кемпинг
    "accom.camp1.title": "Кемпинг",
    "accom.camp1.type": "Место под палатку",
    "accom.camp1.guests": "1",
    "accom.camp1.area": "экологический сбор",
    "accom.camp1.price": "20",
    "accom.camp1.desc":
      "Место под палатку на территории усадьбы. Экологический сбор — 20 р. с человека. Отдых на свежем воздухе среди природы.",
    "accom.camp1.a1": "Своя палатка",
    "accom.camp1.a2": "Доступ к санузлам",
    "accom.camp1.a6": "Предварительная запись",
    "accom.camp1.a3": "Парковка",
    "accom.camp1.a4": "Территория усадьбы",
    "accom.camp1.a5": "Природа вокруг",
    // Акция
    "accom.promo.title": "Акция в понедельник!",
    "accom.promo.subtitle": "Каждый понедельник — специальные цены на всё",
    "accom.promo.gazebo": "Все беседки — 35 р.",
    "accom.promo.house": "Домики — скидка 150 р.",
    "accom.promo.rooms": "Все номера — специальная цена",
    "accom.promo.bath": "Баня — 150 р. (доп. час 50 р.)",
    "accom.promo.badge": "Понедельник",
    // Camping page
    "campingpage.label": "Отдых на природе",
    "campingpage.title": "Кемпинг «Под звёздами»",
    "campingpage.subtitle":
      "Палаточные места прямо в сосновом лесу усадьбы — с полным доступом ко всем удобствам",
    "campingpage.breadcrumb": "Кемпинг",
    "campingpage.map.label": "Схема территории",
    "campingpage.map.title": "Расположение мест",
    "campingpage.map.desc":
      "На территории кемпинга 6 мест для палаток и 2 глэмпинг-домика. Все места оборудованы столиком, скамейкой и розеткой 220В.",
    "campingpage.map.spot": "Место",
    "campingpage.map.glamping": "Глэмпинг",
    "campingpage.map.fire": "Костровая зона",
    "campingpage.map.shower": "Душ и WC",
    "campingpage.map.parking": "Парковка",
    "campingpage.map.estate": "Усадьба",
    "campingpage.map.entry": "Вход",
    "campingpage.map.forest": "Лес",
    "campingpage.map.legend": "Легенда",
    "campingpage.checkin": "Заезд: с 14:00",
    "campingpage.checkout": "Выезд: до 12:00",
    "campingpage.capacity": "6 палаточных мест",
    "campingpage.glamping_count": "2 глэмпинг-домика",
    "campingpage.pack.label": "Что взять с собой",
    "campingpage.pack.title": "Список снаряжения",
    "campingpage.pack.desc":
      "Мы подготовили удобный список — возьмите с собой всё необходимое, чтобы отдых был максимально комфортным",
    "campingpage.pack.cat1": "Для сна",
    "campingpage.pack.cat2": "Одежда и обувь",
    "campingpage.pack.cat3": "Гигиена",
    "campingpage.pack.cat4": "Снаряжение",
    "campingpage.pack.cat5": "Документы",
    "campingpage.pack.s1": "Спальный мешок",
    "campingpage.pack.s2": "Пенка или коврик",
    "campingpage.pack.s3": "Подушка",
    "campingpage.pack.s4": "Тёплое одеяло",
    "campingpage.pack.c1": "Дождевик или ветровка",
    "campingpage.pack.c2": "Тёплая кофта",
    "campingpage.pack.c3": "Удобная обувь для леса",
    "campingpage.pack.c4": "Сменная одежда",
    "campingpage.pack.h1": "Полотенце",
    "campingpage.pack.h2": "Мыло, шампунь",
    "campingpage.pack.h3": "Зубная щётка и паста",
    "campingpage.pack.h4": "Туалетная бумага",
    "campingpage.pack.g1": "Фонарик или налобный фонарь",
    "campingpage.pack.g2": "Репеллент от насекомых",
    "campingpage.pack.g3": "Солнцезащитный крем",
    "campingpage.pack.g4": "Аптечка",
    "campingpage.pack.d1": "Паспорт или ID",
    "campingpage.pack.d2": "Подтверждение бронирования",
    "campingpage.rules.label": "Правила кемпинга",
    "campingpage.rules.title": "Правила и условия",
    "campingpage.rules.desc":
      "Соблюдение правил помогает всем гостям наслаждаться природой комфортно и безопасно",
    "campingpage.rules.r1.title": "Тишина с 23:00 до 8:00",
    "campingpage.rules.r1.desc":
      "Просим соблюдать тишину в ночное время — уважайте отдых других гостей",
    "campingpage.rules.r2.title": "Костёр только в отведённых местах",
    "campingpage.rules.r2.desc":
      "Разжигать костры разрешено только в костровых зонах, самостоятельные костры в лесу запрещены",
    "campingpage.rules.r3.title": "Мусор убираем вместе",
    "campingpage.rules.r3.desc":
      "Пакеты для мусора выдаются при заселении, контейнеры расположены у входа в кемпинг",
    "campingpage.rules.r4.title": "Питомцы на поводке",
    "campingpage.rules.r4.desc":
      "Собаки и другие питомцы приветствуются, но должны быть на поводке в общих зонах",
    "campingpage.rules.r5.title": "Алкаголь умеренно",
    "campingpage.rules.r5.desc":
      "Просим не беспокоить других гостей — шумные вечеринки возможны только в отдельных беседках",
    "campingpage.rules.r6.title": "Берегите природу",
    "campingpage.rules.r6.desc":
      "Не ломайте ветки, не собирайте краснокнижные растения — оставьте лес таким же красивым",
    "campingpage.cta.title": "Готовы к приключению?",
    "campingpage.cta.text":
      "Забронируйте место в кемпинге прямо сейчас — количество мест ограничено",
    "campingpage.cta.btn": "Забронировать место",
    "campingpage.cta.btn2": "Связаться с нами",
    "campingpage.price_from": "от 45 BYN / ночь",
    "campingpage.includes": "Завтрак включён",
    "campingpage.back": "Назад к размещению",
    // CTA section
    "accom.cta.title": "Не можете выбрать?",
    "accom.cta.text":
      "Свяжитесь с нами, и мы поможем подобрать лучший вариант под ваши нужды и бюджет",
    "accom.cta.btn": "Позвонить нам",
    "accom.cta.btn2": "Написать в Telegram",
    // Services
    "services.label": "Услуги",
    "services.title": "Всё для вашего отдыха",
    "services.bath.title": "Баня",
    "services.bath.desc": "Настоящая русская баня на дровах",
    "services.fishing.title": "Рыбалка",
    "services.fishing.desc":
      "Удите рыбу на живописных водоёмах в окружении нетронутой природы",
    "services.bonfire.title": "Мангал и костёр",
    "services.bonfire.desc":
      "Зоны для барбекю и пикников с беседками, мангалами и дровами в подарок",
    "services.hiking.title": "Прогулки по лесу",
    "services.hiking.desc": "Живописные пешеходные маршруты через лес",
    "services.children.title": "Детская площадка",
    "services.children.desc":
      "Безопасная игровая площадка для детей с качелями и горками",
    "services.parking.title": "Парковка",
    "services.parking.desc":
      "Бесплатная охраняемая парковка для всех гостей усадьбы",
    "services.wifi.title": "Wi-Fi",
    "services.wifi.desc":
      "Высокоскоростной интернет на всей территории усадьбы",
    "services.animals.title": "Домашние животные",
    "services.animals.desc":
      "Кролики, козы и птицы — знакомство с сельской жизнью для детей и взрослых",
    "services.dogs.title": "Pet Friendly",
    "services.dogs.desc": "Приезжайте со своим питомцем!",
    "services.camping.title": "Кемпинг",
    "services.camping.desc":
      "Места для палаток прямо в лесу — уютный отдых под звёздами с доступом ко всем удобствам усадьбы",
    "services.breakfast.title": "Завтрак включён",
    "services.breakfast.desc":
      "Домашний завтрак включён для всех гостей — свежая выпечка, яйца, молочные продукты и сезонные угощения каждое утро",
    "services.activity.title": "Развлечения",
    "services.activity.desc":
      "Бильярд, футбольное и волебльное поле, настольный теннис, велосипедные дорожки, бар",
    "about.dogfriendly": "Pet Friendly — питомцы приветствуются",
    "about.camping": "Кемпинг на природе",
    "about.breakfast": "Завтрак включён для всех гостей",
    // Events
    "events.label": "Мероприятия",
    "events.title": "Незабываемые события",
    "events.wedding.title": "Свадьбы",
    "events.wedding.desc":
      "Романтическая свадебная церемония и торжество в окружении природы. Вмещает до 90 гостей.",
    "events.corporate.title": "Корпоративы",
    "events.corporate.desc":
      "Тимбилдинг и корпоративный отдых в уникальной природной обстановке вдали от города.",
    "events.birthday.title": "Дни рождения",
    "events.birthday.desc":
      "Незабываемые праздники на свежем воздухе с барбекю, баней и всеми удобствами.",
    "events.prom.title": "Выпускные вечера",
    "events.prom.desc":
      "Незабываемое завершение школьных лет на природе: банкет, танцы, юмор и праздничная программа для выпускников.",
    "events.details": "Подробнее",
    // Events page
    "eventspage.label": "Мероприятия",
    "eventspage.title": "Проведите незабываемое событие",
    "eventspage.subtitle":
      "Загородный комплекс «Лесная поляна» — идеальное место для любого торжества в окружении природы",
    "eventspage.back": "На главную",
    "eventspage.cta.title": "Готовы обсудить ваше мероприятие?",
    "eventspage.cta.text":
      "Свяжитесь с нами, и мы подберём идеальный формат под ваши пожелания",
    "eventspage.cta.btn": "Позвонить нам",
    "eventspage.cta.btn2": "Написать в Telegram",
    "eventspage.booking.btn": "Забронировать дату",
    "eventspage.capacity": "Вместимость",
    "eventspage.season": "Сезон",
    "eventspage.season.all": "Круглый год",
    "eventspage.season.summer": "Лето / Тепло",
    "eventspage.duration": "Длительность",
    "eventspage.includes": "Что включено",
    "eventspage.wedding.title": "Свадьбы",
    "eventspage.wedding.tagline":
      "Романтическое торжество среди соснового леса",
    "eventspage.wedding.desc1":
      "Свадьба за городом — это возможность отпраздновать важный день свободно, красиво и без лишней суеты. Вместо привычных стен — живой пейзаж, свежий воздух и пространство, где можно создать именно ту атмосферу, о которой вы мечтали.",
    "eventspage.wedding.desc2":
      "Наш комплекс подходит для тех, кто хочет сделать свадьбу по-настоящему особенной. Здесь легко организовать выездную церемонию, уютный банкет и стильную фотосессию — всё в одном месте, без спешки и переездов. Природа становится частью праздника, добавляя ему лёгкости и искренности.",
    "eventspage.wedding.desc3":
      "После торжества не нужно думать о дороге — для вас и ваших гостей доступны комфортные домики и номера. Вы сможете остаться, отдохнуть и продлить это состояние радости ещё на один день, наслаждаясь спокойной атмосферой и временем вместе. Свадьба у нас — это про комфорт, эмоции и воспоминания, к которым захочется возвращаться снова и снова.",
    "eventspage.wedding.cap": "до 90 гостей",
    "eventspage.wedding.dur": "1–3 дня",
    "eventspage.wedding.i1": "Банкетный зал",
    "eventspage.wedding.i2": "Большая терраса",
    "eventspage.wedding.i3": "Ночёвки для гостей",
    "eventspage.wedding.i4": "Мангал",
    "eventspage.wedding.i5": "Сауна",
    "eventspage.wedding.i6": "Завтрак включён",
    "eventspage.corporate.title": "Корпоративы",
    "eventspage.corporate.tagline": "Тимбилдинг и отдых коллектива на природе",
    "eventspage.corporate.desc1":
      "Корпоратив на природе — это формат, который помогает взглянуть на команду по-новому. В неформальной обстановке люди быстрее находят общий язык, легче общаются и начинают чувствовать себя частью одного целого.",
    "eventspage.corporate.desc2":
      "Загородная атмосфера снимает напряжение, накопленное в рабочие дни, и даёт возможность по-настоящему переключиться. Активные игры, командные задания или просто отдых на свежем воздухе наполняют энергией и создают те самые моменты, которые потом долго вспоминают в офисе.",
    "eventspage.corporate.desc3":
      "Наш комплекс отлично подходит для проведения корпоративных мероприятий любого формата — от спокойного отдыха до насыщенного тимбилдинга. Просторная территория, природа вокруг и удобная инфраструктура позволяют организовать событие без лишних сложностей. Такой отдых — это вклад в атмосферу коллектива: команда возвращается с новыми силами и лучшим взаимопониманием.",
    "eventspage.corporate.cap": "до 90 человек",
    "eventspage.corporate.dur": "1–2 дня",
    "eventspage.corporate.i1": "Беседки и зоны отдыха",
    "eventspage.corporate.i2": "Баня",
    "eventspage.corporate.i3": "Рыбалка",
    "eventspage.corporate.i4": "Лесные прогулки",
    "eventspage.corporate.i5": "Мангал",
    "eventspage.corporate.i6": "Завтрак включён",
    "eventspage.birthday.title": "Дни рождения",
    "eventspage.birthday.tagline":
      "Праздник на природе, который запомнится навсегда",
    "eventspage.birthday.desc1":
      "День рождения за городом — это возможность провести праздник легко, красиво и по-настоящему душевно. Живая природа, простор и свежий воздух создают атмосферу, в которой хочется радоваться, смеяться и просто наслаждаться моментом.",
    "eventspage.birthday.desc2":
      "Такой формат отлично подойдёт как для взрослых, так и для детских дней рождения. Для малышей это настоящее приключение с играми, свободным пространством и яркими эмоциями, а для взрослых — тёплый праздник в кругу близких без лишней суеты.",
    "eventspage.birthday.desc3":
      "На территории комплекса есть всё, чтобы сделать этот день особенным: удобные зоны отдыха, живописные локации и комфортные условия для гостей. Здесь легко организовать как спокойный семейный праздник, так и активное детское торжество с развлечениями.",
    "eventspage.birthday.cap": "от 5 до 50 гостей",
    "eventspage.birthday.dur": "1–2 дня",
    "eventspage.birthday.i1": "Мангал и барбекю",
    "eventspage.birthday.i2": "Баня",
    "eventspage.birthday.i3": "Украшение беседки",
    "eventspage.birthday.i4": "Детская площадка",
    "eventspage.birthday.i5": "Рыбалка",
    "eventspage.birthday.i6": "Завтрак включён",
    // Prom
    "eventspage.prom.title": "Выпускные вечера",
    "eventspage.prom.tagline":
      "Яркое завершение школьных лет в окружении природы",
    "eventspage.prom.desc1":
      "Как отметить выпускной так, чтобы он действительно запомнился? Формат праздника за городом — это возможность провести этот день ярко, свободно и без ограничений привычных площадок.",
    "eventspage.prom.desc2":
      "В окружении природы выпускной приобретает особую атмосферу: больше искренних эмоций, живого общения и моментов, которые хочется сохранить не только на фотографиях, но и в памяти. Такой формат отлично подойдёт как для школьных, так и для студенческих выпускных. Здесь можно легко объединить официальную часть, развлекательную программу и отдых в кругу друзей.",
    "eventspage.prom.desc3":
      "Просторная территория, свежий воздух и живописные локации создают идеальные условия для праздника любого масштаба. Для удобства гостей предусмотрены комфортные зоны отдыха и возможность размещения, чтобы не спешить разъезжаться. Выпускной на природе — это начало нового этапа, которое хочется отметить по-настоящему красиво.",
    "eventspage.prom.cap": "до 90 человек",
    "eventspage.prom.dur": "1 день",
    "eventspage.prom.i1": "Банкетный зал",
    "eventspage.prom.i2": "Терраса для танцев",
    "eventspage.prom.i3": "Фотозона",
    "eventspage.prom.i4": "Ночёвки для гостей",
    "eventspage.prom.i5": "Мангал",
    "eventspage.prom.i6": "Завтрак включён",
    // Rules page
    "rules.label": "Документ",
    "rules.title": "Правила проживания",
    "rules.subtitle":
      "Загородный комплекс «Лесная поляна» — просим ознакомиться с правилами до приезда, чтобы отдых был комфортным для всех гостей",
    "rules.intro":
      "Соблюдение правил помогает нам поддерживать высокое качество отдыха и обеспечивать безопасность всех гостей. Если у вас есть вопросы — мы всегда на связи.",
    "rules.checkin.title": "Заезд и выезд",
    "rules.checkin.i1": "Заезд — с 14:00, выезд — до 12:00",
    "rules.checkin.i2":
      "Ранний заезд или поздний выезд возможен по предварительному согласованию и при наличии свободных мест — платно",
    "rules.checkin.i3":
      "При заезде необходимо предъявить документ, удостоверяющий личность",
    "rules.checkin.i4":
      "Оплата производится в день заезда наличными или переводом",
    "rules.guests.title": "Количество гостей",
    "rules.guests.i1":
      "Разрешается проживание только тех гостей, которые указаны при бронировании",
    "rules.guests.i2":
      "Посещение дополнительных гостей (не проживающих) согласовывается заранее",
    "rules.guests.i3": "Вместимость каждого объекта не должна превышаться",
    "rules.guests.i4":
      "Дети до 5 лет — бесплатно при использовании имеющихся мест",
    "rules.quiet.title": "Тишина и порядок",
    "rules.quiet.i1":
      "С 23:00 до 8:00 соблюдается режим тишины — музыка, громкие разговоры и шум недопустимы",
    "rules.quiet.i2": "Уважайте покой соседних гостей в любое время суток",
    "rules.quiet.i3":
      "Использование громкой музыки на улице допустимо до 22:00",
    "rules.fire.title": "Мангал и костёр",
    "rules.fire.i1":
      "Разжигать огонь разрешено только в специально отведённых мангальных зонах и костровых местах",
    "rules.fire.i2":
      "Запрещено разводить костры в лесу, на газоне и у строений",
    "rules.fire.i3":
      "Дрова предоставляются комплексом; самостоятельный сбор дров в лесу запрещён",
    "rules.fire.i4":
      "После использования мангала необходимо полностью потушить угли и убрать территорию",
    "rules.property.title": "Имущество",
    "rules.property.i1":
      "Гости несут материальную ответственность за порчу имущества комплекса",
    "rules.property.i2":
      "Запрещено перемещать мебель и оборудование без согласования с администрацией",
    "rules.property.i3":
      "Курение разрешено только в специально отведённых местах на улице",
    "rules.property.i4": "Запрещено курить внутри домов, номеров и беседок",
    "rules.nature.title": "Экология и чистота",
    "rules.nature.i1":
      "Мусор необходимо сортировать и выбрасывать в контейнеры, расположенные у въезда на территорию",
    "rules.nature.i2":
      "Запрещено ломать ветки деревьев, рвать цветы и краснокнижные растения",
    "rules.nature.i3":
      "Запрещено выбрасывать мусор на территорию леса или в водоёмы",
    "rules.nature.i4":
      "Просим бережно относиться к природе — оставьте лес таким же красивым для следующих гостей",
    "rules.pets.title": "Домашние животные",
    "rules.pets.i1":
      "Собаки и кошки приветствуются — пожалуйста, сообщите заранее при бронировании",
    "rules.pets.i2": "На территории комплекса питомцы должны быть на поводке",
    "rules.pets.i3": "Уборка за питомцами — ответственность хозяина",
    "rules.alcohol.title": "Алкоголь",
    "rules.alcohol.i1":
      "Употребление алкоголя разрешено в умеренных количествах",
    "rules.alcohol.i2":
      "Запрещено распитие алкоголя в местах общего пользования в ночное время",
    "rules.alcohol.i3":
      "Администрация вправе попросить чрезмерно шумных гостей покинуть территорию без возврата оплаты",
    "rules.cancel.title": "Отмена и возврат",
    "rules.cancel.i1":
      "Отмена бронирования за 5 и более дней до заезда — полный возврат",
    "rules.cancel.i2": "Отмена за 2–4 дня — возврат 50% стоимости",
    "rules.cancel.i3":
      "Отмена менее чем за 2 суток или неявка — оплата не возвращается",
    "rules.contact.title": "Остались вопросы?",
    "rules.contact.text":
      "Мы всегда готовы ответить на любые вопросы и помочь сделать ваш отдых максимально комфортным",
    "rules.back": "На главную",
    // Gallery
    "gallery.label": "Галерея",
    "gallery.title": "Красота Лесной поляны",
    // Reviews
    "reviews.label": "Отзывы гостей",
    "reviews.title": "Что говорят наши гости",
    // Footer
    "footer.slogan": "«Отдых в гармонии с природой»",
    "footer.address_label": "Адрес",
    "footer.address": "Могилевская область, г. Осиповичи",
    "footer.email": "lespolyana@mail.com",
    "footer.phone": "+375 44 123 45 67",
    "footer.nav_title": "Навигация",
    "footer.contacts_title": "Контакты",
    "footer.rights": "Все права защищены.",
    // Map section
    "map.label": "Как нас найти",
    "map.title": "Мы на карте",
    "map.subtitle":
      "Загородный комплекс расположена в Могилевской области вблизи Осиповичей — легко добраться на машине или поезде",
    "map.contacts_title": "Контакты и адрес",
    "map.address_label": "Адрес",
    "map.address": "Могилевская область, г. Осиповичи",
    "map.phone_label": "Телефон",
    "map.phone": "+375 44 123 45 67",
    "map.email_label": "Электронная почта",
    "map.email": "lespolyana@mail.com",
    "map.hours_label": "Режим работы",
    "map.hours": "Круглосуточно, без выходных",
    "map.route_title": "Как добраться",
    "map.route_car":
      "На автомобиле: 95 км от центра Минска по трассе М5, затем по указателям на Осиповичи",
    "map.route_train":
      "На поезде: прямые рейсы Минск – Осиповичи, далее такси 10–15 мин.",
    "map.open_btn": "Открыть в Google Maps",
  },
  en: {
    // Header
    "header.contact_label": "Contact us",
    "header.phone": "+375 44 123 45 67",
    // Hero
    "hero.tagline": "Rest in harmony with nature",
    "hero.subtitle": "Agro-estate in the heart of the Belarusian forest",
    "hero.cta": "Book Now",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.events": "Events",
    "nav.gallery": "Gallery",
    "nav.accommodation": "Accommodation",
    "nav.rules": "House Rules",
    // Description
    "desc.title": "Welcome to Lesnaya Polyana",
    "desc.text":
      'Agro-estate "Lesnaya Polyana" is a place where you can escape the hustle of city life, enjoy nature and spend time with loved ones. Cozy cottages, fresh air and tranquility create perfect conditions for rest at any time of year.',
    // Booking
    "booking.title": "Book your stay",
    "booking.checkin": "Check-in date",
    "booking.checkout": "Check-out date",
    "booking.guests": "Number of guests",
    "booking.name": "Your name",
    "booking.email": "Email address",
    "booking.btn": "Book Now",
    "booking.success":
      "Your request has been sent! We will contact you shortly.",
    // About
    "about.label": "About",
    "about.title": "Where nature and comfort meet",
    "about.text1":
      'Agro-estate "Lesnaya Polyana" is located in a picturesque corner of the Mogilev region, near the city of Osipovichi. Surrounded by ancient forests and clean lakes, the estate offers a unique combination of nature recreation and home comfort.',
    "about.text2":
      "We accommodate up to 90 guests at once and offer various accommodation options: cozy hotel-type rooms and separate houses for the whole family.",
    "about.capacity": "Up to 90",
    "about.capacity_label": "Capacity",
    "about.accommodation": "4 options",
    "about.accommodation_label": "Accommodation",
    "about.nature": "360°",
    "about.nature_label": "Nature around",
    "about.rooms": "Hotel rooms",
    "about.house1": "2 single-story houses",
    "about.house2": "1 two-story house",
    // Accommodation page
    "accom.label": "Accommodation options",
    "accom.title": "Choose your perfect retreat",
    "accom.subtitle":
      "From cozy hotel rooms to spacious cottages — find the space that will become your home in nature",
    "accom.filter.all": "All options",
    "accom.filter.hotel": "Rooms",
    "accom.filter.house": "Houses",
    "accom.filter.camping": "Camping",
    "accom.price_from": "from",
    "accom.per_night": "/ night",
    "accom.currency": "BYN",
    "accom.price.weekday": "Weekdays",
    "accom.price.weekend": "Weekends",
    "accom.price.any": "From",
    "accom.price.from_label": "from",
    "accom.guests": "guests",
    "accom.rooms_count": "rooms",
    "accom.book": "Book now",
    "accom.details": "Details",
    "accom.capacity_label": "Capacity",
    "accom.area_label": "Area",
    "accom.badge.popular": "Popular",
    "accom.badge.best": "Best choice",
    "accom.badge.spacious": "Spacious",
    "accom.badge.nature": "In nature",
    "accom.breakfast_badge": "Breakfast included",
    // Rooms
    "accom.r1.title": "Standard Room",
    "accom.r1.type": "Hotel room",
    "accom.r1.guests": "2",
    "accom.r1.area": "22 m²",
    "accom.r1.price": "65",
    "accom.r1.desc":
      "A cozy room with a double bed, all amenities and a view of the pine forest. Perfect for a couple or a business trip.",
    "accom.r1.a1": "Double bed",
    "accom.r1.a2": "Private bathroom",
    "accom.r1.a3": "Wi-Fi",
    "accom.r1.a4": "TV",
    "accom.r1.a5": "Heating",
    "accom.r1.a6": "Breakfast included",
    "accom.r2.title": "Deluxe Room",
    "accom.r2.type": "Hotel room",
    "accom.r2.guests": "2–3",
    "accom.r2.area": "32 m²",
    "accom.r2.price": "90",
    "accom.r2.desc":
      "A spacious premium comfort room with a separate lounge area, panoramic window and a stunning forest view.",
    "accom.r2.a1": "King-size bed",
    "accom.r2.a2": "Bath + shower",
    "accom.r2.a3": "Wi-Fi",
    "accom.r2.a4": "Smart TV",
    "accom.r2.a5": "Mini fridge",
    "accom.r2.a6": "Breakfast included",
    "accom.h1.title": "Single-story house «Beryozka»",
    "accom.h1.type": "Single-story house",
    "accom.h1.guests": "6",
    "accom.h1.area": "85 m²",
    "accom.h1.price": "190",
    "accom.h1.desc":
      "A cozy wooden house with 3 bedrooms, a spacious living room with fireplace and a private veranda. Perfect for a family or group of friends.",
    "accom.h1.a1": "3 bedrooms",
    "accom.h1.a2": "Fireplace",
    "accom.h1.a3": "Full kitchen",
    "accom.h1.a4": "Veranda",
    "accom.h1.a5": "BBQ zone",
    "accom.h1.a6": "Parking",
    "accom.h2.title": "Single-story house «Ryabinka»",
    "accom.h2.type": "Single-story house",
    "accom.h2.guests": "8",
    "accom.h2.area": "110 m²",
    "accom.h2.price": "240",
    "accom.h2.desc":
      "A spacious house with 4 bedrooms and a large open terrace with forest views. Fully equipped for comfortable long stays.",
    "accom.h2.a1": "4 bedrooms",
    "accom.h2.a2": "Forest view terrace",
    "accom.h2.a3": "Full kitchen",
    "accom.h2.a4": "Fireplace",
    "accom.h2.a5": "BBQ zone",
    "accom.h2.a6": "Children's playground",
    "accom.h3.title": "Two-story house «Usadba»",
    "accom.h3.type": "Two-story house",
    "accom.h3.guests": "20",
    "accom.h3.area": "240 m²",
    "accom.h3.price": "480",
    "accom.h3.desc":
      "Our flagship two-story house for 20 guests with a banquet hall, professional kitchen and two bathrooms. Perfect for weddings and corporate events.",
    "accom.h3.a1": "6 bedrooms",
    "accom.h3.a2": "Banquet hall",
    "accom.h3.a3": "Prof. kitchen",
    "accom.h3.a4": "2 bathrooms",
    "accom.h3.a5": "Sauna",
    "accom.h3.a6": "Large terrace",
    "accom.c1.title": "Camping «Under the Stars»",
    "accom.c1.type": "Camping / Glamping",
    "accom.c1.guests": "2–4",
    "accom.c1.area": "20 m²",
    "accom.c1.price": "45",
    "accom.c1.desc":
      "Tent spots and glamping shelters right in the forest. Fall asleep to the sound of pine trees and birdsong — with access to showers, facilities and the BBQ area.",
    "accom.c1.a1": "Sleeping spots",
    "accom.c1.a2": "Shower access",
    "accom.c1.a3": "BBQ area",
    "accom.c1.a4": "Wi-Fi",
    "accom.c1.a5": "Campfire zone",
    "accom.c1.a6": "Parking",
    // Camping page
    "campingpage.label": "Nature retreat",
    "campingpage.title": "Camping «Under the Stars»",
    "campingpage.subtitle":
      "Tent spots and glamping shelters right in the estate's pine forest — with full access to all facilities",
    "campingpage.breadcrumb": "Camping",
    "campingpage.map.label": "Site map",
    "campingpage.map.title": "Camping spot layout",
    "campingpage.map.desc":
      "The campsite has 6 tent spots and 2 glamping shelters. All spots come with a table, bench and 220V power outlet.",
    "campingpage.map.spot": "Spot",
    "campingpage.map.glamping": "Glamping",
    "campingpage.map.fire": "Fire zone",
    "campingpage.map.shower": "Shower & WC",
    "campingpage.map.parking": "Parking",
    "campingpage.map.estate": "Estate",
    "campingpage.map.entry": "Entrance",
    "campingpage.map.forest": "Forest",
    "campingpage.map.legend": "Legend",
    "campingpage.checkin": "Check-in: from 14:00",
    "campingpage.checkout": "Check-out: by 12:00",
    "campingpage.capacity": "6 tent spots",
    "campingpage.glamping_count": "2 glamping shelters",
    "campingpage.pack.label": "What to bring",
    "campingpage.pack.title": "Packing list",
    "campingpage.pack.desc":
      "We've prepared a handy checklist — pack everything you need for maximum comfort in the wild",
    "campingpage.pack.cat1": "Sleeping",
    "campingpage.pack.cat2": "Clothes & footwear",
    "campingpage.pack.cat3": "Hygiene",
    "campingpage.pack.cat4": "Gear",
    "campingpage.pack.cat5": "Documents",
    "campingpage.pack.s1": "Sleeping bag",
    "campingpage.pack.s2": "Sleeping mat or pad",
    "campingpage.pack.s3": "Pillow",
    "campingpage.pack.s4": "Warm blanket",
    "campingpage.pack.c1": "Rain jacket or windbreaker",
    "campingpage.pack.c2": "Warm sweater",
    "campingpage.pack.c3": "Comfortable forest shoes",
    "campingpage.pack.c4": "Change of clothes",
    "campingpage.pack.h1": "Towel",
    "campingpage.pack.h2": "Soap and shampoo",
    "campingpage.pack.h3": "Toothbrush and toothpaste",
    "campingpage.pack.h4": "Toilet paper",
    "campingpage.pack.g1": "Flashlight or headlamp",
    "campingpage.pack.g2": "Insect repellent",
    "campingpage.pack.g3": "Sunscreen",
    "campingpage.pack.g4": "First aid kit",
    "campingpage.pack.d1": "Passport or ID",
    "campingpage.pack.d2": "Booking confirmation",
    "campingpage.rules.label": "Camping rules",
    "campingpage.rules.title": "Rules & conditions",
    "campingpage.rules.desc":
      "Following the rules helps all guests enjoy nature comfortably and safely",
    "campingpage.rules.r1.title": "Quiet hours 23:00 – 8:00",
    "campingpage.rules.r1.desc":
      "Please observe quiet hours at night — respect other guests' rest",
    "campingpage.rules.r2.title": "Fires in designated areas only",
    "campingpage.rules.r2.desc":
      "Open fires are only allowed in designated fire zones; independent fires in the forest are prohibited",
    "campingpage.rules.r3.title": "Keep it clean",
    "campingpage.rules.r3.desc":
      "Garbage bags are issued at check-in; containers are located at the campsite entrance",
    "campingpage.rules.r4.title": "Pets on a leash",
    "campingpage.rules.r4.desc":
      "Dogs and other pets are welcome, but must be on a leash in shared areas",
    "campingpage.rules.r5.title": "Alcohol in moderation",
    "campingpage.rules.r5.desc":
      "Please avoid disturbing other guests — loud parties are only possible in separate gazebos",
    "campingpage.rules.r6.title": "Respect nature",
    "campingpage.rules.r6.desc":
      "Do not break branches or pick protected plants — leave the forest as beautiful as you found it",
    "campingpage.cta.title": "Ready for an adventure?",
    "campingpage.cta.text":
      "Book your camping spot right now — spaces are limited",
    "campingpage.cta.btn": "Book a spot",
    "campingpage.cta.btn2": "Contact us",
    "campingpage.price_from": "from 45 BYN / night",
    "campingpage.includes": "Breakfast included",
    "campingpage.back": "Back to accommodation",
    // CTA section
    "accom.cta.title": "Can't decide?",
    "accom.cta.text":
      "Contact us and we'll help you choose the best option for your needs and budget",
    "accom.cta.btn": "Call us",
    "accom.cta.btn2": "Write on Telegram",
    // Services
    "services.label": "Services",
    "services.title": "Everything for your rest",
    "services.bath.title": "Sauna",
    "services.bath.desc":
      "Traditional Russian wood-fired sauna with plunge pool and all the classic steam bath essentials",
    "services.fishing.title": "Fishing",
    "services.fishing.desc":
      "Fish in scenic water bodies surrounded by pristine nature",
    "services.bonfire.title": "BBQ Area",
    "services.bonfire.desc":
      "Barbecue and picnic areas with gazebos, grills and complimentary firewood",
    "services.hiking.title": "Forest walks",
    "services.hiking.desc":
      "Scenic hiking trails through the forest with a guide or independently",
    "services.children.title": "Playground",
    "services.children.desc":
      "Safe playground for children with swings and slides",
    "services.parking.title": "Parking",
    "services.parking.desc": "Free secure parking for all estate guests",
    "services.wifi.title": "Wi-Fi",
    "services.wifi.desc": "High-speed internet throughout the estate grounds",
    "services.animals.title": "Farm animals",
    "services.animals.desc":
      "Rabbits, goats and birds — meet rural life with children and adults",
    "services.dogs.title": "Pet Friendly",
    "services.dogs.desc":
      "Bring your furry friend! Dogs are welcome throughout the estate — dedicated walking areas and a safe spacious yard",
    "services.camping.title": "Camping",
    "services.camping.desc":
      "Glamping and tent spots right in the forest — cozy nights under the stars with access to all estate amenities",
    "services.breakfast.title": "Breakfast included",
    "services.breakfast.desc":
      "Home-cooked breakfast is included for all guests — fresh pastries, eggs, dairy and seasonal treats every morning",
    "about.dogfriendly": "Pet Friendly — pets are welcome",
    "about.camping": "Camping & glamping in nature",
    "about.breakfast": "Breakfast included for all guests",
    // Events
    "events.label": "Events",
    "events.title": "Unforgettable occasions",
    "events.wedding.title": "Weddings",
    "events.wedding.desc":
      "A romantic wedding ceremony and celebration surrounded by nature. Accommodates up to 90 guests.",
    "events.corporate.title": "Corporate events",
    "events.corporate.desc":
      "Team building and corporate recreation in a unique natural setting away from the city.",
    "events.birthday.title": "Birthdays",
    "events.birthday.desc":
      "Unforgettable celebrations outdoors with barbecue, sauna and all amenities.",
    "events.prom.title": "Prom nights",
    "events.prom.desc":
      "An unforgettable end-of-school celebration in nature: banquet, dancing, fun and a festive programme for graduates.",
    "events.details": "Learn more",
    // Events page
    "eventspage.label": "Events",
    "eventspage.title": "Host an unforgettable event",
    "eventspage.subtitle":
      'Agro-estate "Lesnaya Polyana" — the perfect setting for any celebration surrounded by nature',
    "eventspage.back": "Back to home",
    "eventspage.cta.title": "Ready to discuss your event?",
    "eventspage.cta.text":
      "Contact us and we will find the perfect format for your occasion",
    "eventspage.cta.btn": "Call us",
    "eventspage.cta.btn2": "Write on Telegram",
    "eventspage.booking.btn": "Book a date",
    "eventspage.capacity": "Capacity",
    "eventspage.season": "Season",
    "eventspage.season.all": "Year-round",
    "eventspage.season.summer": "Summer / Warm season",
    "eventspage.duration": "Duration",
    "eventspage.includes": "What's included",
    "eventspage.wedding.title": "Weddings",
    "eventspage.wedding.tagline":
      "A romantic celebration in the heart of the pine forest",
    "eventspage.wedding.desc1":
      'Agro-estate "Lesnaya Polyana" creates a magical atmosphere for your wedding day. The picturesque nature, seclusion and warmth of the place make it ideal for those dreaming of an intimate wedding far from city hustle.',
    "eventspage.wedding.desc2":
      'We can host up to 90 guests. The two-story house "Usadba" with its banquet hall, professional kitchen and large terrace provides ideal conditions for the celebration. The ceremony can take place outdoors under a forest canopy or in a cozy hall.',
    "eventspage.wedding.desc3":
      "We cooperate with trusted florists, photographers and catering services — and can help with full event planning upon request. Guests can stay overnight in our houses and rooms.",
    "eventspage.wedding.cap": "up to 90 guests",
    "eventspage.wedding.dur": "1–3 days",
    "eventspage.wedding.i1": "Banquet hall",
    "eventspage.wedding.i2": "Large terrace",
    "eventspage.wedding.i3": "Overnight stays",
    "eventspage.wedding.i4": "BBQ zone",
    "eventspage.wedding.i5": "Sauna",
    "eventspage.wedding.i6": "Breakfast included",
    "eventspage.corporate.title": "Corporate events",
    "eventspage.corporate.tagline":
      "Team building and group recreation in nature",
    "eventspage.corporate.desc1":
      'A change of scenery, fresh air and team activities — the best way to unite a team. "Lesnaya Polyana" offers a unique space for corporate recreation far from office walls.',
    "eventspage.corporate.desc2":
      "For corporate events we offer: conference areas, sports grounds, sauna, fishing, forest walks and BBQ zones. You can organise quests, a picnic or an evening by the campfire with live music — whatever you wish.",
    "eventspage.corporate.desc3":
      "The entire estate can be rented exclusively for large corporate events. We help with catering, transport and event programming.",
    "eventspage.corporate.cap": "up to 90 people",
    "eventspage.corporate.dur": "1–2 days",
    "eventspage.corporate.i1": "Meeting & rest areas",
    "eventspage.corporate.i2": "Sauna",
    "eventspage.corporate.i3": "Fishing",
    "eventspage.corporate.i4": "Forest walks",
    "eventspage.corporate.i5": "BBQ zone",
    "eventspage.corporate.i6": "Breakfast included",
    "eventspage.birthday.title": "Birthdays",
    "eventspage.birthday.tagline":
      "An outdoor celebration you will remember forever",
    "eventspage.birthday.desc1":
      'A birthday at "Lesnaya Polyana" is a completely different format. No restaurant halls or city noise — just the forest, fresh air, a campfire and the people closest to you.',
    "eventspage.birthday.desc2":
      "For the birthday person and guests we offer: sauna, BBQ area, children's playground, fishing and forest walks. You can organise a delivery cake, decorate the gazebo and create a themed programme.",
    "eventspage.birthday.desc3":
      "Groups from 5 to 50 people will feel right at home. Cozy houses allow guests to stay overnight and continue the celebration until morning.",
    "eventspage.birthday.cap": "5 to 50 guests",
    "eventspage.birthday.dur": "1–2 days",
    "eventspage.birthday.i1": "BBQ & barbecue area",
    "eventspage.birthday.i2": "Sauna",
    "eventspage.birthday.i3": "Gazebo decoration",
    "eventspage.birthday.i4": "Children's playground",
    "eventspage.birthday.i5": "Fishing",
    "eventspage.birthday.i6": "Breakfast included",
    // Prom
    "eventspage.prom.title": "Prom nights",
    "eventspage.prom.tagline":
      "A bright farewell to school years surrounded by nature",
    "eventspage.prom.desc1":
      'A prom night is a special celebration. "Lesnaya Polyana" offers a unique prom format — away from noisy restaurants, in fresh air, surrounded by forest and a starry sky.',
    "eventspage.prom.desc2":
      'The banquet hall of the "Usadba" house accommodates up to 90 people, and the large terrace is perfect for a dance floor and a photo zone with garlands and fresh flowers. The fairy lights create an unforgettable atmosphere.',
    "eventspage.prom.desc3":
      "We can help with organisation: a delivery cake, entertainment, photographer, catering and fireworks. Guests can stay overnight in our houses.",
    "eventspage.prom.cap": "up to 90 people",
    "eventspage.prom.dur": "1 day",
    "eventspage.prom.i1": "Banquet hall",
    "eventspage.prom.i2": "Dance terrace",
    "eventspage.prom.i3": "Photo zone",
    "eventspage.prom.i4": "Overnight stays",
    "eventspage.prom.i5": "BBQ zone",
    "eventspage.prom.i6": "Breakfast included",
    // Rules page
    "rules.label": "Document",
    "rules.title": "House Rules",
    "rules.subtitle":
      "Lesnaya Polyana country estate — please get acquainted with the house rules before arrival, so your stay is comfortable for all guests",
    "rules.intro":
      "Following the rules helps us maintain a high standard of rest and ensure the safety of all guests. If you have any questions — we are always here.",
    "rules.checkin.title": "Check-in & Check-out",
    "rules.checkin.i1": "Check-in: from 14:00, check-out: by 12:00",
    "rules.checkin.i2":
      "Early check-in or late check-out is available by prior arrangement and subject to availability — additional charge applies",
    "rules.checkin.i3": "A valid ID is required at check-in",
    "rules.checkin.i4":
      "Payment is made on the day of arrival — cash or bank transfer",
    "rules.guests.title": "Number of guests",
    "rules.guests.i1":
      "Only guests indicated at the time of booking are permitted to stay",
    "rules.guests.i2":
      "Additional visitors (non-staying guests) must be agreed in advance",
    "rules.guests.i3": "Capacity of each unit must not be exceeded",
    "rules.guests.i4": "Children under 5 stay free when using existing bedding",
    "rules.quiet.title": "Quiet hours",
    "rules.quiet.i1":
      "Quiet hours from 23:00 to 8:00 — music, loud conversations and noise are not permitted",
    "rules.quiet.i2":
      "Please respect the peace of neighbouring guests at all times",
    "rules.quiet.i3": "Loud music outdoors is permitted until 22:00",
    "rules.fire.title": "BBQ & Campfire",
    "rules.fire.i1":
      "Fires are only permitted in designated BBQ zones and campfire areas",
    "rules.fire.i2":
      "Fires in the forest, near gazebos or buildings are strictly prohibited",
    "rules.fire.i3":
      "Firewood is provided by the estate; self-collection in the forest is not allowed",
    "rules.fire.i4":
      "After use, embers must be fully extinguished and the area tidied",
    "rules.property.title": "Property",
    "rules.property.i1":
      "Guests are financially responsible for any damage to estate property",
    "rules.property.i2":
      "Moving furniture and equipment without permission from administration is not permitted",
    "rules.property.i3":
      "Smoking is permitted only in designated outdoor areas",
    "rules.property.i4":
      "Smoking inside houses, rooms and gazebos is strictly prohibited",
    "rules.nature.title": "Ecology & cleanliness",
    "rules.nature.i1":
      "Rubbish must be sorted and placed in the bins located at the site entrance",
    "rules.nature.i2":
      "Breaking tree branches, picking flowers and protected plants is not permitted",
    "rules.nature.i3":
      "Littering in the forest or in bodies of water is prohibited",
    "rules.nature.i4":
      "Please treat nature with care — leave the forest as beautiful as you found it for future guests",
    "rules.pets.title": "Pets",
    "rules.pets.i1":
      "Dogs and cats are welcome — please let us know at the time of booking",
    "rules.pets.i2":
      "Pets must be kept on a leash throughout the estate grounds",
    "rules.pets.i3":
      "Cleaning up after pets is the responsibility of the owner",
    "rules.alcohol.title": "Alcohol",
    "rules.alcohol.i1":
      "Alcohol consumption is permitted in moderate quantities",
    "rules.alcohol.i2":
      "Drinking alcohol in communal areas during quiet hours is not permitted",
    "rules.alcohol.i3":
      "Administration reserves the right to ask excessively disruptive guests to leave without refund",
    "rules.cancel.title": "Cancellation policy",
    "rules.cancel.i1": "Cancellation 5+ days before arrival — full refund",
    "rules.cancel.i2": "Cancellation 2-4 days before arrival — 50% refund",
    "rules.cancel.i3":
      "Cancellation less than 2 days before arrival or no-show — no refund",
    "rules.contact.title": "Still have questions?",
    "rules.contact.text":
      "We are always happy to answer any questions and help make your stay as comfortable as possible",
    "rules.back": "Back to home",
    // Gallery
    "gallery.label": "Gallery",
    "gallery.title": "The beauty of Lesnaya Polyana",
    // Reviews
    "reviews.label": "Guest Reviews",
    "reviews.title": "What our guests say",
    // Footer
    "footer.slogan": '"Rest in harmony with nature"',
    "footer.address_label": "Address",
    "footer.address": "Mogilev region, Osipovichi",
    "footer.email": "lespolyana@mail.com",
    "footer.phone": "+375 44 123 45 67",
    "footer.nav_title": "Navigation",
    "footer.contacts_title": "Contacts",
    "footer.rights": "All rights reserved.",
    // Map section
    "map.label": "How to find us",
    "map.title": "Find us on the map",
    "map.subtitle":
      "The agro-estate is located in the Mogilev region near Osipovichi — easy to reach by car or train",
    "map.contacts_title": "Contacts & address",
    "map.address_label": "Address",
    "map.address": "Mogilev region, Osipovichi",
    "map.phone_label": "Phone",
    "map.phone": "+375 44 123 45 67",
    "map.email_label": "Email",
    "map.email": "lespolyana@mail.com",
    "map.hours_label": "Working hours",
    "map.hours": "24/7, no days off",
    "map.route_title": "How to get here",
    "map.route_car":
      "By car: 95 km from center Minsk via M5 highway, then follow signs to Osipovichi",
    "map.route_train":
      "By train: direct trains Minsk – Osipovichi, then taxi 10–15 min.",
    "map.open_btn": "Open in Google Maps",
  },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "ru",
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>("ru");

  const t = (key: string): string => translations[lang][key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
