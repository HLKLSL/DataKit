(() => {
  const translations = {
    en: {
      workspace: "Your workspace", home: "Home", converter: "Converter", tools: "Tools",
      favourites: "Favourites", categories: "Categories", images: "Images & PDF", text: "Text & data",
      media: "Media", colour: "Colour", privacy: "Your files stay on your device.",
      goodDay: "A little more done, a little less fuss.", heroTitle: "Useful things.<br><span>Beautifully simple.</span>",
      heroDescription: "Everything you need, right where you need it.", startHere: "Start here",
      popularTools: "One place. Three simple choices.", seeAll: "See all tools ↗", imageToPdf: "Images to PDF",
      imageToPdfSub: "JPG, PNG or WebP", qrTools: "QR reader & maker", qrToolsSub: "Scan or create a code",
      mergePdf: "Merge PDFs", mergePdfSub: "Bring documents together", vocabExtractor: "Vocabulary extractor",
      vocabSub: "Turn notes into JSON", fileFormats: "File formats", convertTitle: "Pick a file. Make it work.",
      allFormats: "All formats ↗", staticNote: "Runs in your browser. No account or upload required.",
      convertIntro: "Pick the file type you have. Available destinations stay vivid; unsupported ones fade away.",
      chooseSource: "Choose both formats", chooseSourceHint: "Select a source first, then a highlighted destination. Click the selected format to clear it.",
      continueConversion: "Continue to conversion", changeFormats: "Change formats", yourFile: "YOUR FILE",
      fromFormat: "From", toFormat: "To", chooseFile: "Choose a file", chooseFiles: "Choose images", orDrop: "or drop it here",
      convertButton: "Convert file", downloadButton: "Download file ↓",
      mediaNote: "Audio and video conversions are shown as unavailable: reliable media transcoding needs a larger processing engine than a static browser page can provide.",
      toolsTitle: "Small tools, big help.", toolsIntro: "Handy utilities, right here in your browser.",
      siteExtractor: "Single site extractor", siteSub: "Collect readable page text",
      calculator: "Math calculator", calculatorSub: "Quick, safe calculations",
      youtubeHelper: "YouTube link helper", youtubeSub: "Open a video on YouTube",
      savedTools: "Your go-to tools.", favouritePrompt: "Sign in to see your personal favourites.",
      signIn: "Sign in", welcomeBack: "Welcome back", demoAccountNote: "Demo accounts only. This static site does not provide secure authentication.",
      name: "Name", password: "Password", signOut: "Sign out"
    },
    de: {
      workspace: "Dein Bereich", home: "Start", converter: "Konverter", tools: "Werkzeuge",
      favourites: "Favoriten", categories: "Kategorien", images: "Bilder & PDF", text: "Text & Daten",
      media: "Medien", colour: "Farben", privacy: "Deine Dateien bleiben auf deinem Gerät.",
      goodDay: "Mehr erledigen, mit weniger Aufwand.", heroTitle: "Nützliche Tools.<br><span>Einfach schön.</span>",
      heroDescription: "Alles, was du brauchst, genau dort, wo du es brauchst.", startHere: "Hier starten",
      popularTools: "Ein Ort. Drei einfache Möglichkeiten.", seeAll: "Alle Tools ↗", imageToPdf: "Bilder zu PDF",
      imageToPdfSub: "JPG, PNG oder WebP", qrTools: "QR lesen & erstellen", qrToolsSub: "Code scannen oder erstellen",
      mergePdf: "PDFs zusammenfügen", mergePdfSub: "Dokumente vereinen", vocabExtractor: "Vokabelextraktor",
      vocabSub: "Notizen in JSON umwandeln", fileFormats: "Dateiformate", convertTitle: "Datei wählen. Los geht's.",
      allFormats: "Alle Formate ↗", staticNote: "Läuft im Browser. Kein Konto und kein Upload nötig.",
      convertIntro: "Wähle deinen Dateityp. Mögliche Zielformate bleiben farbig, nicht unterstützte werden grau.",
      chooseSource: "Wähle beide Formate", chooseSourceHint: "Wähle zuerst ein Quellformat, dann ein hervorgehobenes Zielformat. Klicke erneut, um die Auswahl aufzuheben.",
      continueConversion: "Weiter zum Konverter", changeFormats: "Formate ändern", yourFile: "DEINE DATEI",
      fromFormat: "Von", toFormat: "Nach", chooseFile: "Datei auswählen", chooseFiles: "Bilder auswählen", orDrop: "oder hier ablegen",
      convertButton: "Datei umwandeln", downloadButton: "Datei herunterladen ↓",
      mediaNote: "Audio- und Videokonvertierung ist nicht verfügbar: zuverlässige Medienumwandlung benötigt eine größere Verarbeitungsumgebung als eine statische Browserseite.",
      toolsTitle: "Kleine Tools, große Hilfe.", toolsIntro: "Praktische Werkzeuge direkt im Browser.",
      siteExtractor: "Website-Textleser", siteSub: "Lesbaren Seitentext erfassen",
      calculator: "Taschenrechner", calculatorSub: "Schnelle, sichere Berechnungen",
      youtubeHelper: "YouTube-Link öffnen", youtubeSub: "Video auf YouTube ansehen",
      savedTools: "Deine Favoriten.", favouritePrompt: "Melde dich an, um deine Favoriten zu sehen.",
      signIn: "Anmelden", welcomeBack: "Willkommen zurück", demoAccountNote: "Nur Demokonten. Diese statische Website bietet keine sichere Anmeldung.",
      name: "Name", password: "Passwort", signOut: "Abmelden"
    },
    fr: {
      workspace: "Votre espace", home: "Accueil", converter: "Convertisseur", tools: "Outils",
      favourites: "Favoris", categories: "Catégories", images: "Images et PDF", text: "Texte et données",
      media: "Médias", colour: "Couleurs", privacy: "Vos fichiers restent sur votre appareil.",
      goodDay: "Faites-en plus, en toute simplicité.", heroTitle: "Des outils utiles.<br><span>Tout simplement.</span>",
      heroDescription: "Tout ce qu’il vous faut, au même endroit.", startHere: "Commencer",
      popularTools: "Un espace. Trois choix simples.", seeAll: "Tous les outils ↗", imageToPdf: "Images en PDF",
      imageToPdfSub: "JPG, PNG ou WebP", qrTools: "Lire et créer un QR", qrToolsSub: "Scanner ou créer un code",
      mergePdf: "Fusionner des PDF", mergePdfSub: "Réunir des documents", vocabExtractor: "Extracteur de vocabulaire",
      vocabSub: "Convertir des notes en JSON", fileFormats: "Formats de fichier", convertTitle: "Choisissez un fichier.",
      allFormats: "Tous les formats ↗", staticNote: "Dans votre navigateur. Aucun compte ni envoi requis.",
      convertIntro: "Choisissez votre type de fichier. Les formats compatibles restent colorés, les autres deviennent gris.",
      chooseSource: "Choisissez les deux formats", chooseSourceHint: "Choisissez d’abord le format source, puis une destination en surbrillance. Recliquez pour effacer une sélection.",
      continueConversion: "Continuer", changeFormats: "Modifier les formats", yourFile: "VOTRE FICHIER",
      fromFormat: "De", toFormat: "Vers", chooseFile: "Choisir un fichier", chooseFiles: "Choisir les images", orDrop: "ou déposez-le ici",
      convertButton: "Convertir", downloadButton: "Télécharger ↓",
      mediaNote: "La conversion audio et vidéo n’est pas disponible : elle nécessite un moteur de traitement plus complet.",
      toolsTitle: "Des outils simples et utiles.", toolsIntro: "Des utilitaires pratiques dans votre navigateur.",
      siteExtractor: "Extracteur de page", siteSub: "Récupérer le texte lisible",
      calculator: "Calculatrice", calculatorSub: "Calculs rapides et sûrs",
      youtubeHelper: "Lien YouTube", youtubeSub: "Ouvrir une vidéo sur YouTube",
      savedTools: "Vos outils préférés.", favouritePrompt: "Connectez-vous pour voir vos favoris.",
      signIn: "Connexion", welcomeBack: "Bon retour", demoAccountNote: "Comptes de démonstration uniquement. Pas d’authentification sécurisée.",
      name: "Nom", password: "Mot de passe", signOut: "Déconnexion"
    },
    nl: {
      workspace: "Jouw werkruimte", home: "Start", converter: "Converter", tools: "Tools",
      favourites: "Favorieten", categories: "Categorieën", images: "Afbeeldingen & PDF", text: "Tekst & data",
      media: "Media", colour: "Kleur", privacy: "Je bestanden blijven op je apparaat.",
      goodDay: "Meer gedaan, zonder gedoe.", heroTitle: "Handige tools.<br><span>Mooi eenvoudig.</span>",
      heroDescription: "Alles wat je nodig hebt, precies waar je het nodig hebt.", startHere: "Begin hier",
      popularTools: "Eén plek. Drie eenvoudige keuzes.", seeAll: "Bekijk alle tools ↗", imageToPdf: "Afbeeldingen naar PDF",
      imageToPdfSub: "JPG, PNG of WebP", qrTools: "QR lezen & maken", qrToolsSub: "Scan of maak een code",
      mergePdf: "PDF's samenvoegen", mergePdfSub: "Documenten combineren", vocabExtractor: "Woordenschatextractor",
      vocabSub: "Notities naar JSON", fileFormats: "Bestandsformaten", convertTitle: "Kies een bestand.",
      allFormats: "Alle formaten ↗", staticNote: "Werkt in je browser. Geen account of upload nodig.",
      convertIntro: "Kies het bestandstype dat je hebt. Beschikbare formaten blijven kleurrijk, de rest wordt grijs.",
      chooseSource: "Kies beide formaten", chooseSourceHint: "Kies eerst een bronformaat en daarna een gemarkeerde bestemming. Klik opnieuw om een selectie te wissen.",
      continueConversion: "Verder naar converteren", changeFormats: "Formaten wijzigen", yourFile: "JOUW BESTAND",
      fromFormat: "Van", toFormat: "Naar", chooseFile: "Kies een bestand", chooseFiles: "Kies afbeeldingen", orDrop: "of sleep het hierheen",
      convertButton: "Bestand converteren", downloadButton: "Bestand downloaden ↓",
      mediaNote: "Audio- en videoconversie is niet beschikbaar en vereist een grotere verwerkingsomgeving.",
      toolsTitle: "Kleine tools, groot gemak.", toolsIntro: "Handige tools, gewoon in je browser.",
      siteExtractor: "Website-tekst ophalen", siteSub: "Leesbare pagin tekst verzamelen",
      calculator: "Rekenmachine", calculatorSub: "Snel en veilig rekenen",
      youtubeHelper: "YouTube-link openen", youtubeSub: "Bekijk een video op YouTube",
      savedTools: "Jouw favorieten.", favouritePrompt: "Log in om je favorieten te zien.",
      signIn: "Inloggen", welcomeBack: "Welkom terug", demoAccountNote: "Alleen demo-accounts. Geen beveiligde authenticatie.",
      name: "Naam", password: "Wachtwoord", signOut: "Uitloggen"
    },
    it: {
      workspace: "Il tuo spazio", home: "Home", converter: "Convertitore", tools: "Strumenti",
      favourites: "Preferiti", categories: "Categorie", images: "Immagini e PDF", text: "Testo e dati",
      media: "Media", colour: "Colori", privacy: "I file restano sul tuo dispositivo.",
      goodDay: "Più risultati, senza complicazioni.", heroTitle: "Strumenti utili.<br><span>Semplici, davvero.</span>",
      heroDescription: "Tutto ciò che ti serve, sempre a portata di mano.", startHere: "Inizia qui",
      popularTools: "Un posto. Tre scelte semplici.", seeAll: "Tutti gli strumenti ↗", imageToPdf: "Immagini in PDF",
      imageToPdfSub: "JPG, PNG o WebP", qrTools: "Leggi e crea QR", qrToolsSub: "Scansiona o crea un codice",
      mergePdf: "Unisci PDF", mergePdfSub: "Unisci i documenti", vocabExtractor: "Estrattore di vocaboli",
      vocabSub: "Trasforma appunti in JSON", fileFormats: "Formati file", convertTitle: "Scegli un file.",
      allFormats: "Tutti i formati ↗", staticNote: "Nel browser. Nessun account o caricamento richiesto.",
      convertIntro: "Scegli il tipo di file che hai. I formati compatibili restano colorati, gli altri diventano grigi.",
      chooseSource: "Scegli entrambi i formati", chooseSourceHint: "Scegli prima il formato di origine, poi una destinazione evidenziata. Fai clic di nuovo per deselezionare.",
      continueConversion: "Continua alla conversione", changeFormats: "Cambia formati", yourFile: "IL TUO FILE",
      fromFormat: "Da", toFormat: "A", chooseFile: "Scegli un file", chooseFiles: "Scegli immagini", orDrop: "oppure trascinalo qui",
      convertButton: "Converti file", downloadButton: "Scarica file ↓",
      mediaNote: "La conversione audio e video non è disponibile: richiede un motore di elaborazione più completo.",
      toolsTitle: "Piccoli strumenti, grande aiuto.", toolsIntro: "Utility pratiche direttamente nel browser.",
      siteExtractor: "Estrattore pagina web", siteSub: "Raccogli il testo leggibile",
      calculator: "Calcolatrice", calculatorSub: "Calcoli rapidi e sicuri",
      youtubeHelper: "Link YouTube", youtubeSub: "Apri un video su YouTube",
      savedTools: "I tuoi preferiti.", favouritePrompt: "Accedi per vedere i tuoi preferiti.",
      signIn: "Accedi", welcomeBack: "Bentornato", demoAccountNote: "Solo account demo. Nessuna autenticazione sicura.",
      name: "Nome", password: "Password", signOut: "Esci"
    },
    es: {
      workspace: "Tu espacio", home: "Inicio", converter: "Conversor", tools: "Herramientas",
      favourites: "Favoritos", categories: "Categorías", images: "Imágenes y PDF", text: "Texto y datos",
      media: "Multimedia", colour: "Colores", privacy: "Tus archivos permanecen en tu dispositivo.",
      goodDay: "Haz más, sin complicaciones.", heroTitle: "Herramientas útiles.<br><span>Así de sencillo.</span>",
      heroDescription: "Todo lo que necesitas, justo donde lo necesitas.", startHere: "Empieza aquí",
      popularTools: "Un lugar. Tres opciones sencillas.", seeAll: "Ver herramientas ↗", imageToPdf: "Imágenes a PDF",
      imageToPdfSub: "JPG, PNG o WebP", qrTools: "Leer y crear QR", qrToolsSub: "Escanea o crea un código",
      mergePdf: "Unir PDF", mergePdfSub: "Combina documentos", vocabExtractor: "Extractor de vocabulario",
      vocabSub: "Convierte notas a JSON", fileFormats: "Formatos de archivo", convertTitle: "Elige un archivo.",
      allFormats: "Todos los formatos ↗", staticNote: "En tu navegador. Sin cuenta ni cargas.",
      convertIntro: "Elige el tipo de archivo que tienes. Los formatos compatibles siguen en color; los demás se atenúan.",
      chooseSource: "Elige ambos formatos", chooseSourceHint: "Elige primero el formato de origen y luego un destino resaltado. Vuelve a pulsar para quitar la selección.",
      continueConversion: "Continuar a la conversión", changeFormats: "Cambiar formatos", yourFile: "TU ARCHIVO",
      fromFormat: "De", toFormat: "A", chooseFile: "Elegir archivo", chooseFiles: "Elegir imágenes", orDrop: "o suéltalo aquí",
      convertButton: "Convertir archivo", downloadButton: "Descargar archivo ↓",
      mediaNote: "La conversión de audio y vídeo no está disponible: requiere un motor de procesamiento más completo.",
      toolsTitle: "Pequeñas herramientas, gran ayuda.", toolsIntro: "Utilidades prácticas en tu navegador.",
      siteExtractor: "Extractor de página", siteSub: "Recopila texto legible",
      calculator: "Calculadora", calculatorSub: "Cálculos rápidos y seguros",
      youtubeHelper: "Enlace de YouTube", youtubeSub: "Abrir un vídeo en YouTube",
      savedTools: "Tus favoritos.", favouritePrompt: "Inicia sesión para ver tus favoritos.",
      signIn: "Iniciar sesión", welcomeBack: "Te damos la bienvenida", demoAccountNote: "Solo cuentas de demostración. Sin autenticación segura.",
      name: "Nombre", password: "Contraseña", signOut: "Cerrar sesión"
    },
    ru: {
      workspace: "Ваше пространство", home: "Главная", converter: "Конвертер", tools: "Инструменты",
      favourites: "Избранное", categories: "Категории", images: "Изображения и PDF", text: "Текст и данные",
      media: "Медиа", colour: "Цвета", privacy: "Файлы остаются на вашем устройстве.",
      goodDay: "Больше пользы — меньше хлопот.", heroTitle: "Полезные инструменты.<br><span>Просто и красиво.</span>",
      heroDescription: "Всё нужное — под рукой.", startHere: "Начать",
      popularTools: "Одно место. Три простых варианта.", seeAll: "Все инструменты ↗", imageToPdf: "Изображения в PDF",
      imageToPdfSub: "JPG, PNG или WebP", qrTools: "Чтение и создание QR", qrToolsSub: "Сканируйте или создайте код",
      mergePdf: "Объединить PDF", mergePdfSub: "Объединить документы", vocabExtractor: "Извлечение слов",
      vocabSub: "Преобразуйте заметки в JSON", fileFormats: "Форматы файлов", convertTitle: "Выберите файл.",
      allFormats: "Все форматы ↗", staticNote: "Работает в браузере. Без регистрации и загрузки файлов.",
      convertIntro: "Выберите исходный формат. Доступные направления останутся цветными, недоступные станут серыми.",
      chooseSource: "Выберите оба формата", chooseSourceHint: "Сначала выберите исходный формат, затем подсвеченный целевой. Нажмите ещё раз, чтобы снять выбор.",
      continueConversion: "Перейти к конвертации", changeFormats: "Изменить форматы", yourFile: "ВАШ ФАЙЛ",
      fromFormat: "Из", toFormat: "В", chooseFile: "Выбрать файл", chooseFiles: "Выбрать изображения", orDrop: "или перетащите сюда",
      convertButton: "Конвертировать", downloadButton: "Скачать файл ↓",
      mediaNote: "Конвертация аудио и видео недоступна: для неё нужна более мощная среда обработки.",
      toolsTitle: "Небольшие инструменты — большая помощь.", toolsIntro: "Полезные инструменты в браузере.",
      siteExtractor: "Извлечение текста сайта", siteSub: "Собрать читаемый текст",
      calculator: "Калькулятор", calculatorSub: "Быстрые и безопасные вычисления",
      youtubeHelper: "Ссылка YouTube", youtubeSub: "Открыть видео на YouTube",
      savedTools: "Ваши избранные инструменты.", favouritePrompt: "Войдите, чтобы увидеть избранное.",
      signIn: "Войти", welcomeBack: "С возвращением", demoAccountNote: "Только демо-аккаунты. Защищённой авторизации нет.",
      name: "Имя", password: "Пароль", signOut: "Выйти"
    },
    zh: {
      workspace: "工作区", home: "首页", converter: "转换器", tools: "工具",
      favourites: "收藏", categories: "分类", images: "图片与 PDF", text: "文本与数据",
      media: "媒体", colour: "颜色", privacy: "文件保留在你的设备上。",
      goodDay: "轻松完成更多事情。", heroTitle: "实用工具。<br><span>简单而精致。</span>",
      heroDescription: "所需工具，触手可及。", startHere: "从这里开始",
      popularTools: "一个空间，三个简单选择。", seeAll: "查看全部工具 ↗", imageToPdf: "图片转 PDF",
      imageToPdfSub: "JPG、PNG 或 WebP", qrTools: "二维码读取与生成", qrToolsSub: "扫描或创建二维码",
      mergePdf: "合并 PDF", mergePdfSub: "合并文档", vocabExtractor: "词汇提取器",
      vocabSub: "将笔记转换为 JSON", fileFormats: "文件格式", convertTitle: "选择文件。",
      allFormats: "全部格式 ↗", staticNote: "在浏览器中运行，无需账户或上传。",
      convertIntro: "先选择源文件格式。支持的目标格式保持彩色，不支持的会变灰。",
      chooseSource: "选择两种格式", chooseSourceHint: "先选择源格式，再选择高亮的目标格式。再次点击可取消选择。",
      continueConversion: "继续转换", changeFormats: "更改格式", yourFile: "你的文件",
      fromFormat: "源格式", toFormat: "目标格式", chooseFile: "选择文件", chooseFiles: "选择图片", orDrop: "或拖放到此处",
      convertButton: "转换文件", downloadButton: "下载文件 ↓",
      mediaNote: "音视频转换暂不可用：可靠的转码需要静态网页无法提供的处理引擎。",
      toolsTitle: "小工具，大帮助。", toolsIntro: "在浏览器中使用便捷工具。",
      siteExtractor: "网页文本提取", siteSub: "提取可读的页面文字",
      calculator: "计算器", calculatorSub: "快速安全地计算",
      youtubeHelper: "YouTube 链接", youtubeSub: "在 YouTube 打开视频",
      savedTools: "常用工具。", favouritePrompt: "登录后查看个人收藏。",
      signIn: "登录", welcomeBack: "欢迎回来", demoAccountNote: "仅供演示。此静态网站不提供安全身份验证。",
      name: "姓名", password: "密码", signOut: "退出登录"
    },
    hi: {
      workspace: "आपका कार्यक्षेत्र", home: "होम", converter: "कन्वर्टर", tools: "टूल",
      favourites: "पसंदीदा", categories: "श्रेणियाँ", images: "छवियाँ और PDF", text: "टेक्स्ट और डेटा",
      media: "मीडिया", colour: "रंग", privacy: "आपकी फ़ाइलें आपके डिवाइस पर रहती हैं।",
      goodDay: "कम झंझट में ज़्यादा काम।", heroTitle: "काम के टूल।<br><span>बेहद आसान।</span>",
      heroDescription: "आपकी ज़रूरत की हर चीज़, एक ही जगह।", startHere: "यहाँ से शुरू करें",
      popularTools: "एक जगह। तीन आसान विकल्प।", seeAll: "सभी टूल देखें ↗", imageToPdf: "छवि से PDF",
      imageToPdfSub: "JPG, PNG या WebP", qrTools: "QR पढ़ें और बनाएँ", qrToolsSub: "कोड स्कैन या बनाएँ",
      mergePdf: "PDF जोड़ें", mergePdfSub: "दस्तावेज़ एक साथ करें", vocabExtractor: "शब्दावली एक्सट्रैक्टर",
      vocabSub: "नोट्स को JSON में बदलें", fileFormats: "फ़ाइल फ़ॉर्मैट", convertTitle: "फ़ाइल चुनें।",
      allFormats: "सभी फ़ॉर्मैट ↗", staticNote: "ब्राउज़र में चलता है। खाता या अपलोड ज़रूरी नहीं।",
      convertIntro: "पहले स्रोत फ़ाइल फ़ॉर्मैट चुनें। समर्थित फ़ॉर्मैट रंगीन और बाकी धूसर दिखेंगे।",
      chooseSource: "दोनों फ़ॉर्मैट चुनें", chooseSourceHint: "पहले स्रोत और फिर हाइलाइट किया गया लक्ष्य फ़ॉर्मैट चुनें। चयन हटाने के लिए फिर से क्लिक करें।",
      continueConversion: "कन्वर्ज़न जारी रखें", changeFormats: "फ़ॉर्मैट बदलें", yourFile: "आपकी फ़ाइल",
      fromFormat: "से", toFormat: "में", chooseFile: "फ़ाइल चुनें", chooseFiles: "इमेज चुनें", orDrop: "या यहाँ छोड़ें",
      convertButton: "फ़ाइल बदलें", downloadButton: "फ़ाइल डाउनलोड करें ↓",
      mediaNote: "ऑडियो और वीडियो रूपांतरण उपलब्ध नहीं है; इसके लिए बड़े प्रोसेसिंग इंजन की आवश्यकता है।",
      toolsTitle: "छोटे टूल, बड़ी मदद।", toolsIntro: "आपके ब्राउज़र में उपयोगी टूल।",
      siteExtractor: "वेबसाइट टेक्स्ट एक्सट्रैक्टर", siteSub: "पढ़ने योग्य पेज टेक्स्ट लें",
      calculator: "गणित कैलकुलेटर", calculatorSub: "तेज़ और सुरक्षित गणना",
      youtubeHelper: "YouTube लिंक", youtubeSub: "YouTube पर वीडियो खोलें",
      savedTools: "आपके पसंदीदा टूल।", favouritePrompt: "पसंदीदा देखने के लिए साइन इन करें।",
      signIn: "साइन इन", welcomeBack: "वापस स्वागत है", demoAccountNote: "केवल डेमो खाते। यह साइट सुरक्षित प्रमाणीकरण नहीं देती।",
      name: "नाम", password: "पासवर्ड", signOut: "साइन आउट"
    },
    la: {
      workspace: "Spatium tuum", home: "Domus", converter: "Conversio", tools: "Instrumenta",
      favourites: "Dilecta", categories: "Genera", images: "Imagines et PDF", text: "Textus et data",
      media: "Media", colour: "Colores", privacy: "Fasciculi tui in artificio tuo manent.",
      goodDay: "Paulo plura efficias, paulo minus laboris.", heroTitle: "Res utiles.<br><span>Eleganter simplices.</span>",
      heroDescription: "Omnia quae tibi necessaria sunt, ibi ubi ea requiris.", startHere: "Hic incipe",
      popularTools: "Unus locus. Tres electiones simplices.", seeAll: "Omnia instrumenta ↗", imageToPdf: "Imagines in PDF",
      imageToPdfSub: "JPG, PNG aut WebP", qrTools: "Lector et creator QR", qrToolsSub: "Codicem lege aut crea",
      mergePdf: "PDF coniunge", mergePdfSub: "Documenta coniunge", vocabExtractor: "Excerptor vocabulorum",
      vocabSub: "Notas in JSON converte", fileFormats: "Formae fasciculorum", convertTitle: "Fasciculum elige. Utere.",
      allFormats: "Omnes formae ↗", staticNote: "In navigatro tuo operatur. Ne ratio quidem nec fasciculi transmissio requiritur.",
      convertIntro: "Elige genus fasciculi quod habes. Formae compatibiles coloratae manent, incompatibiles canescunt.",
      chooseSource: "Utramque formam elige", chooseSourceHint: "Primum fontem elige, deinde destinationem illustratam. Iterum preme ut selectionem deleas.",
      continueConversion: "Perge ad conversionem", changeFormats: "Formas muta", yourFile: "FASCICULUS TUUS",
      fromFormat: "A", toFormat: "Ad", chooseFile: "Fasciculum elige", chooseFiles: "Imagines elige", orDrop: "vel hic depone",
      convertButton: "Fasciculum converte", downloadButton: "Fasciculum depone ↓",
      mediaNote: "Conversio instrumentorum audio et video non praesto est: machina transcodificationis amplior requiritur quam pagina statica praebere potest.",
      toolsTitle: "Parva instrumenta, magnum auxilium.", toolsIntro: "Instrumenta utilia hic in navigatro tuo.",
      siteExtractor: "Extractor unius paginae", siteSub: "Textum paginae legibilem collige",
      calculator: "Calculator", calculatorSub: "Computationes celeres et tutae",
      youtubeHelper: "Auxilium nexuum YouTube", youtubeSub: "Videum YouTube aperi",
      savedTools: "Instrumenta tua dilecta.", favouritePrompt: "Intra ut instrumenta tua dilecta videas.",
      signIn: "Intra", welcomeBack: "Salve, rediisti", demoAccountNote: "Rationes demonstrationis tantum. Haec pagina statica authenticationem securam non praebet.",
      name: "Nomen", password: "Tessera", signOut: "Exi"
    }
  };

  const favouriteTools = {
    Henry: ["youtube", "qr", "pdf-merge", "site", "image-pdf", "vocab"],
    Milena: ["image-pdf"]
  };
  const toolDetails = {
    qr: ["QR reader & maker", "▦", "Scan or create a QR code"],
    "pdf-merge": ["PDF merger", "▤", "Combine PDF files in order"],
    site: ["Single site extractor", "⌕", "Collect readable page text"],
    math: ["Math calculator", "∑", "Quick, safe calculations"],
    youtube: ["YouTube link helper", "▶", "Open a video on YouTube"],
    vocab: ["Vocabulary extractor", "Aa", "Turn notes into an English–German JSON list"],
    "image-pdf": ["Images to PDF", "▧", "Convert JPG, PNG or WebP to PDF"]
  };

  const $ = selector => document.querySelector(selector);
  const state = { view: "home", category: "images", user: localStorage.getItem("datakit-user") || "", language: localStorage.getItem("datakit-language") || "en" };
  const pageForView = { home: "index.html", convert: "converter.html", tools: "tools.html", favourites: "favourites.html" };
  let botanicalFlowerCount = 0;

  function makeBotanicalFlower(kind = "rose") {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const id = `datakit-flower-${++botanicalFlowerCount}`;
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("class", "botanical-flower");
    svg.setAttribute("aria-hidden", "true");
    const rose = kind === "rose";
    svg.innerHTML = rose
      ? `<defs>
          <radialGradient id="${id}-petal" cx="30%" cy="24%"><stop stop-color="#ffd1d8"/><stop offset=".58" stop-color="#e76d8a"/><stop offset="1" stop-color="#a82f57"/></radialGradient>
          <linearGradient id="${id}-leaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8fbd71"/><stop offset="1" stop-color="#286344"/></linearGradient>
        </defs>
        <g fill="none" stroke="#386b48" stroke-linecap="round" stroke-linejoin="round">
          <path d="M50 92 C45 72 56 59 49 42" stroke-width="3.3"/>
          <path d="M49 76 C33 78 28 66 25 58 C40 57 48 64 49 76Z" fill="url(#${id}-leaf)" stroke-width="1.5"/>
          <path d="M51 84 C67 82 72 71 75 62 C61 62 53 69 51 84Z" fill="url(#${id}-leaf)" stroke-width="1.5"/>
          <path d="M30 62 C37 65 43 69 48 75 M72 66 C64 70 58 76 52 82" stroke="#b5d08a" stroke-width="1"/>
        </g>
        <g stroke="#a83c5b" stroke-width="1.4" stroke-linejoin="round">
          <path d="M50 51 C36 54 22 47 20 34 C17 20 28 10 39 15 C44 3 57 7 59 18 C71 8 84 19 80 33 C77 47 64 54 50 51Z" fill="url(#${id}-petal)"/>
          <path d="M49 47 C37 46 31 38 34 29 C37 20 47 19 52 26 C59 19 69 24 68 33 C67 42 59 48 49 47Z" fill="#ed8197"/>
          <path d="M48 40 C43 38 42 33 46 30 C51 27 57 31 56 35 C55 39 52 41 48 40Z" fill="#bd3f62"/>
          <path d="M25 35 C34 34 39 38 43 45 M72 29 C65 34 62 39 60 46 M40 17 C43 24 46 27 50 29 M59 18 C57 23 55 26 53 29" fill="none" stroke="#ffd0d5" stroke-width="1"/>
        </g>`
      : `<defs>
          <linearGradient id="${id}-petal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe2b3"/><stop offset=".42" stop-color="#ed7890"/><stop offset="1" stop-color="#b7355f"/></linearGradient>
          <linearGradient id="${id}-leaf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9bc978"/><stop offset="1" stop-color="#286344"/></linearGradient>
        </defs>
        <g fill="none" stroke="#386b48" stroke-linecap="round" stroke-linejoin="round">
          <path d="M50 94 C49 75 51 58 50 44" stroke-width="3.3"/>
          <path d="M49 78 C34 80 28 69 25 60 C39 59 47 66 49 78Z" fill="url(#${id}-leaf)" stroke-width="1.5"/>
          <path d="M51 85 C67 83 73 72 76 63 C62 63 53 70 51 85Z" fill="url(#${id}-leaf)" stroke-width="1.5"/>
          <path d="M30 64 C38 68 43 72 48 78 M73 67 C65 72 58 78 52 83" stroke="#b5d08a" stroke-width="1"/>
        </g>
        <g stroke="#a83c5b" stroke-width="1.4" stroke-linejoin="round">
          <path d="M27 48 C22 37 23 22 29 16 C36 9 44 19 49 27 C51 17 57 8 64 13 C72 18 73 34 70 48 C62 56 36 57 27 48Z" fill="url(#${id}-petal)"/>
          <path d="M29 45 C35 38 40 31 49 27 C44 39 42 48 41 53 M50 28 C53 39 56 47 59 53 M50 28 C59 33 65 40 70 47" fill="none" stroke="#ffd0d5" stroke-width="1.2"/>
          <path d="M28 48 C35 52 43 54 50 53 C58 55 66 52 70 48" fill="none" stroke="#9c3457" stroke-width="1.8"/>
        </g>`;
    return svg;
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => toast.classList.remove("visible"), 3200);
  }

  function translate(language) {
    const dictionary = translations[language] || translations.en;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (dictionary[key]) element.innerHTML = dictionary[key];
    });
    document.title = `DataKit — ${language === "en" ? "useful things, beautifully simple" : dictionary.convertTitle}`;
    $("#language").value = language;
    localStorage.setItem("datakit-language", language);
  }

  function setView(view) {
    const page = pageForView[view];
    if (!page) return;
    if ((document.body.dataset.page || "home") !== view) {
      window.location.href = page;
      return;
    }
    state.view = view;
    document.querySelectorAll("[data-view-panel]").forEach(panel => panel.classList.toggle("active", panel.dataset.viewPanel === view));
    document.querySelectorAll(".sidebar [data-view]").forEach(button => button.classList.toggle("active", button.dataset.view === view));
    if (view === "favourites") renderFavourites();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateGardenTheme() {
    const enabled = state.user === "Milena";
    document.body.classList.toggle("milena-garden-theme", enabled);
    const existing = document.querySelector("#milena-garden");
    if (!enabled) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;
    const garden = document.createElement("div");
    garden.id = "milena-garden";
    garden.className = "milena-garden";
    garden.setAttribute("aria-hidden", "true");
    const svgNamespace = "http://www.w3.org/2000/svg";
    const vines = document.createElementNS(svgNamespace, "svg");
    vines.setAttribute("class", "milena-garden-vines");
    vines.setAttribute("viewBox", "0 0 1440 900");
    vines.setAttribute("preserveAspectRatio", "none");
    vines.innerHTML = `<defs><linearGradient id="datakit-vine" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6f9c5d"/><stop offset=".5" stop-color="#3d7b4e"/><stop offset="1" stop-color="#759e5a"/></linearGradient></defs>`;
    const branches = [
      "M -20 52 C 85 12 128 94 225 53 S 367 18 452 58 S 601 91 704 49 S 846 16 932 56 S 1080 91 1177 48 S 1331 17 1460 56",
      "M 1390 -20 C 1430 91 1367 148 1400 244 S 1435 388 1391 475 S 1365 632 1408 718 S 1430 831 1385 920",
      "M 1460 848 C 1355 894 1307 809 1210 850 S 1063 886 978 844 S 829 810 727 851 S 582 886 494 846 S 345 811 248 853 S 98 883 -20 845",
      "M 48 920 C 5 812 70 749 39 656 S 8 508 51 422 S 76 274 34 184 S 12 73 57 -20"
    ];
    for (const path of branches) {
      const branch = document.createElementNS(svgNamespace, "path");
      branch.setAttribute("class", "garden-vine");
      branch.setAttribute("d", path);
      vines.append(branch);
    }
    const leaves = [];
    for (let x = 70; x <= 1370; x += 105) {
      leaves.push([x, 49, x % 2 ? -32 : 32], [x + 42, 849, x % 2 ? 148 : 212]);
    }
    for (let y = 110; y <= 790; y += 95) {
      leaves.push([43, y, y % 2 ? -58 : 58], [1394, y + 34, y % 2 ? 122 : 238]);
    }
    for (const [x, y, angle] of leaves) {
      const leaf = document.createElementNS(svgNamespace, "g");
      leaf.setAttribute("class", "garden-leaf");
      leaf.setAttribute("transform", `translate(${x} ${y}) rotate(${angle})`);
      leaf.innerHTML = `<path d="M0 0 C8 -16 25 -15 31 -1 C21 7 8 7 0 0Z"/><path class="garden-leaf-vein" d="M1 0 Q15 -2 29 -1"/>`;
      vines.append(leaf);
    }
    garden.append(vines);
    const bloomLocations = [
      [2, 1, "rose"], [16, 0, "tulip"], [31, 1, "rose"], [47, 0, "tulip"], [63, 1, "rose"], [79, 0, "tulip"], [94, 1, "rose"],
      [4, 91, "tulip"], [20, 92, "rose"], [36, 91, "tulip"], [52, 92, "rose"], [68, 91, "tulip"], [84, 92, "rose"],
      [0, 24, "rose"], [1, 53, "tulip"], [0, 77, "rose"], [94, 27, "tulip"], [95, 57, "rose"], [94, 80, "tulip"]
    ];
    for (const [x, y, kind] of bloomLocations) {
      const bloom = document.createElement("span");
      bloom.className = "milena-bloom";
      bloom.style.left = `${x}%`;
      bloom.style.top = `${y}%`;
      bloom.append(makeBotanicalFlower(kind));
      garden.append(bloom);
    }
    document.body.append(garden);
  }

  function renderFavourites() {
    const grid = $("#favourites-grid");
    const prompt = $("#favourites-description");
    const signIn = $("#favourites-sign-in");
    grid.replaceChildren();
    if (!state.user || !favouriteTools[state.user]) {
      prompt.textContent = translations[state.language]?.favouritePrompt || translations.en.favouritePrompt;
      signIn.hidden = false;
      return;
    }
    prompt.textContent = `${state.user}’s saved tools`;
    signIn.hidden = true;
    let favouriteIndex = 0;
    for (const id of favouriteTools[state.user]) {
      const [title, icon, description] = toolDetails[id];
      const card = document.createElement("button");
      card.type = "button";
      card.className = "tool-card favourite-card";
      card.dataset.openTool = id;
      const iconElement = document.createElement("span");
      iconElement.className = "tool-icon tint-violet";
      iconElement.textContent = icon;
      const name = document.createElement("b");
      name.textContent = title;
      const detail = document.createElement("small");
      detail.textContent = description;
      card.append(iconElement, name, detail);
      if (state.user === "Milena") {
        card.classList.add("milena-selected-tool");
        const flower = document.createElement("span");
        flower.className = "milena-favorite-flower";
        flower.append(makeBotanicalFlower(favouriteIndex % 2 ? "tulip" : "rose"));
        card.append(flower);
      }
      favouriteIndex++;
      grid.append(card);
    }
  }

  function updateAccount() {
    updateGardenTheme();
    const accountLabel = state.user || (translations[state.language]?.signIn || "Sign in");
    $("#account-label").textContent = accountLabel;
    $("#account-open").setAttribute("aria-label", accountLabel);
    $("#sign-out").hidden = !state.user;
    $("#login-form").hidden = Boolean(state.user);
    $("#login-error").textContent = "";
    $("#username").value = state.user || "";
    $("#password").value = "";
  }

  function selectCategory(category) {
    state.category = category;
    setView("convert");
    document.querySelector(`[data-convert-category="${category}"]`)?.click();
  }

  function initialize() {
    state.view = document.body.dataset.page || "home";
    if (state.user === "Milena" && !localStorage.getItem("datakit-language")) state.language = "de";
    translate(state.language);
    $("#language").addEventListener("change", event => {
      state.language = event.target.value;
      translate(state.language);
      updateAccount();
      if (state.view === "favourites") renderFavourites();
    });

    const savedTheme = localStorage.getItem("datakit-theme");
    if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";
    $("#theme-toggle").addEventListener("click", () => {
      const dark = document.documentElement.dataset.theme !== "dark";
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      localStorage.setItem("datakit-theme", dark ? "dark" : "light");
      $("#theme-icon").textContent = dark ? "☼" : "◐";
      $("#theme-toggle").setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    });
    if (savedTheme === "dark") {
      $("#theme-icon").textContent = "☼";
      $("#theme-toggle").setAttribute("aria-label", "Switch to light mode");
    }

    document.querySelectorAll(".sidebar [data-view]").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
    document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => setView(button.dataset.go)));
    document.querySelectorAll("[data-category]").forEach(button => button.addEventListener("click", () => selectCategory(button.dataset.category)));
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-open-tool]");
      if (!button) return;
      const tool = button.dataset.openTool;
      if (state.view !== "tools") {
        window.location.href = tool === "image-pdf"
          ? "converter.html?source=jpg&target=pdf"
          : `tools.html?tool=${encodeURIComponent(tool)}`;
        return;
      }
      window.DataKit.openTool(tool);
    });
    document.querySelector("[data-home]").addEventListener("click", event => { event.preventDefault(); setView("home"); });
    $("#account-open").addEventListener("click", () => $("#account-dialog").showModal());
    $("#favourites-sign-in").addEventListener("click", () => $("#account-dialog").showModal());
    $("#login-form").addEventListener("submit", event => {
      event.preventDefault();
      const username = $("#username").value.trim();
      const password = $("#password").value;
      const accounts = { Henry: "henry12345", Milena: "2512" };
      const matchedUser = Object.keys(accounts).find(name => name.toLowerCase() === username.toLowerCase());
      if (!matchedUser || accounts[matchedUser] !== password) {
        $("#login-error").textContent = "That name or password doesn’t match.";
        return;
      }
      state.user = matchedUser;
      localStorage.setItem("datakit-user", matchedUser);
      if (matchedUser === "Milena") {
        state.language = "de";
        translate(state.language);
      }
      updateAccount();
      $("#account-dialog").close();
      if (state.view === "favourites") renderFavourites();
      showToast(`Welcome, ${matchedUser}.`);
    });
    $("#sign-out").addEventListener("click", () => {
      state.user = "";
      localStorage.removeItem("datakit-user");
      updateAccount();
      $("#account-dialog").close();
      if (state.view === "favourites") renderFavourites();
      showToast("You’ve signed out.");
    });
    updateAccount();
    setView(state.view);
    window.DataKit = Object.assign(window.DataKit || {}, {
      state,
      showToast,
      setView,
      getTranslation: key => translations[state.language]?.[key] || translations.en[key] || key
    });
  }

  document.addEventListener("DOMContentLoaded", initialize, { once: true });
})();
