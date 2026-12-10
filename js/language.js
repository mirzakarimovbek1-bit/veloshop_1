(function () {
  'use strict';
  const T = {
    uz: {
      cur: `so'm`, nav_home: 'Bosh sahifa', nav_bikes: 'Velosipedlar', nav_cats: 'Kategoriyalar', nav_sale: 'Chegirmalar', nav_about: 'Biz haqimizda', nav_contact: 'Aloqa',
      search_ph: 'Nomi yoki brend bo‘yicha qidirish…', register: 'Ro‘yxatdan o‘tish', login: 'Kirish', logout: 'Chiqish', hello: 'Salom',
      shop: 'Xarid qilish', hero1_t: 'Yangi 2026 kolleksiyasi', hero1_s: 'Shosse, gravel va poyga velosipedlari', hero2_t: 'Chegirmalar 30% gacha', hero2_s: 'Tog‘ va shahar velosipedlariga maxsus narxlar', hero3_t: 'Elektr velosipedlar', hero3_s: 'Mashhur brendlar — Haibike, Riese, Stromer',
      sec_cats: 'Kategoriyalar', sec_catalog: 'Velosipedlar katalogi', sec_best: 'Eng ko‘p sotiladiganlar', sec_new: 'Yangi kelganlar', sec_sale: 'Chegirmalar', sec_brands: 'Mashhur brendlar', sec_reviews: 'Mijozlar fikrlari', sec_delivery: 'Yetkazib berish', sec_about: 'Biz haqimizda', sec_faq: 'Ko‘p so‘raladigan savollar', sec_contact: 'Aloqa',
      all: 'Barchasi', sort_def: 'Saralash', sort_asc: 'Arzonidan qimmatiga', sort_desc: 'Qimmatidan arzoniga', sort_pop: 'Eng ko‘p sotilgan', sort_new: 'Yangi mahsulotlar', sort_sale: 'Chegirmadagilar',
      add: 'Savatchaga', details: 'Batafsil', order: 'Buyurtma berish', stock_n: 'Omborda: {n} dona', out: 'Omborda yo‘q', frame: 'Ramka', wheel: 'G‘ildirak', speeds: 'Tezlik', type: 'Turi', brand: 'Brend', model: 'Model',
      fr_Aluminum: 'Alyuminiy', fr_Carbon: 'Karbon', fr_Steel: 'Po‘lat', fr_Chromoly: 'Xromoli', more: 'Yana ko‘rsatish', nothing: 'Hech narsa topilmadi', found: 'Topildi: {n}',
      cart: 'Savatcha', cart_title: 'Savatcha', cart_empty: 'Savatchangiz bo‘sh', total: 'Jami', clear: 'Tozalash', checkout: 'Buyurtmani rasmiylashtirish', added: 'Savatchaga qo‘shildi', added_no: 'Bu mahsulot omborda yo‘q',
      f_name: 'Ism va familiya', f_phone: 'Telefon raqami', f_addr: 'Yetkazib berish manzili', f_comment: 'Qo‘shimcha izoh', confirm: 'Buyurtmani tasdiqlash', order_title: 'Buyurtma berish', qty: 'Soni',
      ok_order: 'Buyurtma muvaffaqiyatli yuborildi! Tez orada siz bilan bog‘lanamiz.', err_fill: 'Barcha maydonlarni to‘g‘ri to‘ldiring', err_phone: 'Telefon raqami noto‘g‘ri (+998 XX XXX XX XX)', err_net: 'Tarmoq xatosi. Qayta urinib ko‘ring', err_rate: 'Juda ko‘p so‘rov. Birozdan so‘ng urinib ko‘ring', err_srv: 'Server xatosi. Keyinroq urinib ko‘ring',
      reg_title: 'Ro‘yxatdan o‘tish', login_title: 'Kirish', first: 'Ism', last: 'Familiya', email: 'Email', pass: 'Parol', pass2: 'Parolni tasdiqlang', err_email: 'Email noto‘g‘ri', err_pass: 'Parol kamida 6 belgi bo‘lsin', err_match: 'Parollar mos emas', err_exists: 'Bu email allaqachon ro‘yxatdan o‘tgan', err_cred: 'Email yoki parol noto‘g‘ri', ok_reg: 'Muvaffaqiyatli ro‘yxatdan o‘tdingiz', ok_login: 'Xush kelibsiz!', bye: 'Tizimdan chiqdingiz',
      delivery: 'Toshkent bo‘ylab 1 kun ichida, O‘zbekiston bo‘ylab 2–5 kun ichida yetkazamiz. Har bir velosiped yig‘ilgan va sozlangan holda beriladi. 5 000 000 so‘mdan yuqori buyurtmalarda yetkazish bepul.',
      about: 'VELOSHOP — velosiped ishqibozlari uchun yaratilgan do‘kon. Biz mashhur brendlarning tog‘, shosse, elektr va bolalar velosipedlarini taklif qilamiz, kafolat va servis xizmatini ta’minlaymiz.',
      contact_t: 'Savollaringiz bormi? Biz bilan bog‘laning:', rights: 'Barcha huquqlar himoyalangan.',
      q1: 'Buyurtma qanday beriladi?', a1: 'Velosipedni savatchaga qo‘shing, “Buyurtmani rasmiylashtirish” tugmasini bosing va formani to‘ldiring. Operator siz bilan bog‘lanadi.', q2: 'Kafolat bormi?', a2: 'Ha, har bir velosipedga 12 oygacha rasmiy kafolat beriladi.', q3: 'To‘lov qanday amalga oshiriladi?', a3: 'Naqd, karta orqali yoki yetkazib berilganda to‘lash mumkin.',
      r1: 'Velosiped a’lo darajada keldi, yig‘ilgan va sozlangan. Rahmat!', r2: 'Narxlar hamyonbop, yetkazib berish juda tez bo‘ldi.', r3: 'Elektr velosipedni tanlashda yaxshi maslahat berishdi.',
      cat_mtb: 'Tog‘ velosipedlari', cat_road: 'Shosse velosipedlari', cat_bmx: 'BMX', cat_ebike: 'Elektr velosipedlar', cat_city: 'Shahar velosipedlari', cat_kids: 'Bolalar velosipedlari', cat_folding: 'Buklanadigan', cat_hybrid: 'Hybrid', cat_gravel: 'Gravel', cat_racing: 'Professional poyga', cat_fat: 'Fat Bike', cat_touring: 'Touring',
      d_mtb: 'Bo‘lak yo‘llar va tog‘ yo‘llari uchun mustahkam velosiped.', d_road: 'Asfaltda yuqori tezlik va yengillik.', d_bmx: 'Trik va rampa uchun kuchli BMX.', d_ebike: 'Motor yordami bilan oson va uzoq safarlar.', d_city: 'Kundalik shahar yo‘llari uchun qulay.', d_kids: 'Bolalar uchun xavfsiz va yengil.', d_folding: 'Buklanadi — saqlash va tashish oson.', d_hybrid: 'Shahar va tabiat uchun universal.', d_gravel: 'Asfalt va shag‘al yo‘llar uchun.', d_racing: 'Musobaqalar uchun aerodinamik velosiped.', d_fat: 'Qum va qor uchun keng shinalar.', d_touring: 'Uzoq sayohatlar uchun ishonchli.'
    },
    en: {
      cur: 'UZS', nav_home: 'Home', nav_bikes: 'Bikes', nav_cats: 'Categories', nav_sale: 'Deals', nav_about: 'About', nav_contact: 'Contact',
      search_ph: 'Search by name or brand…', register: 'Sign up', login: 'Log in', logout: 'Log out', hello: 'Hi',
      shop: 'Shop now', hero1_t: 'New 2026 collection', hero1_s: 'Road, gravel and racing bikes', hero2_t: 'Up to 30% off', hero2_s: 'Special prices on mountain and city bikes', hero3_t: 'Electric bikes', hero3_s: 'Top brands — Haibike, Riese, Stromer',
      sec_cats: 'Categories', sec_catalog: 'Bike catalog', sec_best: 'Best sellers', sec_new: 'New arrivals', sec_sale: 'Deals', sec_brands: 'Popular brands', sec_reviews: 'Customer reviews', sec_delivery: 'Delivery', sec_about: 'About us', sec_faq: 'FAQ', sec_contact: 'Contact',
      all: 'All', sort_def: 'Sort by', sort_asc: 'Price: low to high', sort_desc: 'Price: high to low', sort_pop: 'Best selling', sort_new: 'New arrivals', sort_sale: 'On sale',
      add: 'Add to cart', details: 'Details', order: 'Order now', stock_n: 'In stock: {n}', out: 'Out of stock', frame: 'Frame', wheel: 'Wheel', speeds: 'Speeds', type: 'Type', brand: 'Brand', model: 'Model',
      fr_Aluminum: 'Aluminum', fr_Carbon: 'Carbon', fr_Steel: 'Steel', fr_Chromoly: 'Chromoly', more: 'Show more', nothing: 'Nothing found', found: 'Found: {n}',
      cart: 'Cart', cart_title: 'Shopping cart', cart_empty: 'Your cart is empty', total: 'Total', clear: 'Clear', checkout: 'Checkout', added: 'Added to cart', added_no: 'This item is out of stock',
      f_name: 'Full name', f_phone: 'Phone number', f_addr: 'Delivery address', f_comment: 'Additional comment', confirm: 'Confirm order', order_title: 'Place order', qty: 'Qty',
      ok_order: 'Order sent successfully! We will contact you soon.', err_fill: 'Please fill in all fields correctly', err_phone: 'Invalid phone number (+998 XX XXX XX XX)', err_net: 'Network error. Please try again', err_rate: 'Too many requests. Try again later', err_srv: 'Server error. Try again later',
      reg_title: 'Sign up', login_title: 'Log in', first: 'First name', last: 'Last name', email: 'Email', pass: 'Password', pass2: 'Confirm password', err_email: 'Invalid email', err_pass: 'Password must be at least 6 characters', err_match: 'Passwords do not match', err_exists: 'This email is already registered', err_cred: 'Wrong email or password', ok_reg: 'Registration successful', ok_login: 'Welcome back!', bye: 'You have logged out',
      delivery: 'We deliver within Tashkent in 1 day and across Uzbekistan in 2–5 days. Every bike arrives assembled and tuned. Free delivery on orders over 5,000,000 UZS.',
      about: 'VELOSHOP is a store built for cycling enthusiasts. We offer mountain, road, electric and kids bikes from popular brands, with warranty and service.',
      contact_t: 'Have questions? Get in touch:', rights: 'All rights reserved.',
      q1: 'How do I place an order?', a1: 'Add a bike to the cart, press “Checkout” and fill in the form. An operator will contact you.', q2: 'Is there a warranty?', a2: 'Yes, every bike comes with an official warranty of up to 12 months.', q3: 'How can I pay?', a3: 'Cash, card, or on delivery.',
      r1: 'The bike arrived in perfect condition, assembled and tuned. Thanks!', r2: 'Fair prices and very fast delivery.', r3: 'Great advice when choosing an electric bike.',
      cat_mtb: 'Mountain Bike', cat_road: 'Road Bike', cat_bmx: 'BMX', cat_ebike: 'Electric Bike', cat_city: 'City Bike', cat_kids: 'Kids Bike', cat_folding: 'Folding Bike', cat_hybrid: 'Hybrid Bike', cat_gravel: 'Gravel Bike', cat_racing: 'Professional Racing', cat_fat: 'Fat Bike', cat_touring: 'Touring Bike',
      d_mtb: 'A tough bike for trails and mountain tracks.', d_road: 'Speed and lightness on asphalt.', d_bmx: 'Strong BMX for tricks and ramps.', d_ebike: 'Motor assist for easy, long rides.', d_city: 'Comfortable for everyday city riding.', d_kids: 'Safe and light for children.', d_folding: 'Folds for easy storage and transport.', d_hybrid: 'Versatile for city and countryside.', d_gravel: 'For asphalt and gravel roads.', d_racing: 'Aerodynamic bike built for racing.', d_fat: 'Wide tires for sand and snow.', d_touring: 'Reliable for long journeys.'
    },
    ru: {
      cur: 'сум', nav_home: 'Главная', nav_bikes: 'Велосипеды', nav_cats: 'Категории', nav_sale: 'Скидки', nav_about: 'О нас', nav_contact: 'Контакты',
      search_ph: 'Поиск по названию или бренду…', register: 'Регистрация', login: 'Войти', logout: 'Выйти', hello: 'Привет',
      shop: 'Купить', hero1_t: 'Новая коллекция 2026', hero1_s: 'Шоссейные, гравийные и гоночные велосипеды', hero2_t: 'Скидки до 30%', hero2_s: 'Специальные цены на горные и городские велосипеды', hero3_t: 'Электровелосипеды', hero3_s: 'Популярные бренды — Haibike, Riese, Stromer',
      sec_cats: 'Категории', sec_catalog: 'Каталог велосипедов', sec_best: 'Хиты продаж', sec_new: 'Новинки', sec_sale: 'Скидки', sec_brands: 'Популярные бренды', sec_reviews: 'Отзывы клиентов', sec_delivery: 'Доставка', sec_about: 'О нас', sec_faq: 'Частые вопросы', sec_contact: 'Контакты',
      all: 'Все', sort_def: 'Сортировка', sort_asc: 'Сначала дешевле', sort_desc: 'Сначала дороже', sort_pop: 'Самые продаваемые', sort_new: 'Новинки', sort_sale: 'Со скидкой',
      add: 'В корзину', details: 'Подробнее', order: 'Заказать', stock_n: 'В наличии: {n} шт.', out: 'Нет в наличии', frame: 'Рама', wheel: 'Колесо', speeds: 'Скорости', type: 'Тип', brand: 'Бренд', model: 'Модель',
      fr_Aluminum: 'Алюминий', fr_Carbon: 'Карбон', fr_Steel: 'Сталь', fr_Chromoly: 'Хромоли', more: 'Показать ещё', nothing: 'Ничего не найдено', found: 'Найдено: {n}',
      cart: 'Корзина', cart_title: 'Корзина', cart_empty: 'Корзина пуста', total: 'Итого', clear: 'Очистить', checkout: 'Оформить заказ', added: 'Добавлено в корзину', added_no: 'Товара нет в наличии',
      f_name: 'Имя и фамилия', f_phone: 'Номер телефона', f_addr: 'Адрес доставки', f_comment: 'Комментарий', confirm: 'Подтвердить заказ', order_title: 'Оформление заказа', qty: 'Кол-во',
      ok_order: 'Заказ успешно отправлен! Мы скоро свяжемся с вами.', err_fill: 'Заполните все поля правильно', err_phone: 'Неверный номер телефона (+998 XX XXX XX XX)', err_net: 'Ошибка сети. Попробуйте снова', err_rate: 'Слишком много запросов. Попробуйте позже', err_srv: 'Ошибка сервера. Попробуйте позже',
      reg_title: 'Регистрация', login_title: 'Вход', first: 'Имя', last: 'Фамилия', email: 'Email', pass: 'Пароль', pass2: 'Подтвердите пароль', err_email: 'Неверный email', err_pass: 'Пароль должен быть не короче 6 символов', err_match: 'Пароли не совпадают', err_exists: 'Этот email уже зарегистрирован', err_cred: 'Неверный email или пароль', ok_reg: 'Регистрация прошла успешно', ok_login: 'Добро пожаловать!', bye: 'Вы вышли из аккаунта',
      delivery: 'Доставляем по Ташкенту за 1 день, по Узбекистану за 2–5 дней. Каждый велосипед приходит собранным и настроенным. Бесплатная доставка от 5 000 000 сум.',
      about: 'VELOSHOP — магазин для любителей велоспорта. Мы предлагаем горные, шоссейные, электрические и детские велосипеды известных брендов с гарантией и сервисом.',
      contact_t: 'Есть вопросы? Свяжитесь с нами:', rights: 'Все права защищены.',
      q1: 'Как оформить заказ?', a1: 'Добавьте велосипед в корзину, нажмите «Оформить заказ» и заполните форму. Оператор свяжется с вами.', q2: 'Есть ли гарантия?', a2: 'Да, на каждый велосипед действует официальная гарантия до 12 месяцев.', q3: 'Как оплатить?', a3: 'Наличными, картой или при получении.',
      r1: 'Велосипед пришёл в отличном состоянии, собранный и настроенный. Спасибо!', r2: 'Приятные цены и очень быстрая доставка.', r3: 'Отлично проконсультировали при выборе электровелосипеда.',
      cat_mtb: 'Горные велосипеды', cat_road: 'Шоссейные велосипеды', cat_bmx: 'BMX', cat_ebike: 'Электровелосипеды', cat_city: 'Городские велосипеды', cat_kids: 'Детские велосипеды', cat_folding: 'Складные', cat_hybrid: 'Гибриды', cat_gravel: 'Гравийные', cat_racing: 'Профессиональные гоночные', cat_fat: 'Фэтбайки', cat_touring: 'Туристические',
      d_mtb: 'Прочный велосипед для троп и гор.', d_road: 'Скорость и лёгкость на асфальте.', d_bmx: 'Крепкий BMX для трюков и рамп.', d_ebike: 'Помощь мотора для лёгких дальних поездок.', d_city: 'Удобен для ежедневных поездок по городу.', d_kids: 'Безопасный и лёгкий для детей.', d_folding: 'Складывается — легко хранить и возить.', d_hybrid: 'Универсален для города и природы.', d_gravel: 'Для асфальта и гравийных дорог.', d_racing: 'Аэродинамичный велосипед для гонок.', d_fat: 'Широкие шины для песка и снега.', d_touring: 'Надёжен для дальних путешествий.'
    }
  };
  let cur = 'uz';
  try { const s = localStorage.getItem('vs_lang'); if (T[s]) cur = s; } catch (e) { }
  window.Lang = {
    get: () => cur,
    set(l) { if (!T[l]) return; cur = l; try { localStorage.setItem('vs_lang', l); } catch (e) { } document.documentElement.lang = l; },
    apply() {
      document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = window.t(e.dataset.i18n); });
      document.querySelectorAll('[data-ph]').forEach(e => { e.placeholder = window.t(e.dataset.ph); });
    }
  };
  window.t = function (k, v) {
    let s = (T[cur] && T[cur][k]) || T.en[k] || k;
    if (v) Object.keys(v).forEach(x => { s = s.replace('{' + x + '}', v[x]); });
    return s;
  };
  document.documentElement.lang = cur;
})();
