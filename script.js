document.addEventListener("DOMContentLoaded", function () {
  var root = document.documentElement;
  var toggleButton = document.querySelector(".theme-toggle");
  var toggleLabel = document.querySelector(".theme-toggle-label");
  var languageButton = document.querySelector(".lang-toggle");
  var languageLabel = document.querySelector(".lang-toggle-label");
  var menuToggle = document.querySelector(".menu-toggle");
  var menuLinks = document.querySelectorAll(".nav a");
  var i18nNodes = document.querySelectorAll("[data-i18n]");

  var translations = {
    uk: {
      navAbout: "Про нас",
      navMinistries: "Служіння",
      navContact: "Контакти",
      eyebrow: "Християнська реформаторська церква",
      heroTitle: "Місце, де можна пізнати Бога, знайти своїх людей і зростати у вірі",
      heroText: "Ми збираємося в Полтаві щонеділі, щоб поклонятися, слухати Боже Слово та будувати живу спільноту навколо Євангелія.",
      metaAddress: "Адреса",
      metaAddressValue: "Сковороди 2В, Полтава",
      metaService: "Служіння",
      metaServiceValue: "Неділя о 11:00",
      heroPrimary: "Прийти на служіння",
      heroSecondary: "Дізнатися більше",
      aboutTag: "Про церкву",
      aboutTitle: "Спільнота з місією, баченням і любов'ю до людей.",
      aboutText1: "Християнська Реформаторська Церква була заснована 1998 року пастором та єпископом об'єднання Олександром Біляком.",
      aboutText2: "Наше бачення — допомагати людям пізнати Христа, зростати у вірі та бути частиною живої духовної сім'ї.",
      aboutText3: "Уже багато років ми проповідуємо Євангеліє, служимо людям і запрошуємо кожного стати частиною церковної спільноти.",
      mediaCaption: "Тут буде коротке вітальне звернення пастора для нових гостей.",
      videoTitle: "Відео-привітання від пастора",
      videoText: "Тут буде вітальне відео для гостей церкви.",
      galleryTag: "Галерея",
      galleryTitle: "Живі моменти нашої спільноти, служіння і простору церкви",
      ministriesTag: "Служіння",
      ministriesTitle: "Напрями життя церкви для різного віку та ритму життя",
      card1Title: "Молодіжне служіння",
      card1Text: "Зустрічі, спілкування, вивчення Біблії та простір для справжніх розмов.",
      card2Title: "Домашні групи",
      card2Text: "Малі групи для молитви, дружби, підтримки та глибшого життя в спільноті.",
      card3Title: "Підліткове служіння",
      card3Text: "Середовище, де підлітки можуть зростати у вірі, довірі й здорових стосунках.",
      card4Text: "Команда поклоніння, яка допомагає церкві зосередитися на Богові під час служіння.",
      card5Title: "Золотий вік",
      card5Text: "Турботлива спільнота для старшого покоління з молитвою, підтримкою й теплом.",
      contactTag: "Контакти",
      contactTitle: "Приходь у неділю або напиши нам у соцмережах",
      contactLocation: "Локація",
      contactLocationValue: "Полтава, Сковороди 2В",
      contactPhone: "Телефон",
      contactTime: "Час служіння",
      contactTimeValue: "Щонеділі об 11:00",
      footerText: "Християнська Реформаторська Церква в Полтаві"
    },
    en: {
      navAbout: "About",
      navMinistries: "Ministries",
      navContact: "Contact",
      eyebrow: "Christian Reformed Church",
      heroTitle: "A place where you can know God, find your people, and grow in faith",
      heroText: "We gather in Poltava every Sunday to worship, hear God's Word, and build a living community around the Gospel.",
      metaAddress: "Address",
      metaAddressValue: "2V Skovorody St, Poltava",
      metaService: "Service",
      metaServiceValue: "Sunday at 11:00",
      heroPrimary: "Join the Service",
      heroSecondary: "Learn More",
      aboutTag: "About Church",
      aboutTitle: "A community with mission, vision, and love for people.",
      aboutText1: "Christian Reformed Church was founded in 1998 by pastor and bishop of the association, Oleksandr Biliak.",
      aboutText2: "Our vision is to help people know Christ, grow in faith, and become part of a living spiritual family.",
      aboutText3: "For many years we have been preaching the Gospel, serving people, and inviting everyone to become part of the church community.",
      mediaCaption: "A short welcome message from the pastor for new guests will appear here.",
      videoTitle: "Welcome Video From the Pastor",
      videoText: "A welcome video for church guests will appear here.",
      galleryTag: "Gallery",
      galleryTitle: "Living moments of our community, worship, and church space",
      ministriesTag: "Ministries",
      ministriesTitle: "Church life areas for different ages and rhythms of life",
      card1Title: "Youth Ministry",
      card1Text: "Meetings, fellowship, Bible study, and space for honest conversations.",
      card2Title: "Home Groups",
      card2Text: "Small groups for prayer, friendship, support, and deeper community life.",
      card3Title: "Teen Ministry",
      card3Text: "A place where teenagers can grow in faith, trust, and healthy relationships.",
      card4Text: "A worship team helping the church focus on God during the service.",
      card5Title: "Golden Age",
      card5Text: "A caring community for older people with prayer, support, and warmth.",
      contactTag: "Contact",
      contactTitle: "Join us on Sunday or message us on social media",
      contactLocation: "Location",
      contactLocationValue: "Poltava, 2V Skovorody St",
      contactPhone: "Phone",
      contactTime: "Service Time",
      contactTimeValue: "Every Sunday at 11:00",
      footerText: "Christian Reformed Church in Poltava"
    }
  };

  function safeGetTheme() {
    try {
      return localStorage.getItem("theme");
    } catch (error) {
      return null;
    }
  }

  function safeSetTheme(theme) {
    try {
      localStorage.setItem("theme", theme);
    } catch (error) {
      return;
    }
  }

  function safeGetLanguage() {
    try {
      return localStorage.getItem("language");
    } catch (error) {
      return null;
    }
  }

  function safeSetLanguage(language) {
    try {
      localStorage.setItem("language", language);
    } catch (error) {
      return;
    }
  }

  function getPreferredTheme() {
    var savedTheme = safeGetTheme();

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }

    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    if (toggleLabel) {
      toggleLabel.textContent = theme === "dark" ? "Світла тема" : "Темна тема";
    }
  }

  function getPreferredLanguage() {
    return safeGetLanguage() === "en" ? "en" : "uk";
  }

  function applyLanguage(language) {
    var dict = translations[language] || translations.uk;
    root.setAttribute("lang", language);

    for (var i = 0; i < i18nNodes.length; i += 1) {
      var key = i18nNodes[i].getAttribute("data-i18n");
      if (dict[key]) {
        i18nNodes[i].textContent = dict[key];
      }
    }

    if (languageLabel) {
      languageLabel.textContent = language === "uk" ? "EN" : "UA";
    }
  }

  applyTheme(getPreferredTheme());
  applyLanguage(getPreferredLanguage());

  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      var currentTheme = root.getAttribute("data-theme");
      var nextTheme = currentTheme === "dark" ? "light" : "dark";
      safeSetTheme(nextTheme);
      applyTheme(nextTheme);
    });
  }

  if (languageButton) {
    languageButton.addEventListener("click", function () {
      var currentLanguage = root.getAttribute("lang") === "en" ? "en" : "uk";
      var nextLanguage = currentLanguage === "uk" ? "en" : "uk";
      safeSetLanguage(nextLanguage);
      applyLanguage(nextLanguage);
    });
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      var isOpen = document.body.classList.toggle("menu-open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  for (var i = 0; i < menuLinks.length; i += 1) {
    menuLinks[i].addEventListener("click", function () {
      document.body.classList.remove("menu-open");
      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }
});
