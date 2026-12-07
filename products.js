const PRODUCTS = [
  {
    "name": "תפוח",
    "emoji": "🍎",
    "cat": "produce"
  },
  {
    "name": "תפוח עץ ירוק",
    "emoji": "🍏",
    "cat": "produce"
  },
  {
    "name": "בננה",
    "emoji": "🍌",
    "cat": "produce"
  },
  {
    "name": "תפוז",
    "emoji": "🍊",
    "cat": "produce"
  },
  {
    "name": "קלמנטינה",
    "emoji": "🍊",
    "cat": "produce"
  },
  {
    "name": "מנדרינה",
    "emoji": "🍊",
    "cat": "produce"
  },
  {
    "name": "אשכולית",
    "emoji": "🍊",
    "cat": "produce"
  },
  {
    "name": "לימון",
    "emoji": "🍋",
    "cat": "produce"
  },
  {
    "name": "ליים",
    "emoji": "🍋",
    "cat": "produce"
  },
  {
    "name": "אבוקדו",
    "emoji": "🥑",
    "cat": "produce"
  },
  {
    "name": "ענבים",
    "emoji": "🍇",
    "cat": "produce"
  },
  {
    "name": "ענבים ירוקים",
    "emoji": "🍇",
    "cat": "produce"
  },
  {
    "name": "אבטיח",
    "emoji": "🍉",
    "cat": "produce"
  },
  {
    "name": "מלון",
    "emoji": "🍈",
    "cat": "produce"
  },
  {
    "name": "תות שדה",
    "emoji": "🍓",
    "cat": "produce"
  },
  {
    "name": "אוכמניות",
    "emoji": "🫐",
    "cat": "produce"
  },
  {
    "name": "פטל",
    "emoji": "🫐",
    "cat": "produce"
  },
  {
    "name": "דובדבנים",
    "emoji": "🍒",
    "cat": "produce"
  },
  {
    "name": "אפרסק",
    "emoji": "🍑",
    "cat": "produce"
  },
  {
    "name": "נקטרינה",
    "emoji": "🍑",
    "cat": "produce"
  },
  {
    "name": "שזיף",
    "emoji": "🟣",
    "cat": "produce"
  },
  {
    "name": "אגס",
    "emoji": "🍐",
    "cat": "produce"
  },
  {
    "name": "קיווי",
    "emoji": "🥝",
    "cat": "produce"
  },
  {
    "name": "אננס",
    "emoji": "🍍",
    "cat": "produce"
  },
  {
    "name": "מנגו",
    "emoji": "🥭",
    "cat": "produce"
  },
  {
    "name": "רימון",
    "emoji": "❤️",
    "cat": "produce"
  },
  {
    "name": "תמרים",
    "emoji": "🌴",
    "cat": "produce"
  },
  {
    "name": "תאנים",
    "emoji": "🟤",
    "cat": "produce"
  },
  {
    "name": "משמש",
    "emoji": "🟠",
    "cat": "produce"
  },
  {
    "name": "גויאבה",
    "emoji": "🟢",
    "cat": "produce"
  },
  {
    "name": "פפאיה",
    "emoji": "🧡",
    "cat": "produce"
  },
  {
    "name": "שסק",
    "emoji": "🟡",
    "cat": "produce"
  },
  {
    "name": "פומלה",
    "emoji": "🍊",
    "cat": "produce"
  },
  {
    "name": "פסיפלורה",
    "emoji": "🟣",
    "cat": "produce"
  },
  {
    "name": "ליצ'י",
    "emoji": "🔴",
    "cat": "produce"
  },
  {
    "name": "חבוש",
    "emoji": "🟡",
    "cat": "produce"
  },
  {
    "name": "אפרסמון",
    "emoji": "🟠",
    "cat": "produce"
  },
  {
    "name": "קוקוס",
    "emoji": "🥥",
    "cat": "produce"
  },
  {
    "name": "עגבנייה",
    "emoji": "🍅",
    "cat": "produce"
  },
  {
    "name": "עגבניות שרי",
    "emoji": "🍅",
    "cat": "produce"
  },
  {
    "name": "מלפפון",
    "emoji": "🥒",
    "cat": "produce"
  },
  {
    "name": "מלפפון ישראלי",
    "emoji": "🥒",
    "cat": "produce"
  },
  {
    "name": "פלפל אדום",
    "emoji": "🫑",
    "cat": "produce"
  },
  {
    "name": "פלפל צהוב",
    "emoji": "🫑",
    "cat": "produce"
  },
  {
    "name": "פלפל ירוק",
    "emoji": "🫑",
    "cat": "produce"
  },
  {
    "name": "פלפל כתום",
    "emoji": "🫑",
    "cat": "produce"
  },
  {
    "name": "פלפל חריף",
    "emoji": "🌶️",
    "cat": "produce"
  },
  {
    "name": "בצל",
    "emoji": "🧅",
    "cat": "produce"
  },
  {
    "name": "בצל סגול",
    "emoji": "🧅",
    "cat": "produce"
  },
  {
    "name": "בצל ירוק",
    "emoji": "🌱",
    "cat": "produce"
  },
  {
    "name": "שום",
    "emoji": "🧄",
    "cat": "produce"
  },
  {
    "name": "תפוח אדמה",
    "emoji": "🥔",
    "cat": "produce"
  },
  {
    "name": "בטטה",
    "emoji": "🍠",
    "cat": "produce"
  },
  {
    "name": "גזר",
    "emoji": "🥕",
    "cat": "produce"
  },
  {
    "name": "כרוב",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "כרוב אדום",
    "emoji": "🟣",
    "cat": "produce"
  },
  {
    "name": "חסה",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "חסה אייסברג",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "רוקט",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "תרד",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "עלי בייבי",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "ברוקולי",
    "emoji": "🥦",
    "cat": "produce"
  },
  {
    "name": "כרובית",
    "emoji": "🥦",
    "cat": "produce"
  },
  {
    "name": "קישוא",
    "emoji": "🥒",
    "cat": "produce"
  },
  {
    "name": "חציל",
    "emoji": "🍆",
    "cat": "produce"
  },
  {
    "name": "תירס",
    "emoji": "🌽",
    "cat": "produce"
  },
  {
    "name": "פטריות",
    "emoji": "🍄",
    "cat": "produce"
  },
  {
    "name": "פטריות פורטובלו",
    "emoji": "🍄",
    "cat": "produce"
  },
  {
    "name": "שעועית ירוקה",
    "emoji": "🟢",
    "cat": "produce"
  },
  {
    "name": "אפונה תרמילים",
    "emoji": "🟢",
    "cat": "produce"
  },
  {
    "name": "סלרי",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "כרישה",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "צנון",
    "emoji": "🌸",
    "cat": "produce"
  },
  {
    "name": "צנונית",
    "emoji": "🌸",
    "cat": "produce"
  },
  {
    "name": "סלק",
    "emoji": "🟣",
    "cat": "produce"
  },
  {
    "name": "דלעת",
    "emoji": "🎃",
    "cat": "produce"
  },
  {
    "name": "דלורית",
    "emoji": "🎃",
    "cat": "produce"
  },
  {
    "name": "ארטישוק",
    "emoji": "🟢",
    "cat": "produce"
  },
  {
    "name": "במיה",
    "emoji": "🟢",
    "cat": "produce"
  },
  {
    "name": "קולורבי",
    "emoji": "🟢",
    "cat": "produce"
  },
  {
    "name": "שומר",
    "emoji": "🌿",
    "cat": "produce"
  },
  {
    "name": "נבטים",
    "emoji": "🌱",
    "cat": "produce"
  },
  {
    "name": "ג'ינג'ר",
    "emoji": "🫚",
    "cat": "produce"
  },
  {
    "name": "פטרוזיליה",
    "emoji": "🌿",
    "cat": "produce"
  },
  {
    "name": "כוסברה",
    "emoji": "🌿",
    "cat": "produce"
  },
  {
    "name": "שמיר",
    "emoji": "🌿",
    "cat": "produce"
  },
  {
    "name": "בזיליקום",
    "emoji": "🌿",
    "cat": "produce"
  },
  {
    "name": "נענע",
    "emoji": "🌿",
    "cat": "produce"
  },
  {
    "name": "בצל שאלוט",
    "emoji": "🧅",
    "cat": "produce"
  },
  {
    "name": "מנגולד",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "כרוב ניצנים",
    "emoji": "🥬",
    "cat": "produce"
  },
  {
    "name": "לוביה",
    "emoji": "🟢",
    "cat": "produce"
  },
  {
    "name": "עגבניות חממה",
    "emoji": "🍅",
    "cat": "produce"
  },
  {
    "name": "לחם",
    "emoji": "🍞",
    "cat": "bakery"
  },
  {
    "name": "לחם פרוס",
    "emoji": "🍞",
    "cat": "bakery"
  },
  {
    "name": "לחם מלא",
    "emoji": "🍞",
    "cat": "bakery"
  },
  {
    "name": "לחם שיפון",
    "emoji": "🍞",
    "cat": "bakery"
  },
  {
    "name": "לחם מחמצת",
    "emoji": "🍞",
    "cat": "bakery"
  },
  {
    "name": "חלה",
    "emoji": "🥖",
    "cat": "bakery"
  },
  {
    "name": "פיתות",
    "emoji": "🫓",
    "cat": "bakery"
  },
  {
    "name": "לאפות",
    "emoji": "🫓",
    "cat": "bakery"
  },
  {
    "name": "בגט",
    "emoji": "🥖",
    "cat": "bakery"
  },
  {
    "name": "לחמניות",
    "emoji": "🥯",
    "cat": "bakery"
  },
  {
    "name": "קרואסון",
    "emoji": "🥐",
    "cat": "bakery"
  },
  {
    "name": "עוגה",
    "emoji": "🍰",
    "cat": "bakery"
  },
  {
    "name": "עוגיות",
    "emoji": "🍪",
    "cat": "bakery"
  },
  {
    "name": "בייגלה",
    "emoji": "🥨",
    "cat": "bakery"
  },
  {
    "name": "קרקרים",
    "emoji": "🍘",
    "cat": "bakery"
  },
  {
    "name": "מצות",
    "emoji": "🍞",
    "cat": "bakery"
  },
  {
    "name": "בורקס",
    "emoji": "🥟",
    "cat": "bakery"
  },
  {
    "name": "מלאווח",
    "emoji": "🫓",
    "cat": "bakery"
  },
  {
    "name": "ג'חנון",
    "emoji": "🥐",
    "cat": "bakery"
  },
  {
    "name": "בצק עלים",
    "emoji": "🥐",
    "cat": "bakery"
  },
  {
    "name": "לחם קל",
    "emoji": "🍞",
    "cat": "bakery"
  },
  {
    "name": "עוגת שמרים",
    "emoji": "🍰",
    "cat": "bakery"
  },
  {
    "name": "רוגלך",
    "emoji": "🥐",
    "cat": "bakery"
  },
  {
    "name": "סופגניות",
    "emoji": "🍩",
    "cat": "bakery"
  },
  {
    "name": "פיתות מלאות",
    "emoji": "🫓",
    "cat": "bakery"
  },
  {
    "name": "לחם כוסמין",
    "emoji": "🍞",
    "cat": "bakery"
  },
  {
    "name": "חלב",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "חלב 3%",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "חלב 1%",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "חלב דל לקטוז",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "חלב שקדים",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "חלב סויה",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "חלב שיבולת שועל",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "קוטג'",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "קוטג' 5%",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "קוטג' 9%",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "לבן",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "יוגורט",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "יוגורט יווני",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "שמנת מתוקה",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "שמנת חמוצה",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "שמנת לבישול",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "גבינה צהובה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "גבינה לבנה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "גבינת עיזים",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "מוצרלה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "פטה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "בולגרית",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "צפתית",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "גאודה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "פרמזן",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "גבינת שמנת",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "לאבנה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "גבינה כחולה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "חמאה",
    "emoji": "🧈",
    "cat": "dairy"
  },
  {
    "name": "מרגרינה",
    "emoji": "🧈",
    "cat": "dairy"
  },
  {
    "name": "ביצים",
    "emoji": "🥚",
    "cat": "dairy"
  },
  {
    "name": "ביצי חופש",
    "emoji": "🥚",
    "cat": "dairy"
  },
  {
    "name": "קצפת",
    "emoji": "🍦",
    "cat": "dairy"
  },
  {
    "name": "ריקוטה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "מסקרפונה",
    "emoji": "🧀",
    "cat": "dairy"
  },
  {
    "name": "שוקו",
    "emoji": "🍫",
    "cat": "dairy"
  },
  {
    "name": "מעדן",
    "emoji": "🍮",
    "cat": "dairy"
  },
  {
    "name": "אשל",
    "emoji": "🥛",
    "cat": "dairy"
  },
  {
    "name": "עוף",
    "emoji": "🐔",
    "cat": "meat"
  },
  {
    "name": "חזה עוף",
    "emoji": "🍗",
    "cat": "meat"
  },
  {
    "name": "שוקי עוף",
    "emoji": "🍗",
    "cat": "meat"
  },
  {
    "name": "כנפיים",
    "emoji": "🍗",
    "cat": "meat"
  },
  {
    "name": "הודו",
    "emoji": "🦃",
    "cat": "meat"
  },
  {
    "name": "בקר",
    "emoji": "🥩",
    "cat": "meat"
  },
  {
    "name": "סינטה",
    "emoji": "🥩",
    "cat": "meat"
  },
  {
    "name": "אנטריקוט",
    "emoji": "🥩",
    "cat": "meat"
  },
  {
    "name": "המבורגר",
    "emoji": "🍔",
    "cat": "meat"
  },
  {
    "name": "בשר טחון",
    "emoji": "🥩",
    "cat": "meat"
  },
  {
    "name": "כבש",
    "emoji": "🍖",
    "cat": "meat"
  },
  {
    "name": "שניצל",
    "emoji": "🍗",
    "cat": "meat"
  },
  {
    "name": "נקניקיות",
    "emoji": "🌭",
    "cat": "meat"
  },
  {
    "name": "נקניק",
    "emoji": "🌭",
    "cat": "meat"
  },
  {
    "name": "סלמי",
    "emoji": "🥓",
    "cat": "meat"
  },
  {
    "name": "פסטרמה",
    "emoji": "🥓",
    "cat": "meat"
  },
  {
    "name": "בייקון",
    "emoji": "🥓",
    "cat": "meat"
  },
  {
    "name": "סלמון",
    "emoji": "🍣",
    "cat": "meat"
  },
  {
    "name": "טונה טרייה",
    "emoji": "🐟",
    "cat": "meat"
  },
  {
    "name": "דג",
    "emoji": "🐟",
    "cat": "meat"
  },
  {
    "name": "פילה דג",
    "emoji": "🐟",
    "cat": "meat"
  },
  {
    "name": "לברק",
    "emoji": "🐟",
    "cat": "meat"
  },
  {
    "name": "דניס",
    "emoji": "🐟",
    "cat": "meat"
  },
  {
    "name": "אמנון",
    "emoji": "🐟",
    "cat": "meat"
  },
  {
    "name": "סרדינים",
    "emoji": "🐟",
    "cat": "meat"
  },
  {
    "name": "שרימפס",
    "emoji": "🦐",
    "cat": "meat"
  },
  {
    "name": "כבד עוף",
    "emoji": "🍗",
    "cat": "meat"
  },
  {
    "name": "שווארמה",
    "emoji": "🌯",
    "cat": "meat"
  },
  {
    "name": "קבב",
    "emoji": "🍖",
    "cat": "meat"
  },
  {
    "name": "המבורגר מן הצומח",
    "emoji": "🍔",
    "cat": "meat"
  },
  {
    "name": "שניצל מן הצומח",
    "emoji": "🥬",
    "cat": "meat"
  },
  {
    "name": "פילה סלמון",
    "emoji": "🍣",
    "cat": "meat"
  },
  {
    "name": "ירקות קפואים",
    "emoji": "❄️",
    "cat": "frozen"
  },
  {
    "name": "אפונה קפואה",
    "emoji": "❄️",
    "cat": "frozen"
  },
  {
    "name": "תירס קפוא",
    "emoji": "🌽",
    "cat": "frozen"
  },
  {
    "name": "תפוחי אדמה קפואים",
    "emoji": "🥔",
    "cat": "frozen"
  },
  {
    "name": "צ'יפס קפוא",
    "emoji": "🍟",
    "cat": "frozen"
  },
  {
    "name": "פיצה קפואה",
    "emoji": "🍕",
    "cat": "frozen"
  },
  {
    "name": "שניצל קפוא",
    "emoji": "❄️",
    "cat": "frozen"
  },
  {
    "name": "דגים קפואים",
    "emoji": "🐟",
    "cat": "frozen"
  },
  {
    "name": "גלידה",
    "emoji": "🍦",
    "cat": "frozen"
  },
  {
    "name": "ארטיק",
    "emoji": "🍦",
    "cat": "frozen"
  },
  {
    "name": "בצק קפוא",
    "emoji": "❄️",
    "cat": "frozen"
  },
  {
    "name": "בורקס קפוא",
    "emoji": "🥟",
    "cat": "frozen"
  },
  {
    "name": "פירות יער קפואים",
    "emoji": "🫐",
    "cat": "frozen"
  },
  {
    "name": "בצק עלים קפוא",
    "emoji": "❄️",
    "cat": "frozen"
  },
  {
    "name": "כדורי פלאפל",
    "emoji": "🧆",
    "cat": "frozen"
  },
  {
    "name": "המבורגר קפוא",
    "emoji": "🍔",
    "cat": "frozen"
  },
  {
    "name": "עלי גפן קפואים",
    "emoji": "🍃",
    "cat": "frozen"
  },
  {
    "name": "שעועית קפואה",
    "emoji": "❄️",
    "cat": "frozen"
  },
  {
    "name": "פילה דג קפוא",
    "emoji": "🐟",
    "cat": "frozen"
  },
  {
    "name": "ירקות מעורבים קפואים",
    "emoji": "🥦",
    "cat": "frozen"
  },
  {
    "name": "כיסונים קפואים",
    "emoji": "🥟",
    "cat": "frozen"
  },
  {
    "name": "אורז",
    "emoji": "🍚",
    "cat": "pantry"
  },
  {
    "name": "אורז בסמטי",
    "emoji": "🍚",
    "cat": "pantry"
  },
  {
    "name": "אורז מלא",
    "emoji": "🍚",
    "cat": "pantry"
  },
  {
    "name": "אורז עגול",
    "emoji": "🍚",
    "cat": "pantry"
  },
  {
    "name": "פסטה",
    "emoji": "🍝",
    "cat": "pantry"
  },
  {
    "name": "ספגטי",
    "emoji": "🍝",
    "cat": "pantry"
  },
  {
    "name": "פנה",
    "emoji": "🍝",
    "cat": "pantry"
  },
  {
    "name": "פסטה מלאה",
    "emoji": "🍝",
    "cat": "pantry"
  },
  {
    "name": "קוסקוס",
    "emoji": "🌾",
    "cat": "pantry"
  },
  {
    "name": "בורגול",
    "emoji": "🌾",
    "cat": "pantry"
  },
  {
    "name": "קינואה",
    "emoji": "🌾",
    "cat": "pantry"
  },
  {
    "name": "פתיתים",
    "emoji": "🌾",
    "cat": "pantry"
  },
  {
    "name": "עדשים",
    "emoji": "🫘",
    "cat": "pantry"
  },
  {
    "name": "עדשים אדומות",
    "emoji": "🫘",
    "cat": "pantry"
  },
  {
    "name": "חומוס יבש",
    "emoji": "🫘",
    "cat": "pantry"
  },
  {
    "name": "שעועית יבשה",
    "emoji": "🫘",
    "cat": "pantry"
  },
  {
    "name": "גרגירי חומוס",
    "emoji": "🫘",
    "cat": "pantry"
  },
  {
    "name": "טחינה",
    "emoji": "🫙",
    "cat": "pantry"
  },
  {
    "name": "חומוס מוכן",
    "emoji": "🧆",
    "cat": "pantry"
  },
  {
    "name": "פלאפל",
    "emoji": "🧆",
    "cat": "pantry"
  },
  {
    "name": "שמן זית",
    "emoji": "🫒",
    "cat": "pantry"
  },
  {
    "name": "שמן קנולה",
    "emoji": "🫙",
    "cat": "pantry"
  },
  {
    "name": "שמן חמניות",
    "emoji": "🌻",
    "cat": "pantry"
  },
  {
    "name": "קמח",
    "emoji": "🌾",
    "cat": "pantry"
  },
  {
    "name": "קמח מלא",
    "emoji": "🌾",
    "cat": "pantry"
  },
  {
    "name": "סוכר",
    "emoji": "🧂",
    "cat": "pantry"
  },
  {
    "name": "סוכר חום",
    "emoji": "🟤",
    "cat": "pantry"
  },
  {
    "name": "דבש",
    "emoji": "🍯",
    "cat": "pantry"
  },
  {
    "name": "ריבה",
    "emoji": "🍓",
    "cat": "pantry"
  },
  {
    "name": "ממרח שוקולד",
    "emoji": "🍫",
    "cat": "pantry"
  },
  {
    "name": "חמאת בוטנים",
    "emoji": "🥜",
    "cat": "pantry"
  },
  {
    "name": "עגבניות משומרות",
    "emoji": "🍅",
    "cat": "pantry"
  },
  {
    "name": "טונה בקופסה",
    "emoji": "🐟",
    "cat": "pantry"
  },
  {
    "name": "תירס שימורים",
    "emoji": "🌽",
    "cat": "pantry"
  },
  {
    "name": "זיתים",
    "emoji": "🫒",
    "cat": "pantry"
  },
  {
    "name": "מלפפונים חמוצים",
    "emoji": "🥒",
    "cat": "pantry"
  },
  {
    "name": "שיבולת שועל",
    "emoji": "🥣",
    "cat": "pantry"
  },
  {
    "name": "קורנפלקס",
    "emoji": "🥣",
    "cat": "pantry"
  },
  {
    "name": "גרנולה",
    "emoji": "🥣",
    "cat": "pantry"
  },
  {
    "name": "פירורי לחם",
    "emoji": "🍞",
    "cat": "pantry"
  },
  {
    "name": "אבקת אפייה",
    "emoji": "🥄",
    "cat": "pantry"
  },
  {
    "name": "סודה לשתייה",
    "emoji": "🥄",
    "cat": "pantry"
  },
  {
    "name": "שמרים",
    "emoji": "🍞",
    "cat": "pantry"
  },
  {
    "name": "נודלס",
    "emoji": "🍜",
    "cat": "pantry"
  },
  {
    "name": "אטריות",
    "emoji": "🍜",
    "cat": "pantry"
  },
  {
    "name": "רסק עגבניות",
    "emoji": "🍅",
    "cat": "pantry"
  },
  {
    "name": "טחינה גולמית",
    "emoji": "🫙",
    "cat": "pantry"
  },
  {
    "name": "סילאן",
    "emoji": "🍯",
    "cat": "pantry"
  },
  {
    "name": "קוקוס טחון",
    "emoji": "🥥",
    "cat": "pantry"
  },
  {
    "name": "שומשום",
    "emoji": "⚪",
    "cat": "pantry"
  },
  {
    "name": "שקדים",
    "emoji": "🥜",
    "cat": "pantry"
  },
  {
    "name": "קשיו",
    "emoji": "🥜",
    "cat": "pantry"
  },
  {
    "name": "אגוזי מלך",
    "emoji": "🥜",
    "cat": "pantry"
  },
  {
    "name": "פיסטוקים",
    "emoji": "🥜",
    "cat": "pantry"
  },
  {
    "name": "צימוקים",
    "emoji": "🍇",
    "cat": "pantry"
  },
  {
    "name": "חמוציות",
    "emoji": "🔴",
    "cat": "pantry"
  },
  {
    "name": "פיצוחים",
    "emoji": "🥜",
    "cat": "pantry"
  },
  {
    "name": "קפה",
    "emoji": "☕",
    "cat": "pantry"
  },
  {
    "name": "תה",
    "emoji": "🍵",
    "cat": "pantry"
  },
  {
    "name": "קקאו",
    "emoji": "🍫",
    "cat": "pantry"
  },
  {
    "name": "נס קפה",
    "emoji": "☕",
    "cat": "pantry"
  },
  {
    "name": "קפה טחון",
    "emoji": "☕",
    "cat": "pantry"
  },
  {
    "name": "גריסי פנינה",
    "emoji": "🌾",
    "cat": "pantry"
  },
  {
    "name": "שעועית אפויה",
    "emoji": "🫘",
    "cat": "pantry"
  },
  {
    "name": "חומוס בשימורים",
    "emoji": "🫘",
    "cat": "pantry"
  },
  {
    "name": "אורז פרסי",
    "emoji": "🍚",
    "cat": "pantry"
  },
  {
    "name": "קמח תופח",
    "emoji": "🌾",
    "cat": "pantry"
  },
  {
    "name": "סוכר וניל",
    "emoji": "🧂",
    "cat": "pantry"
  },
  {
    "name": "שימורים מעורבים",
    "emoji": "🥫",
    "cat": "pantry"
  },
  {
    "name": "רסק עגבניות מרוכז",
    "emoji": "🍅",
    "cat": "pantry"
  },
  {
    "name": "מלח גס",
    "emoji": "🧂",
    "cat": "spices"
  },
  {
    "name": "פלפל שחור",
    "emoji": "🧂",
    "cat": "spices"
  },
  {
    "name": "פפריקה",
    "emoji": "🌶️",
    "cat": "spices"
  },
  {
    "name": "כמון",
    "emoji": "🌿",
    "cat": "spices"
  },
  {
    "name": "כורכום",
    "emoji": "🟡",
    "cat": "spices"
  },
  {
    "name": "קינמון",
    "emoji": "🟤",
    "cat": "spices"
  },
  {
    "name": "זעתר",
    "emoji": "🌿",
    "cat": "spices"
  },
  {
    "name": "אורגנו יבש",
    "emoji": "🌿",
    "cat": "spices"
  },
  {
    "name": "עלי דפנה",
    "emoji": "🍃",
    "cat": "spices"
  },
  {
    "name": "צ'ילי יבש",
    "emoji": "🌶️",
    "cat": "spices"
  },
  {
    "name": "שום גבישי",
    "emoji": "🧄",
    "cat": "spices"
  },
  {
    "name": "בצל גבישי",
    "emoji": "🧅",
    "cat": "spices"
  },
  {
    "name": "קטשופ",
    "emoji": "🍅",
    "cat": "spices"
  },
  {
    "name": "מיונז",
    "emoji": "🤍",
    "cat": "spices"
  },
  {
    "name": "חרדל",
    "emoji": "💛",
    "cat": "spices"
  },
  {
    "name": "רוטב סויה",
    "emoji": "🥢",
    "cat": "spices"
  },
  {
    "name": "חומץ",
    "emoji": "🍾",
    "cat": "spices"
  },
  {
    "name": "חומץ בלסמי",
    "emoji": "🍾",
    "cat": "spices"
  },
  {
    "name": "רוטב צ'ילי",
    "emoji": "🌶️",
    "cat": "spices"
  },
  {
    "name": "רוטב ברביקיו",
    "emoji": "🍖",
    "cat": "spices"
  },
  {
    "name": "פסטו",
    "emoji": "🌿",
    "cat": "spices"
  },
  {
    "name": "עמבה",
    "emoji": "🥭",
    "cat": "spices"
  },
  {
    "name": "סחוג",
    "emoji": "🌶️",
    "cat": "spices"
  },
  {
    "name": "חריסה",
    "emoji": "🌶️",
    "cat": "spices"
  },
  {
    "name": "אבקת שום",
    "emoji": "🧄",
    "cat": "spices"
  },
  {
    "name": "בהרט",
    "emoji": "🧂",
    "cat": "spices"
  },
  {
    "name": "אבקת מרק",
    "emoji": "🥄",
    "cat": "spices"
  },
  {
    "name": "קוביות מרק",
    "emoji": "🟧",
    "cat": "spices"
  },
  {
    "name": "רוטב עגבניות",
    "emoji": "🍅",
    "cat": "spices"
  },
  {
    "name": "רוטב פסטה",
    "emoji": "🍝",
    "cat": "spices"
  },
  {
    "name": "טבסקו",
    "emoji": "🌶️",
    "cat": "spices"
  },
  {
    "name": "שום כתוש",
    "emoji": "🧄",
    "cat": "spices"
  },
  {
    "name": "מיץ לימון משומר",
    "emoji": "🍋",
    "cat": "spices"
  },
  {
    "name": "מלח לימון",
    "emoji": "🍋",
    "cat": "spices"
  },
  {
    "name": "תערובת תבלינים לגריל",
    "emoji": "🧂",
    "cat": "spices"
  },
  {
    "name": "סחוג ירוק",
    "emoji": "🌿",
    "cat": "spices"
  },
  {
    "name": "במבה",
    "emoji": "🥜",
    "cat": "snacks"
  },
  {
    "name": "ביסלי",
    "emoji": "🥨",
    "cat": "snacks"
  },
  {
    "name": "חטיף צ'יפס",
    "emoji": "🍟",
    "cat": "snacks"
  },
  {
    "name": "פופקורן",
    "emoji": "🍿",
    "cat": "snacks"
  },
  {
    "name": "שוקולד",
    "emoji": "🍫",
    "cat": "snacks"
  },
  {
    "name": "חטיף שוקולד",
    "emoji": "🍫",
    "cat": "snacks"
  },
  {
    "name": "שוקולד מריר",
    "emoji": "🍫",
    "cat": "snacks"
  },
  {
    "name": "שוקולד חלב",
    "emoji": "🍫",
    "cat": "snacks"
  },
  {
    "name": "וופל",
    "emoji": "🧇",
    "cat": "snacks"
  },
  {
    "name": "עוגיות חמאה",
    "emoji": "🍪",
    "cat": "snacks"
  },
  {
    "name": "ביסקוויטים",
    "emoji": "🍪",
    "cat": "snacks"
  },
  {
    "name": "מסטיק",
    "emoji": "🍬",
    "cat": "snacks"
  },
  {
    "name": "סוכריות",
    "emoji": "🍬",
    "cat": "snacks"
  },
  {
    "name": "חלבה",
    "emoji": "🟤",
    "cat": "snacks"
  },
  {
    "name": "גרעינים",
    "emoji": "🌻",
    "cat": "snacks"
  },
  {
    "name": "חטיף אנרגיה",
    "emoji": "🥜",
    "cat": "snacks"
  },
  {
    "name": "פריכיות",
    "emoji": "🍘",
    "cat": "snacks"
  },
  {
    "name": "אפרופו",
    "emoji": "🌽",
    "cat": "snacks"
  },
  {
    "name": "קליק",
    "emoji": "🍫",
    "cat": "snacks"
  },
  {
    "name": "כיף כף",
    "emoji": "🍫",
    "cat": "snacks"
  },
  {
    "name": "טעמי",
    "emoji": "🍫",
    "cat": "snacks"
  },
  {
    "name": "אוראו",
    "emoji": "🍪",
    "cat": "snacks"
  },
  {
    "name": "חטיף תמרים",
    "emoji": "🌴",
    "cat": "snacks"
  },
  {
    "name": "גלילי וופל",
    "emoji": "🍪",
    "cat": "snacks"
  },
  {
    "name": "במבה חלבה",
    "emoji": "🥜",
    "cat": "snacks"
  },
  {
    "name": "ביסלי גריל",
    "emoji": "🥨",
    "cat": "snacks"
  },
  {
    "name": "חטיף דגנים",
    "emoji": "🥣",
    "cat": "snacks"
  },
  {
    "name": "שקית חטיפים מעורבת",
    "emoji": "🍿",
    "cat": "snacks"
  },
  {
    "name": "מים",
    "emoji": "💧",
    "cat": "drinks"
  },
  {
    "name": "מים מינרליים",
    "emoji": "💧",
    "cat": "drinks"
  },
  {
    "name": "סודה",
    "emoji": "🥤",
    "cat": "drinks"
  },
  {
    "name": "קולה",
    "emoji": "🥤",
    "cat": "drinks"
  },
  {
    "name": "משקה מוגז",
    "emoji": "🥤",
    "cat": "drinks"
  },
  {
    "name": "מיץ תפוזים",
    "emoji": "🍊",
    "cat": "drinks"
  },
  {
    "name": "מיץ תפוחים",
    "emoji": "🍎",
    "cat": "drinks"
  },
  {
    "name": "לימונדה",
    "emoji": "🍋",
    "cat": "drinks"
  },
  {
    "name": "אייס תה",
    "emoji": "🍵",
    "cat": "drinks"
  },
  {
    "name": "בירה",
    "emoji": "🍺",
    "cat": "drinks"
  },
  {
    "name": "יין אדום",
    "emoji": "🍷",
    "cat": "drinks"
  },
  {
    "name": "יין לבן",
    "emoji": "🥂",
    "cat": "drinks"
  },
  {
    "name": "משקה אנרגיה",
    "emoji": "⚡",
    "cat": "drinks"
  },
  {
    "name": "מים בטעמים",
    "emoji": "💧",
    "cat": "drinks"
  },
  {
    "name": "ספרייט",
    "emoji": "🥤",
    "cat": "drinks"
  },
  {
    "name": "תה קר",
    "emoji": "🍵",
    "cat": "drinks"
  },
  {
    "name": "מיץ ענבים",
    "emoji": "🍇",
    "cat": "drinks"
  },
  {
    "name": "מים מוגזים",
    "emoji": "🫧",
    "cat": "drinks"
  },
  {
    "name": "מיץ לימונענע",
    "emoji": "🍋",
    "cat": "drinks"
  },
  {
    "name": "משקה שקדים",
    "emoji": "🥛",
    "cat": "drinks"
  },
  {
    "name": "חיתולים",
    "emoji": "🍼",
    "cat": "baby"
  },
  {
    "name": "מגבונים לתינוק",
    "emoji": "🍼",
    "cat": "baby"
  },
  {
    "name": "תרכובת מזון לתינוקות",
    "emoji": "🍼",
    "cat": "baby"
  },
  {
    "name": "מחית תינוקות",
    "emoji": "🥣",
    "cat": "baby"
  },
  {
    "name": "דייסת תינוקות",
    "emoji": "🥣",
    "cat": "baby"
  },
  {
    "name": "בקבוק תינוק",
    "emoji": "🍼",
    "cat": "baby"
  },
  {
    "name": "מוצץ",
    "emoji": "🍼",
    "cat": "baby"
  },
  {
    "name": "משחת החתלה",
    "emoji": "🧴",
    "cat": "baby"
  },
  {
    "name": "אוכל תינוקות",
    "emoji": "🥣",
    "cat": "baby"
  },
  {
    "name": "מחית פירות",
    "emoji": "🍑",
    "cat": "baby"
  },
  {
    "name": "מחית ירקות",
    "emoji": "🥕",
    "cat": "baby"
  },
  {
    "name": "מגבונים לחים",
    "emoji": "🧻",
    "cat": "baby"
  },
  {
    "name": "קרם תינוקות",
    "emoji": "🧴",
    "cat": "baby"
  },
  {
    "name": "חיתולי שחייה",
    "emoji": "🍼",
    "cat": "baby"
  },
  {
    "name": "סבון כלים",
    "emoji": "🧽",
    "cat": "cleaning"
  },
  {
    "name": "אבקת כביסה",
    "emoji": "🧺",
    "cat": "cleaning"
  },
  {
    "name": "ג'ל כביסה",
    "emoji": "🧺",
    "cat": "cleaning"
  },
  {
    "name": "מרכך כביסה",
    "emoji": "🧺",
    "cat": "cleaning"
  },
  {
    "name": "אקונומיקה",
    "emoji": "🧴",
    "cat": "cleaning"
  },
  {
    "name": "חומר ניקוי רצפות",
    "emoji": "🧹",
    "cat": "cleaning"
  },
  {
    "name": "נייר סופג",
    "emoji": "🧻",
    "cat": "cleaning"
  },
  {
    "name": "נייר טואלט",
    "emoji": "🧻",
    "cat": "cleaning"
  },
  {
    "name": "שקיות אשפה",
    "emoji": "🗑️",
    "cat": "cleaning"
  },
  {
    "name": "ספוג כלים",
    "emoji": "🧽",
    "cat": "cleaning"
  },
  {
    "name": "מטליות מיקרופייבר",
    "emoji": "✨",
    "cat": "cleaning"
  },
  {
    "name": "מטהר אוויר",
    "emoji": "🌸",
    "cat": "cleaning"
  },
  {
    "name": "נוזל חלונות",
    "emoji": "🪟",
    "cat": "cleaning"
  },
  {
    "name": "קפסולות כביסה",
    "emoji": "🧺",
    "cat": "cleaning"
  },
  {
    "name": "כפפות חד־פעמיות",
    "emoji": "🧤",
    "cat": "cleaning"
  },
  {
    "name": "ניילון נצמד",
    "emoji": "📦",
    "cat": "cleaning"
  },
  {
    "name": "נייר אלומיניום",
    "emoji": "📦",
    "cat": "cleaning"
  },
  {
    "name": "נייר אפייה",
    "emoji": "📄",
    "cat": "cleaning"
  },
  {
    "name": "שקיות אוכל",
    "emoji": "🛍️",
    "cat": "cleaning"
  },
  {
    "name": "מגבונים לניקוי",
    "emoji": "🧻",
    "cat": "cleaning"
  },
  {
    "name": "פתח סתימות",
    "emoji": "🔧",
    "cat": "cleaning"
  },
  {
    "name": "כפפות גומי",
    "emoji": "🧤",
    "cat": "cleaning"
  },
  {
    "name": "סחבה",
    "emoji": "🧹",
    "cat": "cleaning"
  },
  {
    "name": "מברשת כלים",
    "emoji": "🧹",
    "cat": "cleaning"
  },
  {
    "name": "שמפו",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "מרכך שיער",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "סבון רחצה",
    "emoji": "🧼",
    "cat": "toiletries"
  },
  {
    "name": "משחת שיניים",
    "emoji": "🪥",
    "cat": "toiletries"
  },
  {
    "name": "מברשת שיניים",
    "emoji": "🪥",
    "cat": "toiletries"
  },
  {
    "name": "חוט דנטלי",
    "emoji": "🧵",
    "cat": "toiletries"
  },
  {
    "name": "דאודורנט",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "קרם גוף",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "קרם ידיים",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "תחליב רחצה",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "סכיני גילוח",
    "emoji": "🪒",
    "cat": "toiletries"
  },
  {
    "name": "קצף גילוח",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "צמר גפן",
    "emoji": "☁️",
    "cat": "toiletries"
  },
  {
    "name": "מקלוני אוזניים",
    "emoji": "👂",
    "cat": "toiletries"
  },
  {
    "name": "טישו",
    "emoji": "🧻",
    "cat": "toiletries"
  },
  {
    "name": "תחבושות היגייניות",
    "emoji": "📦",
    "cat": "toiletries"
  },
  {
    "name": "מי פה",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "ג'ל רחצה",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "אלכוהול לחיטוי",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "פלסטרים",
    "emoji": "🩹",
    "cat": "toiletries"
  },
  {
    "name": "קרם פנים",
    "emoji": "🧴",
    "cat": "toiletries"
  },
  {
    "name": "קרם הגנה",
    "emoji": "☀️",
    "cat": "toiletries"
  },
  {
    "name": "מגני תחתון",
    "emoji": "📦",
    "cat": "toiletries"
  },
  {
    "name": "שמפו יבש",
    "emoji": "🧴",
    "cat": "toiletries"
  }
];
