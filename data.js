/*
  Family tree database. Open index.html in a browser to see it.
  The value assigned below is strict JSON (double quotes, no comments, no trailing commas).

  EVIDENCE RULES
  - Every name, fact and family link has "status" and "sources" (a list of source ids).
      "documented"  a document or archive record says so (source kind: document, record, grave, photo, book)
      "family"      a relative told us (source kind: interview; say who and when)
      "guess"       an inference, a record that matches only by name, or an unsourced online tree (Geni, MyHeritage...)
  - Never present a guess as documented. A record found in an archive stays "guess" and becomes a
    "confirm" question until the user has checked parents' names, ages and places and confirmed it.
  - Old lists often misspell names and get ages wrong: keep the record's spelling as a "variant" name
    and the age exactly as written in "age".

  FORMATS
  - Dates: "1932", "1932-05", "1932-05-14", "~1932" about, "<1940" before, ">1920" after, "1930/1934" between.
    The date as written (Hebrew calendar, original language) goes in "dateText".
  - Person: {"id","sex":"M|F|U","living":true|false|null,"label","noGaps","names":[...],"facts":[...],"notes"}
    "label" is shown while the name is unknown ("Your mother"); "noGaps" leaves the person out of the gap list.
  - Name: {"kind","he","latin","status","sources","note"}; the first name is the main one.
    kind: birth | hebrew | religious | maiden | married | changed | nickname | variant | aka
  - Fact: {"type","date","dateText","place","from","via","ship","age","value","status","sources","note"}
    type: birth, death, burial, immigration, emigration, residence, occupation, military, education,
    namechange, citizenship, other. place/from/via are place ids. value is free text (cemetery and plot, job...).
  - Relation: {"type":"parent","parent","child","kind":"birth|adoptive|step","status","sources","note"}
              {"type":"spouse","a","b","date","dateText","place","status","sources","note"}
  - Place: {"id","name":"Town, Country","he","lat","lng","note"}; note old names and border changes.
  - Source: {"id","kind","title","date","dateText","repository","ref","url","files":["documents/..."],
             "language","holder","people":[ids],"transcription","translation","note"}
    kind: document | record | grave | photo | book | interview | website | other
  - Question: {"id","kind":"ask|confirm|research","text","people":[ids],"ask":"who to ask",
               "record":"source id (confirm)","fits","conflicts","status":"open|answered|closed","answer","sources"}
  - Log: {"date","where","url","query","result","people":[ids],"sources":[ids]}; log searches that found nothing too.
  - Story: {"id","title","period","status":"documented|family|guess|mixed","lead","paragraphs":[...],"people":[ids],
            "sources":[ids],"image":"documents/...","open":"what is still unknown","questions":[ids],"lang":"he"}
    English versions: "title_en","period_en","lead_en","paragraphs_en","open_en". Questions: "text" (Hebrew) and "text_en".
    People may have "label_he"; meta may have "title_he".
    In story text, [S5] links a source and [[P3|name]] links a person. Hedge every guess in the wording.
*/
window.FAMILY = {
 "meta": {
  "title": "Ilan and Nelly Cohen's family",
  "title_he": "משפחת אילן ונלי כהן",
  "rootId": "P12",
  "updated": "2026-12-27"
 },
 "people": [
  {
   "id": "P1",
   "sex": "M",
   "living": false,
   "names": [
    {
     "kind": "hebrew",
     "he": "אילן כהן",
     "latin": "Ilan Cohen",
     "status": "documented",
     "sources": [
      "S18",
      "S1"
     ]
    },
    {
     "kind": "birth",
     "he": "אליהו כהן",
     "latin": "Eliyahu Cohen",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "השם הרשמי המקורי לפי המשפחה. בתעודת הזהות מ-2016 וברשומת הקבורה הוא רשום אילן."
    },
    {
     "kind": "variant",
     "he": "אלן",
     "latin": "Alain",
     "status": "documented",
     "sources": [
      "S25"
     ],
     "note": "כך נרשם ברשימת העולים של 1967."
    },
    {
     "kind": "variant",
     "he": "אילן אלה כהן",
     "latin": "Ilan Ella (?) Cohen",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "לא ברור אם “אלה” הוא שם נוסף (Q2)."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1949-02-17",
     "dateText": "י״ח בשבט התש״ט",
     "status": "documented",
     "sources": [
      "S18"
     ]
    },
    {
     "type": "birth",
     "place": "PL1",
     "note": "ההשערה נובעת מכך שעלה מתוניסיה. העיר והתאריך לא ידועים.",
     "status": "guess",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "immigration",
     "from": "PL1",
     "place": "PL13",
     "note": "ביום ההגעה היה בן 18. לפי המשפחה התאריך הוא 15.8.1967.",
     "status": "documented",
     "sources": [
      "S25",
      "S1"
     ],
     "date": "1967-08-14",
     "value": "הגיע באניה “ת. הרצל” של צים עם אמו פורטונה, עם אחיו ויליאם ועם שתי אחיות (ג׳נין ואיבון, קריאה לא ודאית). היעד שנרשם: נתניה, נורדאו."
    },
    {
     "type": "military",
     "value": "לוחם בצה״ל",
     "note": "היחידה והשנים לא ידועות.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "residence",
     "place": "PL6",
     "value": "דירת עמידר (דיור ציבורי) באברהם שפירא. גרו בה שנים רבות וגידלו בה את שלושת הילדים.",
     "note": "שנת הכניסה לדירה לא ידועה.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "death",
     "date": "2026-02-18",
     "status": "documented",
     "sources": [
      "S16",
      "S1"
     ],
     "dateText": "ב׳ באדר תשפ״ו"
    },
    {
     "type": "burial",
     "place": "PL7",
     "value": "חלקה מא, שורה 14, קבר 21",
     "status": "documented",
     "sources": [
      "S16",
      "S1"
     ],
     "date": "2026-02-19"
    }
   ],
   "notes": "תאריכי הפטירה והקבורה ומקום הקבר מתועדים ברשומת הקבורה (S16). תאריך ומקום הלידה עוד חסרים (Q3, Q26)."
  },
  {
   "id": "P2",
   "sex": "F",
   "living": false,
   "names": [
    {
     "kind": "birth",
     "he": "נלי כהן",
     "latin": "Nelly Cohen",
     "status": "documented",
     "sources": [
      "S17",
      "S1"
     ],
     "note": "שם הנעורים זהה לשם הנישואין."
    },
    {
     "kind": "variant",
     "he": "נלי",
     "status": "documented",
     "sources": [
      "S21"
     ],
     "note": "כך נכתב ברשימת העולים של 1971."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "place": "PL3",
     "note": "בתעודת הזהות כתוב רק צרפת. לפי המשפחה: פריז, מונמארטר.",
     "status": "documented",
     "sources": [
      "S17",
      "S1"
     ],
     "date": "1957-06-28",
     "dateText": "כ״ט בסיון תשי״ז"
    },
    {
     "type": "birth",
     "place": "PL14",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "לפי המשפחה נולדה בפריז, במונמארטר (רובע 18). אם הלידה הייתה בבית חולים ברובע אחר, הרשומה נמצאת שם."
    },
    {
     "type": "other",
     "value": "ממשפחה יהודית תוניסאית.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "immigration",
     "from": "PL3",
     "place": "PL8",
     "note": "ברשימה: נלי, ילידת 1957, בת. היעד שנרשם: רמלה. ביום ההגעה הייתה בת 14; לפי המשפחה עלתה בגיל 15. להורים זו הייתה העלייה השנייה.",
     "status": "documented",
     "sources": [
      "S21",
      "S1"
     ],
     "date": "1971-07-20",
     "value": "הגיעה באניה “דן” עם הוריה נסים ורחל ועם אחיה ויליאם (יליד 1950, רשום ברשימה “הי”)."
    },
    {
     "type": "residence",
     "place": "PL6",
     "value": "דירת עמידר (דיור ציבורי) באברהם שפירא. גרו בה שנים רבות וגידלו בה את שלושת הילדים.",
     "note": "שנת הכניסה לדירה לא ידועה.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "death",
     "date": "2026-04",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "burial",
     "place": "PL7",
     "value": "בית העלמין החדש, רמלה",
     "status": "family",
     "sources": [
      "S1"
     ],
     "date": "2026-04-18",
     "note": "18.4.2026 היה יום שבת, ובשבת לא קוברים. כדאי לבדוק מול רשומת הקבורה; ייתכן שזה תאריך הפטירה (Q4)."
    },
    {
     "type": "residence",
     "date": "2005-08-08",
     "place": "PL6",
     "value": "הכתובת הרשומה בספח: אברהם שפירא, רמלה.",
     "status": "documented",
     "sources": [
      "S17"
     ]
    },
    {
     "type": "citizenship",
     "value": "ישראלית",
     "status": "documented",
     "sources": [
      "S17"
     ]
    },
    {
     "type": "education",
     "place": "PL3",
     "value": "בצרפת למדה בבית ספר שאינו יהודי.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "education",
     "value": "אחרי העלייה ב-1971 נשלחה לפנימייה בישראל.",
     "note": "שם הפנימייה לא ידוע (Q55).",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "notes": "אזרחות צרפתית: לא ידוע. לידה בצרפת לבדה לא מוכיחה אזרחות; השאלה היא אם ניסים או רחל היו צרפתים ביום לידתה (ראו את הסיפור “דרכון צרפתי”)."
  },
  {
   "id": "P3",
   "sex": "M",
   "living": null,
   "label": "Ilan's father",
   "label_he": "אביו של אילן",
   "names": [
    {
     "he": "אברהם כהן",
     "latin": "Avraham (Abraham) Cohen",
     "status": "documented",
     "sources": [
      "S16",
      "S1"
     ],
     "note": "שם האב ברשומת הקבורה של אילן, והמשפחה אישרה."
    },
    {
     "kind": "variant",
     "he": "אלברט",
     "latin": "Albert",
     "status": "guess",
     "sources": [
      "S1"
     ],
     "note": "השם שנמסר בהתחלה. לפי המשפחה השם הנכון הוא אברהם."
    }
   ],
   "facts": [
    {
     "type": "occupation",
     "place": "PL1",
     "value": "להורים של אילן היה מוסך גדול בטוניס.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "other",
     "value": "לא עלה לישראל. מבין ההורים רק פורטונה עלתה מתוניסיה.",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "notes": "אביו של אילן. לא מופיע ברשימת העולים של 1967; פורטונה הגיעה עם הילדים בלעדיו [S25]. מתי ואיפה נפטר ואיפה הוא קבור לא ידוע (Q38)."
  },
  {
   "id": "P4",
   "sex": "F",
   "living": null,
   "names": [
    {
     "he": "פורטונה כהן",
     "latin": "Fortuna (Fortunée) Cohen",
     "status": "documented",
     "sources": [
      "S25",
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1910",
     "status": "documented",
     "sources": [
      "S25"
     ],
     "note": "שנת הלידה לפי רשימת העולים."
    },
    {
     "type": "occupation",
     "place": "PL1",
     "value": "להורים של אילן היה מוסך גדול בטוניס.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "immigration",
     "date": "1967-08-14",
     "from": "PL1",
     "place": "PL13",
     "status": "documented",
     "sources": [
      "S25",
      "S1"
     ],
     "value": "ראש המשפחה ברשימת האניה “ת. הרצל”, עם ויליאם, ג׳נין (?), אלן (אילן) ואיבון (?). מספר תעודת עולה 14039. היעד: נתניה, נורדאו.",
     "note": "בעמודת שם האב בשורה שלה כתוב אלברט (Q53)."
    }
   ],
   "notes": "אמו של אילן. עלתה מתוניסיה ב-1967 עם ארבעה ילדים [S25]. שם הנעורים שלה לא ידוע (Q10)."
  },
  {
   "id": "P5",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "ויליאם כהן",
     "latin": "William Cohen",
     "status": "documented",
     "sources": [
      "S25",
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1945",
     "status": "documented",
     "sources": [
      "S25"
     ],
     "note": "שנת הלידה לפי רשימת העולים."
    },
    {
     "type": "immigration",
     "date": "1967-08-14",
     "from": "PL1",
     "place": "PL13",
     "status": "documented",
     "sources": [
      "S25"
     ],
     "value": "הגיע באניה “ת. הרצל” עם פורטונה והאחים."
    }
   ],
   "notes": "אח של אילן. כדאי לשאול אותו על ההורים, על המוסך, על העלייה ועל האזרחות של המשפחה בתוניסיה."
  },
  {
   "id": "P6",
   "sex": "F",
   "living": null,
   "names": [
    {
     "he": "ג׳נט",
     "latin": "Jeannette",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "צורות לחיפוש: Jeannette, Janette, Ginette."
    },
    {
     "kind": "variant",
     "he": "ג׳נין",
     "latin": "Jeannine (?)",
     "status": "documented",
     "sources": [
      "S25",
      "S1"
     ],
     "note": "כך נרשמה ברשימת העולים של 1967. המשפחה אישרה שג׳נט עלתה עם אילן באוגוסט 1967."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1948",
     "status": "documented",
     "sources": [
      "S25"
     ],
     "note": "שנת הלידה לפי רשימת העולים."
    },
    {
     "type": "immigration",
     "date": "1967-08-14",
     "from": "PL1",
     "place": "PL13",
     "status": "documented",
     "sources": [
      "S25",
      "S1"
     ],
     "value": "הגיעה באניה “ת. הרצל” עם פורטונה והאחים."
    }
   ],
   "notes": "אחות של אילן."
  },
  {
   "id": "P7",
   "sex": "F",
   "living": false,
   "names": [
    {
     "he": "אליאן",
     "latin": "Eliane",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "השם לא ודאי."
    },
    {
     "kind": "variant",
     "he": "איוון",
     "latin": "Yvonne (?)",
     "status": "guess",
     "sources": [
      "S25",
      "S1"
     ],
     "note": "ברשימת העולים של 1967 יש בת ילידת 1950 בשם איוון. השם מוכר למשפחה, אבל לא בטוח שזו אליאן (Q53)."
    }
   ],
   "facts": [
    {
     "type": "immigration",
     "date": "1967-08-14",
     "from": "PL1",
     "place": "PL13",
     "status": "family",
     "sources": [
      "S1",
      "S25"
     ],
     "value": "לפי המשפחה אליאן עלתה עם אילן באוגוסט 1967. ברשימה מופיעה איתם בת ילידת 1950 בשם איוון."
    },
    {
     "type": "death",
     "value": "נפטרה בגיל צעיר",
     "note": "השנה והמקום לא ידועים.",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "notes": "אחות של אילן. לפי המשפחה עלתה איתו ב-1967 ונפטרה צעירה. ייתכן שזו איוון, ילידת 1950, מרשימת העולים (Q53)."
  },
  {
   "id": "P8",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "נסים כהן",
     "latin": "Nissim (Nessim) Cohen",
     "status": "documented",
     "sources": [
      "S21"
     ]
    },
    {
     "he": "ניסים כהן",
     "latin": "Nissim Cohen",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "kind": "variant",
     "he": "נסים",
     "latin": "Nissim",
     "status": "documented",
     "sources": [
      "S17"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1916",
     "status": "documented",
     "sources": [
      "S21"
     ],
     "note": "שנת הלידה לפי רשימת העולים."
    },
    {
     "type": "birth",
     "place": "PL1",
     "status": "guess",
     "sources": [
      "S1"
     ],
     "note": "השערה לפי מגורי המשפחה בתוניסיה לפני צרפת. מקום הלידה לא ידוע (Q20)."
    },
    {
     "type": "residence",
     "place": "PL1",
     "value": "גרו בתוניסיה לפני שעברו לצרפת.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "residence",
     "place": "PL3",
     "value": "גרו בצרפת; שם נולדה נלי.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "immigration",
     "from": "PL3",
     "status": "documented",
     "sources": [
      "S21",
      "S1"
     ],
     "note": "ארץ המוצא שנרשמה: צרפת.",
     "date": "1971-07-20",
     "place": "PL8",
     "value": "ראש המשפחה ברשימת האניה “דן”. מספר תעודת עולה 52029, סוג ע׳ (עולה), יעד רמלה."
    },
    {
     "type": "immigration",
     "date": "195?",
     "from": "PL1",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "עלייה ראשונה לישראל בשנות ה-50.",
     "note": "אחר כך חזרו לצרפת, לפני שנלי נולדה בפריז ב-1957 (Q54)."
    },
    {
     "type": "emigration",
     "place": "PL3",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "חזרו מישראל לצרפת אחרי העלייה הראשונה, ועלו שוב ב-1971."
    }
   ],
   "notes": "אביה של נלי. לפי רשימת העולים נולד ב-1916, שם אביו כליפה, ועלה מצרפת ב-20.7.1971 [S21]. השאלה המכרעת לדרכון: האם היה אזרח צרפתי ביום שנלי נולדה (Q20). מתי ואיפה נפטר: Q39."
  },
  {
   "id": "P9",
   "sex": "F",
   "living": null,
   "label": "Nelly's mother",
   "label_he": "אמה של נלי",
   "names": [
    {
     "he": "רחל",
     "latin": "Rachel",
     "status": "documented",
     "sources": [
      "S17",
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1917",
     "status": "documented",
     "sources": [
      "S21"
     ],
     "note": "שנת הלידה לפי רשימת העולים."
    },
    {
     "type": "residence",
     "place": "PL1",
     "value": "גרו בתוניסיה לפני שעברו לצרפת.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "residence",
     "place": "PL3",
     "value": "גרו בצרפת; שם נולדה נלי.",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "type": "immigration",
     "from": "PL3",
     "status": "documented",
     "sources": [
      "S21",
      "S1"
     ],
     "note": "ברשימה: רחל, ילידת 1917, אשה.",
     "date": "1971-07-20",
     "place": "PL8",
     "value": "הגיעה באניה “דן” עם נסים, ויליאם ונלי."
    },
    {
     "type": "immigration",
     "date": "195?",
     "from": "PL1",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "עלייה ראשונה לישראל בשנות ה-50.",
     "note": "אחר כך חזרו לצרפת, לפני שנלי נולדה בפריז ב-1957 (Q54)."
    },
    {
     "type": "emigration",
     "place": "PL3",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "חזרו מישראל לצרפת אחרי העלייה הראשונה, ועלו שוב ב-1971."
    }
   ],
   "notes": "אמה של נלי. שם הנעורים ומקום הלידה לא ידועים. אם הייתה אזרחית צרפתית כשנלי נולדה, זה מקור אפשרי לאזרחות של נלי (Q19, Q20)."
  },
  {
   "id": "P10",
   "sex": "F",
   "living": false,
   "names": [
    {
     "kind": "official",
     "he": "אמה מאיחה",
     "latin": "Emma Maïha (Maiha)",
     "status": "documented",
     "sources": [
      "S24",
      "S1"
     ],
     "note": "השמות הפרטיים הרשמיים במרשם הפטירות הצרפתי."
    },
    {
     "kind": "birth",
     "he": "מאימה",
     "latin": "Maïma",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "kind": "nickname",
     "he": "מימי",
     "latin": "Mimi",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "kind": "married",
     "he": "מאימה גאווי",
     "latin": "Maïma Jaoui",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "שם המשפחה של בעלה פרנסואה ושל בתם יעל."
    },
    {
     "kind": "married",
     "he": "אמה מאיחה גאווי",
     "latin": "Emma Maiha Jaoui",
     "status": "documented",
     "sources": [
      "S24",
      "S1"
     ],
     "note": "כך רשומה במרשם הפטירות הצרפתי."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1940-03-11",
     "place": "PL1",
     "status": "documented",
     "sources": [
      "S24",
      "S1"
     ],
     "note": "נולדה בטוניס."
    },
    {
     "type": "immigration",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "עלתה אחרי ההורים, עם בעלה פרנסואה ועם הילדים ז׳אן-פול, אריק ורוני. היא לא נמצאה ברשימות העולים עד יוני 1975, שם מסתיים האוסף המקוון, לא בשם כהן, לא בשם גאווי וגם לא לפי שמות הילדים. בנובמבר 1977 המשפחה כבר הייתה בישראל, ולכן כנראה עלו בין אמצע 1975 לנובמבר 1977 (Q50)."
    },
    {
     "type": "residence",
     "date": "1977-11",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "גרה בישראל; בתה יעל נולדה בבית החולים קפלן ברחובות."
    },
    {
     "type": "emigration",
     "place": "PL3",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "חזרה לצרפת."
    },
    {
     "type": "death",
     "date": "2021-01-28",
     "place": "PL10",
     "status": "documented",
     "sources": [
      "S24",
      "S1"
     ],
     "note": "פריז, רובע 19. מספר אקט 117. נפטרה בגיל 80."
    },
    {
     "type": "burial",
     "place": "PL15",
     "status": "guess",
     "sources": [
      "S26"
     ],
     "note": "לא נמצאה רשומת קבורה שלה. בעלה קבור בבית העלמין של אלפורוויל; ייתכן שהיא קבורה לידו (Q56)."
    }
   ],
   "notes": "אחות של נלי, הבכורה. נולדה בטוניס ב-1940, עלתה לישראל אחרי ההורים עם בעלה פרנסואה וילדיהם, ומאוחר יותר חזרה לצרפת. נפטרה בפריז ב-2021 [S24]. תעודת הלידה שלה מ-1940 יכולה להראות אם המשפחה הייתה רשומה כצרפתית כבר אז (Q52)."
  },
  {
   "id": "P11",
   "sex": "M",
   "living": null,
   "names": [
    {
     "he": "ויליאם",
     "latin": "William",
     "status": "family",
     "sources": [
      "S1"
     ]
    },
    {
     "kind": "variant",
     "he": "הי",
     "latin": "Haï",
     "status": "documented",
     "sources": [
      "S21",
      "S1"
     ],
     "note": "כך נרשם ברשימת העולים של 1971. כנראה תעתיק של השם הצרפתי Haï (חי). המשפחה אישרה שזה ויליאם."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1950",
     "status": "documented",
     "sources": [
      "S21"
     ],
     "note": "שנת הלידה לפי רשימת העולים. מקום הלידה לא ידוע."
    },
    {
     "type": "immigration",
     "date": "1971-07-20",
     "from": "PL3",
     "place": "PL8",
     "status": "documented",
     "sources": [
      "S21",
      "S1"
     ],
     "value": "הגיע באניה “דן” עם הוריו ועם נלי, בגיל 21.",
     "note": "ברשימה: הי, יליד 1950, בן."
    }
   ],
   "notes": "אח של נלי. ברשימת העולים של 1971 נרשם בשם “הי”, יליד 1950 [S21]; המשפחה אישרה שזה ויליאם. בעלייה היה בן 21, ולכן הוא עשוי לזכור את עיר הלידה של נלי ואת המסמכים הצרפתיים של המשפחה. אם הוא או מימי כבר הוציאו דרכון או תעודת אזרחות צרפתית, התיק שלהם יכול לקצר מאוד את הדרך (Q23)."
  },
  {
   "id": "P12",
   "sex": "F",
   "living": true,
   "noGaps": true,
   "names": [
    {
     "kind": "aka",
     "he": "מירב שמש",
     "latin": "Merav Shemesh",
     "status": "documented",
     "sources": [
      "S17",
      "S1"
     ],
     "note": "שמש: כנראה שם הנישואין."
    },
    {
     "kind": "birth",
     "he": "מירב כהן",
     "latin": "Merav Cohen",
     "status": "guess",
     "sources": [],
     "note": "השערה: נולדה כהן."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1977",
     "status": "documented",
     "sources": [
      "S17"
     ]
    }
   ],
   "notes": "בת של אילן ונלי."
  },
  {
   "id": "P13",
   "sex": "M",
   "living": true,
   "noGaps": true,
   "names": [
    {
     "he": "ניסים כהן",
     "latin": "Nissim Cohen",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1981",
     "status": "documented",
     "sources": [
      "S17"
     ]
    }
   ],
   "notes": "בן של אילן ונלי."
  },
  {
   "id": "P14",
   "sex": "F",
   "living": true,
   "noGaps": true,
   "names": [
    {
     "kind": "aka",
     "he": "אליאן יחזקאל",
     "latin": "Eliane Yehezkel",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "יחזקאל: כנראה שם הנישואין."
    },
    {
     "kind": "birth",
     "he": "אליאן כהן",
     "latin": "Eliane Cohen",
     "status": "guess",
     "sources": [],
     "note": "השערה: נולדה כהן."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1983",
     "status": "documented",
     "sources": [
      "S17"
     ]
    }
   ],
   "notes": "בת של אילן ונלי."
  },
  {
   "id": "P15",
   "sex": "M",
   "living": true,
   "noGaps": true,
   "names": [
    {
     "he": "בנז׳מן",
     "latin": "Benjamin",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "השם לא ודאי (Q43)."
    }
   ],
   "facts": [],
   "notes": "ילד/ה של מימי."
  },
  {
   "id": "P16",
   "sex": "F",
   "living": true,
   "noGaps": true,
   "names": [
    {
     "he": "יעל גאווי",
     "latin": "Yael Jaoui",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1977",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "notes": "בתם של מימי ופרנסואה. נולדה בישראל אחרי העלייה של המשפחה."
  },
  {
   "id": "P17",
   "sex": "M",
   "living": true,
   "noGaps": true,
   "names": [
    {
     "he": "אריק גאווי",
     "latin": "Eric Jaoui",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "immigration",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "עלה עם הוריו מימי ופרנסואה."
    }
   ],
   "notes": "בן של מימי ופרנסואה."
  },
  {
   "id": "P18",
   "sex": "M",
   "living": false,
   "label": "Nissim's father",
   "label_he": "אביו של נסים",
   "names": [
    {
     "he": "כליפה כהן",
     "latin": "Khalifa (Halifa) Cohen",
     "status": "documented",
     "sources": [
      "S21"
     ],
     "note": "שם האב בשורה של נסים ברשימת העולים. האיות הלועזי הוא השערה."
    }
   ],
   "facts": [],
   "notes": "סבא רבא של הילדים מצד נלי. ידוע רק שמו."
  },
  {
   "id": "P20",
   "sex": "M",
   "living": false,
   "label": "Mimi's husband",
   "label_he": "בעלה של מימי",
   "names": [
    {
     "he": "פרג׳י פרנסואה גאווי",
     "latin": "Fraji François Jaoui",
     "status": "documented",
     "sources": [
      "S24",
      "S1"
     ],
     "note": "כך רשום במרשם הפטירות הצרפתי."
    },
    {
     "kind": "hebrew",
     "he": "יעקב",
     "latin": "Yaacov",
     "status": "documented",
     "sources": [
      "S26"
     ],
     "note": "השם השני ברשומת הקבר."
    }
   ],
   "facts": [
    {
     "type": "birth",
     "date": "1934-12-26",
     "place": "PL11",
     "status": "documented",
     "sources": [
      "S24",
      "S1"
     ]
    },
    {
     "type": "immigration",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "עלה עם מימי והילדים, אחרי ההורים של מימי."
    },
    {
     "type": "death",
     "date": "2002-10-05",
     "place": "PL12",
     "status": "documented",
     "sources": [
      "S24",
      "S1"
     ],
     "note": "פריז, רובע 13."
    },
    {
     "type": "burial",
     "place": "PL15",
     "value": "החלקה היהודית מספר 7 (division israélite n° 7)",
     "status": "documented",
     "sources": [
      "S26"
     ]
    }
   ],
   "notes": "בעלה של מימי."
  },
  {
   "id": "P21",
   "sex": "M",
   "living": null,
   "noGaps": true,
   "names": [
    {
     "he": "ז׳אן-פול גאווי",
     "latin": "Jean-Paul Jaoui",
     "status": "family",
     "sources": [
      "S1"
     ],
     "note": "האיות הצרפתי הוא השערה."
    }
   ],
   "facts": [
    {
     "type": "immigration",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "עלה עם הוריו מימי ופרנסואה."
    }
   ],
   "notes": "בן של מימי ופרנסואה."
  },
  {
   "id": "P22",
   "sex": "U",
   "living": null,
   "noGaps": true,
   "names": [
    {
     "he": "רוני גאווי",
     "latin": "Roni (Rony?) Jaoui",
     "status": "family",
     "sources": [
      "S1"
     ]
    }
   ],
   "facts": [
    {
     "type": "immigration",
     "status": "family",
     "sources": [
      "S1"
     ],
     "value": "עלה/תה עם ההורים מימי ופרנסואה."
    }
   ],
   "notes": "ילד/ה של מימי ופרנסואה."
  }
 ],
 "relations": [
  {
   "type": "spouse",
   "a": "P1",
   "b": "P2",
   "status": "documented",
   "sources": [
    "S17",
    "S1"
   ],
   "note": "נשואים לפי הספח של נלי. התחתנו בישראל; התאריך והעיר לא ידועים."
  },
  {
   "type": "spouse",
   "a": "P3",
   "b": "P4",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "הוריו של אילן."
  },
  {
   "type": "spouse",
   "a": "P8",
   "b": "P9",
   "status": "family",
   "sources": [
    "S1"
   ],
   "note": "הוריה של נלי."
  },
  {
   "type": "parent",
   "parent": "P3",
   "child": "P1",
   "status": "documented",
   "sources": [
    "S16",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P1",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P3",
   "child": "P5",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P5",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P3",
   "child": "P6",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P6",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P3",
   "child": "P7",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P4",
   "child": "P7",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P8",
   "child": "P2",
   "status": "documented",
   "sources": [
    "S17",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P9",
   "child": "P2",
   "status": "documented",
   "sources": [
    "S17",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P8",
   "child": "P10",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P9",
   "child": "P10",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P8",
   "child": "P11",
   "status": "documented",
   "sources": [
    "S21",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P9",
   "child": "P11",
   "status": "documented",
   "sources": [
    "S21",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P1",
   "child": "P12",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P2",
   "child": "P12",
   "status": "documented",
   "sources": [
    "S17",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P1",
   "child": "P13",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P2",
   "child": "P13",
   "status": "documented",
   "sources": [
    "S17",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P1",
   "child": "P14",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P2",
   "child": "P14",
   "status": "documented",
   "sources": [
    "S17",
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P10",
   "child": "P15",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P10",
   "child": "P16",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P10",
   "child": "P17",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P18",
   "child": "P8",
   "status": "documented",
   "sources": [
    "S21"
   ]
  },
  {
   "type": "spouse",
   "a": "P20",
   "b": "P10",
   "status": "documented",
   "sources": [
    "S1",
    "S24"
   ]
  },
  {
   "type": "parent",
   "parent": "P10",
   "child": "P21",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P10",
   "child": "P22",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P20",
   "child": "P16",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P20",
   "child": "P17",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P20",
   "child": "P21",
   "status": "family",
   "sources": [
    "S1"
   ]
  },
  {
   "type": "parent",
   "parent": "P20",
   "child": "P22",
   "status": "family",
   "sources": [
    "S1"
   ]
  }
 ],
 "places": [
  {
   "id": "PL1",
   "name": "Tunis, Tunisia",
   "he": "טוניס, תוניסיה",
   "lat": 36.8065,
   "lng": 10.1815,
   "note": "בלשון המשפחה “טוניס” יכולה להיות העיר טוניס או תוניסיה כולה. העיר המדויקת לא אומתה."
  },
  {
   "id": "PL3",
   "name": "France (town unknown)",
   "he": "צרפת (עיר לא ידועה)",
   "lat": 46.6,
   "lng": 2.4,
   "note": "עיר הלידה של נלי לא ידועה. הסמן נמצא במרכז צרפת רק לצורך תצוגה."
  },
  {
   "id": "PL6",
   "name": "Avraham Shapira St, Ramla",
   "he": "אברהם שפירא, רמלה",
   "lat": 31.928,
   "lng": 34.8733,
   "note": "שם הרחוב הרשמי: שפירא אברהם (סמל 214). המיקום הוא של הרחוב לפי OpenStreetMap; מספר הבית לא ממופה."
  },
  {
   "id": "PL7",
   "name": "New cemetery, Ramla",
   "he": "בית העלמין החדש, רמלה",
   "lat": null,
   "lng": null,
   "note": "בית העלמין של אילן (חלקה מא) ושל נלי. המיקום המדויק עוד לא סומן במפה."
  },
  {
   "id": "PL8",
   "name": "Ramla, Israel",
   "he": "רמלה",
   "lat": 31.9275,
   "lng": 34.8625,
   "note": "היעד שנרשם למשפחה של נלי ברשימת העולים של 20.7.1971."
  },
  {
   "id": "PL10",
   "name": "Paris 19e, France",
   "he": "פריז, רובע 19",
   "lat": 48.8871,
   "lng": 2.3822,
   "note": "מקום הפטירה של מימי."
  },
  {
   "id": "PL11",
   "name": "La Goulette, Tunisia",
   "he": "לה גולט, תוניסיה",
   "lat": 36.8181,
   "lng": 10.305,
   "note": "מקום הלידה של פרנסואה, בעלה של מימי."
  },
  {
   "id": "PL12",
   "name": "Paris 13e, France",
   "he": "פריז, רובע 13",
   "lat": 48.8322,
   "lng": 2.3561,
   "note": "מקום הפטירה של פרנסואה."
  },
  {
   "id": "PL13",
   "name": "Netanya, Israel",
   "he": "נתניה",
   "lat": 32.3215,
   "lng": 34.8532,
   "note": "היעד שנרשם למשפחה של אילן ב-1967: נתניה, נורדאו."
  },
  {
   "id": "PL14",
   "name": "Paris 18e (Montmartre), France",
   "he": "פריז, מונמארטר (רובע 18)",
   "lat": 48.8867,
   "lng": 2.3431,
   "note": "מקום הלידה של נלי לפי המשפחה. תעודת הלידה נמצאת בעירייה של הרובע שבו התרחשה הלידה."
  },
  {
   "id": "PL15",
   "name": "Alfortville cemetery, 180 rue Étienne-Dolet, Alfortville (Val-de-Marne), France",
   "he": "בית העלמין של אלפורוויל, צרפת",
   "lat": 48.784,
   "lng": 2.428,
   "note": "בית עלמין עירוני בפרבר של פריז, עם חלקה יהודית (division israélite n° 7). טלפון: ‎+33 1 58 73 28 69."
  }
 ],
 "sources": [
  {
   "id": "S1",
   "kind": "interview",
   "title": "מידע מהמשפחה (דצמבר 2026)",
   "date": "2026-12-27",
   "holder": "המשפחה",
   "language": "עברית",
   "people": [
    "P1",
    "P2",
    "P3",
    "P4",
    "P5",
    "P6",
    "P7",
    "P8",
    "P9",
    "P10",
    "P11",
    "P12",
    "P13",
    "P14"
   ],
   "note": "ידע משפחתי שעוד לא נבדק מול מסמכים."
  },
  {
   "id": "S2",
   "kind": "website",
   "title": "service-public.gouv.fr: Certificat de nationalité française (F1051)",
   "date": "2025-06-20",
   "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1051",
   "language": "צרפתית",
   "note": "נבדק ב-27.12.2026. נולדים ומתגוררים בחו״ל מגישים ל-tribunal judiciaire de Paris (service de la nationalité française) בדואר או במסירה. טופס cerfa 16237, ללא תשלום. כל המסמכים במקור; רשומות זרות בהעתק מלא ובשפת המקור, עם תרגום של מתרגם מוסמך ליד בית משפט לערעורים, ולחלקן אפוסטיל. ראיות ל-possession d’état: דרכון, תעודת זהות או כרטיס קונסולרי, מסמכי צבא, גם פגי תוקף. החלטה תוך 6 חודשים, עם עד שתי הארכות (18 חודשים); שתיקה = סירוב. ערעור תוך 6 חודשים, רק באמצעות עו״ד. תאריך הבדיקה בדף: “Vérifié le 20 juin 2025”."
  },
  {
   "id": "S3",
   "kind": "website",
   "title": "service-public.gouv.fr: Copie intégrale d’acte de naissance (F1427)",
   "date": "2026-08-14",
   "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1427",
   "language": "צרפתית",
   "note": "נבדק ב-27.12.2026. העתק מלא מקבלים, בין היתר, צאצאים (ילד, נכד). לידה בצרפת: בקשה אונליין, בדואר או במסירה בעירייה של מקום הלידה, ללא תשלום. צריך שם, תאריך ומקום לידה ושמות ההורים. לידות של צרפתים בחו״ל, כולל בתוניסיה בזמן החסות, מזמינים מה-Service central d’état civil בנאנט. נבדק שוב ב-27.12.2026: לידות בתוניסיה מבקשים מהשירות המרכזי לרשומות אזרחיות (SCEC) בנאנט, שמנפיק תעודות לידה רק של אזרחים צרפתים; הבקשה בחינם, אונליין או בדואר. צאצאים רשאים תמיד; אחרים אחרי 75 שנה מתאריך המסמך. כל אחד יכול לקבל תמצית לידה בלי שמות ההורים (extrait sans filiation)."
  },
  {
   "id": "S4",
   "kind": "website",
   "title": "שגרירות צרפת בישראל: Nationalité française",
   "date": "2026-06-12",
   "url": "https://il.diplomatie.gouv.fr/fr/identite/nationalite-francaise",
   "language": "צרפתית",
   "note": "נבדק ב-27.12.2026 (“Mis à jour le 12 Juin 2026”). צרפתי מכוח הורה: לפחות הורה אחד היה צרפתי ביום הלידה ונשאר צרפתי בזמן הקטינות. נולד בצרפת והורה נולד בצרפת: צרפתי. נולד בצרפת להורים זרים: רוכש אזרחות בבגרות אם גר אז בצרפת וחי שם לפחות 5 שנים מגיל 11. סיכון לאובדן אזרחות “מחמת אי-שימוש” אחרי 50 שנה בלי מגורים בצרפת ובלי פנייה לרשויות. רכישת אזרחות ישראלית היום לא משפיעה על האזרחות הצרפתית. הקונסוליה לא מטפלת בבקשות CNF. אין בדף דבר על הכללים לפני 1973."
  },
  {
   "id": "S5",
   "kind": "website",
   "title": "כל זכות: בקשה לקבלת מידע ממרשם האוכלוסין (תמצית רישום)",
   "date": "2026-01-01",
   "url": "https://www.kolzchut.org.il/he/%D7%91%D7%A7%D7%A9%D7%94_%D7%9C%D7%A7%D7%91%D7%9C%D7%AA_%D7%9E%D7%99%D7%93%D7%A2_%D7%9E%D7%9E%D7%A8%D7%A9%D7%9D_%D7%94%D7%90%D7%95%D7%9B%D7%9C%D7%95%D7%A1%D7%99%D7%9F_(%D7%AA%D7%9E%D7%A6%D7%99%D7%AA_%D7%A8%D7%99%D7%A9%D7%95%D7%9D)",
   "language": "עברית",
   "note": "נבדק ב-27.12.2026. תמצית על נפטר: רק בבקשה ידנית בלשכת רשות האוכלוסין, על ידי קרוב מדרגה ראשונה או בעל עניין, ללא תשלום. תמצית רגילה כוללת שמות הורים, מקום לידה (ארץ ויישוב), תאריך לידה, כתובת עדכנית ותאריך עלייה. “כתובות קודמות” מופיעות רק בתמצית מורחבת; לנפטר היא דורשת צו בית משפט. אדם חי יכול להוציא לעצמו תמצית מורחבת אונליין. דף השירות הרשמי: https://www.gov.il/he/service/summaryinfofromthepopulationregistrylisting"
  },
  {
   "id": "S6",
   "kind": "website",
   "title": "כל זכות: שכירת דירה בדיור הציבורי על-ידי דייר ממשיך",
   "date": "2026-11-18",
   "url": "https://www.kolzchut.org.il/he/%D7%A9%D7%9B%D7%99%D7%A8%D7%AA_%D7%93%D7%99%D7%A8%D7%94_%D7%91%D7%93%D7%99%D7%95%D7%A8_%D7%94%D7%A6%D7%99%D7%91%D7%95%D7%A8%D7%99_%D7%A2%D7%9C-%D7%99%D7%93%D7%99_%D7%93%D7%99%D7%99%D7%A8_%D7%9E%D7%9E%D7%A9%D7%99%D7%9A",
   "language": "עברית",
   "note": "נבדק ב-27.12.2026. קרובים: בן זוג, ילד, נכד, הורה. הדייר המקורי גר בדירה לפחות 5 שנים לפני הפטירה. בנוסף: הקרוב גר איתו לפחות 3 שנים בסמוך לפטירה ועומד בעצמו בתנאי הזכאות, או לפי כללי מעבר של 4 שנים רצופות הקשורות ל-1.8.2009 (בלי חובה לעמוד בתנאי הזכאות). החלטה בוועדה המחוזית בחברה המשכנת; ערעור במשרדי החברה, משם לוועדת אכלוס עליונה. מי שלא הוכר מפנה תוך 9 חודשים מההודעה. מקורות: חוק זכויות הדייר בדיור הציבורי (סעיפים 1, 3); נוהל משרד הבינוי והשיכון 08/19 (18.08.2015); נוהל 08/17 (21.10.2018). מוקד סיוע בדיור: ‎*5442."
  },
  {
   "id": "S7",
   "kind": "website",
   "title": "כל זכות: רכישת דירה בדיור הציבורי (המידע הוסר)",
   "date": "2026-04-12",
   "url": "https://www.kolzchut.org.il/he/%D7%A8%D7%9B%D7%99%D7%A9%D7%AA_%D7%93%D7%99%D7%A8%D7%94_%D7%91%D7%93%D7%99%D7%95%D7%A8_%D7%94%D7%A6%D7%99%D7%91%D7%95%D7%A8%D7%99",
   "language": "עברית",
   "note": "נבדק ב-27.12.2026. לשון הדף: “כיום אין אפשרות לדיירי הדיור הציבורי לקנות את הדירה הציבורית.”"
  },
  {
   "id": "S8",
   "kind": "website",
   "title": "כל זכות: בני משפחה שלא התגוררו עם זכאית לדיור ציבורי לפני פטירתה – לא יוכרו כדיירים ממשיכים",
   "url": "https://www.kolzchut.org.il/he/%D7%91%D7%A0%D7%99_%D7%9E%D7%A9%D7%A4%D7%97%D7%94_%D7%A9%D7%9C%D7%90_%D7%94%D7%AA%D7%92%D7%95%D7%A8%D7%A8%D7%95_%D7%A2%D7%9D_%D7%96%D7%9B%D7%90%D7%99%D7%AA_%D7%9C%D7%93%D7%99%D7%95%D7%A8_%D7%A6%D7%99%D7%91%D7%95%D7%A8%D7%99_%D7%9C%D7%A4%D7%A0%D7%99_%D7%A4%D7%98%D7%99%D7%A8%D7%AA%D7%94_-_%D7%9C%D7%90_%D7%99%D7%95%D7%9B%D7%A8%D7%95_%D7%9B%D7%93%D7%99%D7%99%D7%A8%D7%99%D7%9D_%D7%9E%D7%9E%D7%A9%D7%99%D7%9B%D7%99%D7%9D",
   "language": "עברית",
   "note": "נבדק ב-27.12.2026. תקציר פסק דין (856/06, 28.02.2007): משפחה גרה בדיור ציבורי מ-1968; הילדים לא הוכרו כדיירים ממשיכים כי לא הוכיחו מגורים רצופים בשלוש השנים שלפני פטירת האם. נוסח מלא בנבו: https://www.nevo.co.il/psika_html/minhali/mm06000856-11.htm"
  },
  {
   "id": "S9",
   "kind": "website",
   "title": "OpenStreetMap: רחוב א. שפירא, רמלה",
   "date": "2026-12-27",
   "url": "https://www.openstreetmap.org/way/198357993",
   "language": "עברית",
   "note": "נבדק 27.12.2026 (Overpass). ברמלה הרחוב ממופה בשם א. שפירא, בלי מספרי בתים. רחוב נפרד, הרב חיים שפירא, נמצא בשכונת אשכול."
  },
  {
   "id": "S11",
   "kind": "website",
   "title": "עמידר: עמוד טפסים",
   "url": "https://www.amidar.co.il/wps/portal/amidar/general/forms",
   "language": "עברית",
   "note": "לפי בדיקה של סוכן מחקר ב-27.12.2026: באתר עמידר יש עמוד טפסים וטופס “עיון ותיקון” במידע. התוכן עצמו לא נבדק."
  },
  {
   "id": "S12",
   "kind": "website",
   "title": "ארכיון המדינה: רשימות עולים ומסמכי הגירה (Google Pinpoint)",
   "date": "2026-12-27",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "repository": "ארכיון המדינה",
   "language": "עברית, אנגלית, צרפתית",
   "note": "נבדק 27.12.2026. המאגר כולל רשימות עולים חודשיות 1919–1975, שאלוני רישום לעולה (1950), דרכונים ומסמכי הגירה. ברשימות 1956–1975 כל שורה כוללת שם, שנת לידה, שם האב (לעיתים גם האם), ארץ מוצא, מספר ויעד. החיפוש מבוסס זיהוי טקסט אוטומטי, מחבר לפעמים שורות שונות ומפספס שורות. לכן כל התאמה נבדקת בעמוד עצמו, ובלי תאריך עלייה אי אפשר למצוא משפחה באופן שיטתי."
  },
  {
   "id": "S13",
   "kind": "website",
   "title": "matchID: מרשם הפטירות הצרפתי (INSEE) מאז 1970",
   "date": "2026-12-27",
   "url": "https://deces.matchid.io/",
   "repository": "INSEE / matchID",
   "language": "צרפתית",
   "note": "נבדק 27.12.2026. אין רשומה לנלי כהן או לאילן כהן שנפטרו ב-2026 (המרשם כולל פטירות בחו״ל רק כשהן מדווחות לצרפת). 46 רשומות של Nessim Cohen, רובם ילידי טוניס שנפטרו בצרפת. שתיים של ילידי טוניס שנפטרו בישראל: Pierre Nessim Cohen (נולד 16.4.1934 בטוניס, נפטר 8.1.2020 בישראל) ו-Gilbert Nessim Cohen (נולד 18.10.1932 בטוניס, נפטר 7.6.2019, רשום “Palestine”). התאמת שם בלבד."
  },
  {
   "id": "S16",
   "kind": "record",
   "title": "רשומת קבורה: אילן כהן, בית העלמין החדש ברמלה",
   "date": "2026-02-19",
   "repository": "בית העלמין החדש, רמלה",
   "ref": "חלקה מא, שורה 14, קבר 21",
   "language": "עברית",
   "people": [
    "P1",
    "P3"
   ],
   "transcription": "שם משפחה: כהן | שם פרטי: אילן | שם האב: אברהם | בית עלמין: בית עלמין חדש | חלקה: מא | שורה: 14 | קבר: 21 | תאריך פטירה: 18.2.2026 (ב׳ באדר תשפ״ו) | תאריך קבורה: 19.2.2026",
   "note": "רשומה ממאגר הקבורה, הועברה כטקסט ב-27.12.2026. התאריך העברי תואם לתאריך הלועזי."
  },
  {
   "id": "S17",
   "kind": "document",
   "title": "תעודת זהות וספח של נלי כהן (הונפקו ברמלה, 8.8.2005)",
   "date": "2005-08-08",
   "dateText": "ג׳ באב תשס״ה",
   "repository": "משרד הפנים",
   "holder": "המשפחה",
   "language": "עברית",
   "people": [
    "P2",
    "P1",
    "P8",
    "P9",
    "P12",
    "P13",
    "P14"
   ],
   "transcription": "תעודה: כהן נלי | שם האב: נסים | שם האם: רחל | תאריך לידה: 28.06.1957 | מקום הלידה: צרפת | הונפקה ברמלה, 2005. ספח: כתובת ברחוב אברהם שפירא, רמלה | נשואה לאילן | אזרחות: ישראלית | שלושה ילדים: מירב (1977), ניסים (1981), אליאן (1983).",
   "note": "צילום התעודה לא פורסם באתר. מספרי הזהות לא הועתקו."
  },
  {
   "id": "S18",
   "kind": "document",
   "title": "תעודת זהות ביומטרית של אילן כהן (הונפקה 2.6.2016)",
   "date": "2016-06-02",
   "dateText": "כ״ה באייר התשע״ו",
   "repository": "משרד הפנים",
   "holder": "המשפחה",
   "language": "עברית",
   "people": [
    "P1"
   ],
   "transcription": "כהן אילן | תאריך לידה: 17.02.1949 (י״ח בשבט התש״ט) | הונפקה: 2.6.2016 | בתוקף עד: 30.05.2026.",
   "note": "צילום התעודה לא פורסם באתר. צד קדמי בלבד; בגב התעודה מופיעים בדרך כלל שמות ההורים וארץ הלידה (Q41)."
  },
  {
   "id": "S19",
   "kind": "website",
   "title": "data.gov.il: רשימת רחובות בישראל (רמלה)",
   "date": "2026-12-27",
   "url": "https://data.gov.il/dataset/321",
   "repository": "משרד הפנים / הלמ״ס",
   "language": "עברית",
   "note": "נבדק 27.12.2026. ברמלה (סמל יישוב 8500) יש שני רחובות בשם שפירא: שפירא אברהם (סמל רחוב 214) ושפירא משה חיים (סמל 422)."
  },
  {
   "id": "S20",
   "kind": "website",
   "title": "service-public.gouv.fr: Acte de décès, copie intégrale (F1444)",
   "date": "2026-12-18",
   "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1444",
   "language": "צרפתית",
   "note": "נבדק 27.12.2026. כל אחד רשאי לבקש תעודת פטירה, בלי נימוק ובלי הצגת זהות, ובחינם. צריך שם משפחה, שמות פרטיים ותאריך פטירה. מבקשים מהעירייה של מקום הפטירה, גם אונליין. ההעתק המלא כולל תאריך ומקום לידה של הנפטר, שמות ההורים ושם בן הזוג."
  },
  {
   "id": "S21",
   "kind": "record",
   "title": "רשימת העולים שהגיעו באניה “דן” ב-20.7.1971 (רשימת עולים יולי 1971, גל-15510-1), עמוד 19, שורות 65–68",
   "date": "1971-07-20",
   "repository": "ארכיון המדינה (דרך Pinpoint)",
   "ref": "גל-15510-1, עמוד 19",
   "url": "https://journaliststudio.google.com/pinpoint/document-view?collection=585158a3cc8e02af&docid=b47f8a837c1bff0a_585158a3cc8e02af&p=19",
   "language": "עברית",
   "people": [
    "P2",
    "P8",
    "P9",
    "P11",
    "P18"
   ],
   "files": [
    "documents/aliyah-1971-07-20-ship-dan-list-p19-rows61-70.jpg",
    "documents/aliyah-1971-07-20-ship-dan-list-p19-header.jpg",
    "documents/aliyah-1971-07-20-ship-dan-list-gl15510-1-p19.jpg"
   ],
   "transcription": "65 | כהן | נסים | 1916 | כליפה | צרפת | 52029 | ע׳ | רמלה ; 66 | רחל | 1917 | אשה ; 67 | הי | 1950 | בן ; 68 | נלי | 1957 | בת",
   "note": "עמודות: מספר, שם משפחה, שם פרטי, שנת לידה, שם האב (אצל בני המשפחה: הקרבה לראש המשפחה), ארץ מוצא, מספר תעודת עולה, סוג (ע׳ = עולה), יעד. ברשימת האניה 123 נוסעים (83 עולים, 38 תושבים ארעיים ו-2 חוזרים), בעמודים 18–21. ויליאם רשום בה בשם “הי” (המשפחה אישרה). מאימה לא מופיעה בה. השורה אותרה בטקסט הממוחשב של כל עמודי רשימות 1966–1975, והקריאה אומתה בצילום העמוד המקורי ברזולוציה מלאה."
  },
  {
   "id": "S24",
   "kind": "record",
   "title": "מרשם הפטירות הצרפתי (INSEE, דרך matchID): Emma Maiha Jaoui, 2021; Fraji François Jaoui, 2002",
   "date": "2021-01-28",
   "repository": "INSEE, Fichier des personnes décédées (דרך matchID)",
   "url": "https://deces.matchid.io/deces/api/v1/search?firstName=Emma&lastName=Jaoui&birthDate=11/03/1940",
   "language": "צרפתית",
   "people": [
    "P10",
    "P20"
   ],
   "transcription": "Emma Maiha JAOUI, F, née le 11/03/1940 à Tunis (Tunisie), décédée le 28/01/2021 à Paris 19e, acte n° 117 ; Fraji François JAOUI, né le 26/12/1934 à La Goulette (Tunisie), décédé le 05/10/2002 à Paris 13e",
   "note": "המשפחה אישרה ש-Emma Maiha Jaoui היא מימי ו-Fraji François Jaoui הוא בעלה. מימי רשומה בשם המשפחה של בעלה, ולא בשם כהן. תעודת הפטירה המלאה מפריז 19 (אקט 117) תראה את שמות ההורים, כולל שם הנעורים של רחל."
  },
  {
   "id": "S25",
   "kind": "record",
   "title": "רשימת העולים שהגיעו באניה “ת. הרצל” ביום 14.8.1967 (רשימת עולים אוגוסט–אוקטובר 1967, גל-15507-2), עמוד 11, שורות 32–36",
   "date": "1967-08-14",
   "repository": "ארכיון המדינה (דרך Pinpoint)",
   "ref": "גל-15507-2, עמוד 11",
   "url": "https://journaliststudio.google.com/pinpoint/document-view?collection=585158a3cc8e02af&docid=34bc114835f27d22_585158a3cc8e02af&p=11",
   "language": "עברית",
   "people": [
    "P4",
    "P5",
    "P6",
    "P1",
    "P7"
   ],
   "files": [
    "documents/aliyah-1967-08-14-ship-herzl-list-p11-names32-35.jpg",
    "documents/aliyah-1967-08-14-ship-herzl-list-p11-rows25-36.jpg",
    "documents/aliyah-1967-08-14-ship-herzl-list-p11-rows35-42.jpg",
    "documents/aliyah-1967-08-14-ship-herzl-list-p11-header.jpg",
    "documents/aliyah-1967-08-14-ship-herzl-list-gl15507-2-p11.jpg"
   ],
   "transcription": "32 | כהן | פורטונה | 1910 | אלברט | טוניס | 14039 | נתניה, נורדאו ; 33 | ויליאם | 1945 | ב.נ. ; 34 | ג׳נין (קריאה לא ודאית) | 1948 | ב.נ. ; 35 | אלן | 1949 | ב.נ. ; 36 | איבון (קריאה לא ודאית) | 1950",
   "note": "המשפחה אישרה ש“אלן” ברשימה הוא אילן ושהמשפחה הגיעה יחד באוגוסט 1967. ב.נ. = בן או בת נלווים. “ת. הרצל” (תאודור הרצל) הייתה אניית נוסעים של צים. לפי המשפחה אילן (אליהו) הגיע ב-15.8.1967 באוניית צים; ברשימה התאריך הוא 14.8.1967. בעמודת שם האב בשורה של פורטונה כתוב אלברט; לא ברור אם זה אביה או בעלה. הזיהוי הממוחשב קרא את השם אלן כ“אלץ”, ולכן החיפושים הקודמים פספסו את השורה. הקריאה אומתה בצילום העמוד ברזולוציה מלאה."
  },
  {
   "id": "S26",
   "kind": "grave",
   "title": "JewishGen, מאגר הקבורה היהודי העולמי (JOWBR): François Yaacov JAOUI, בית העלמין של אלפורוויל",
   "date": "2002",
   "repository": "JewishGen JOWBR (וגם BillionGraves)",
   "url": "https://www.jewishgen.org/databases/cemetery/jowbr_2.php?rec=J_FRANCE_0044495",
   "language": "צרפתית",
   "people": [
    "P20"
   ],
   "transcription": "JAOUI, François Yaacov | 1934 | 2002 | Plot: division Israélite numéro 7 | Comments: (Hébreu) | City / Country: Alfortville / France",
   "note": "רשומה J_FRANCE_0044495. הרשומות הסמוכות באותה חלקה מסודרות לפי שורות, והמאוחרות שבהן משנת 2016. לכן הסקר נעשה לפני פטירתה של מימי ב-2021, ואם היא קבורה לידו, היא לא תופיע במאגר."
  },
  {
   "id": "S27",
   "kind": "website",
   "title": "Wikipedia (אנגלית): History of the Jews in Tunisia",
   "date": "2026-12-28",
   "url": "https://en.wikipedia.org/wiki/History_of_the_Jews_in_Tunisia",
   "language": "אנגלית",
   "note": "נבדק 28.12.2026. ב-5 ביוני 1967 פרעו אלפי מפגינים בטוניס, הרסו חנויות של יהודים והציתו בתי תפילה, ובהם בית הכנסת הגדול, שבו נשרפו ספרים וספרי תורה; לא דווח על אלימות נגד אנשים. אחרי זה היגרו עוד 7,000 יהודים לצרפת ו-2,362 לישראל. בתקופת החסות: צו מ-1910 הקל על התאזרחות, ולפי חוקי מורינו מ-1923 רבים מיהודי תוניסיה נעשו זכאים לאזרחות צרפתית."
  }
 ],
 "questions": [
  {
   "id": "Q1",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [],
   "status": "open",
   "text": "מי את/ה ביחס לאילן ונלי? זה קובע מי יכול להזמין אילו רשומות."
  },
  {
   "id": "Q2",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P1"
   ],
   "status": "open",
   "text": "השם המלא של אילן: השם המקורי שלו הוא אליהו. האם “אלה” הוא שם נוסף, או צורה של אליהו?"
  },
  {
   "id": "Q3",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P1",
    "P2"
   ],
   "status": "answered",
   "text": "באיזו עיר בצרפת נולדה נלי? ובאיזו ארץ ועיר נולד אילן?",
   "sources": [
    "S1"
   ],
   "answer": "נלי נולדה בפריז, במונמארטר (רובע 18), לפי המשפחה. מקום הלידה של אילן עדיין לא ידוע."
  },
  {
   "id": "Q4",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P2",
    "P8"
   ],
   "status": "open",
   "text": "רשומת הקבורה של נלי, כמו זו של אילן: תאריך פטירה, תאריך קבורה, וחלקה, שורה וקבר. ברשומה מופיע גם שם האב, וזה יתעד את הקשר בין נלי לניסים."
  },
  {
   "id": "Q5",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P1",
    "P2"
   ],
   "status": "open",
   "text": "אילו מסמכים יש בבית? במיוחד: תעודות זהות וספחים, תעודות עולה, כתובה ותעודת נישואין, תעודות פטירה וקבורה, כל מסמך צרפתי של נלי או של הוריה (דרכון, תעודת זהות, livret de famille, תעודת לידה), מסמכים מתוניסיה, וכל מסמך מעמידר."
  },
  {
   "id": "Q6",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P1",
    "P2"
   ],
   "status": "open",
   "text": "בשביל מה צריך להוכיח את המגורים בדירה? למשל המשך דיירות של אחד הילדים, תביעה או מכתב מעמידר. יש מועד אחרון?"
  },
  {
   "id": "Q7",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P1",
    "P2",
    "P12",
    "P13",
    "P14"
   ],
   "status": "open",
   "text": "מאיזו שנה גרה המשפחה באברהם שפירא? ומי גר שם בשלוש-ארבע השנים שלפני הפטירות?"
  },
  {
   "id": "Q8",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P1",
    "P2",
    "P12",
    "P13",
    "P14"
   ],
   "status": "open",
   "text": "מתי ואיפה התחתנו אילן ונלי?"
  },
  {
   "id": "Q9",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P1",
    "P2"
   ],
   "status": "open",
   "text": "האם אילן ונלי היו קרובי משפחה? שניהם כהן ממשפחות תוניסאיות."
  },
  {
   "id": "Q10",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P3",
    "P4"
   ],
   "status": "open",
   "text": "מה שם הנעורים של פורטונה, ומי היו הוריה? ומי היו ההורים של אברהם?"
  },
  {
   "id": "Q11",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P1",
    "P3",
    "P4"
   ],
   "status": "open",
   "text": "איפה ומתי נולדו אברהם, פורטונה ואילן? באיזה רחוב או שכונה גרו בטוניס?"
  },
  {
   "id": "Q12",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P3",
    "P4"
   ],
   "status": "open",
   "text": "המוסך: איך קראו לו, איפה היה, באילו שנים, ומה קרה לו כשעזבתם?"
  },
  {
   "id": "Q13",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P1",
    "P3",
    "P4",
    "P5",
    "P6"
   ],
   "status": "answered",
   "text": "אילן עלה בשנים 1967–1969. באיזה חודש ושנה בדיוק? האם עלה עם פורטונה, ולאן הגיעו קודם?",
   "sources": [
    "S25",
    "S1"
   ],
   "answer": "ב-14.8.1967 (לפי המשפחה 15.8), באניה “ת. הרצל” של צים, עם פורטונה, ויליאם, ג׳נין (?) ואיבון (?). היעד שנרשם: נתניה, נורדאו."
  },
  {
   "id": "Q14",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P1",
    "P3",
    "P4"
   ],
   "status": "open",
   "text": "איזו אזרחות הייתה למשפחה בתוניסיה, תוניסאית או צרפתית? היו לכם דרכונים צרפתיים? אם כן, אולי יש מסלול נוסף לאזרחות צרפתית דרך אילן."
  },
  {
   "id": "Q15",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P1",
    "P3"
   ],
   "status": "open",
   "text": "האם שם המשפחה המקורי היה רק כהן, או שם כפול (כהן-...)?"
  },
  {
   "id": "Q16",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P7"
   ],
   "status": "open",
   "text": "האחות שנפטרה צעירה: מה שמה, מתי נולדה ונפטרה, ואיפה היא קבורה?"
  },
  {
   "id": "Q17",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P1"
   ],
   "status": "open",
   "text": "באיזו יחידה ובאילו שנים שירת אילן?"
  },
  {
   "id": "Q18",
   "kind": "ask",
   "ask": "מימי וויליאם (האחים של נלי)",
   "people": [
    "P2"
   ],
   "status": "answered",
   "text": "באיזו עיר בצרפת ובאיזה תאריך נולדה נלי? איפה גרה המשפחה בצרפת?",
   "sources": [
    "S1"
   ],
   "answer": "לפי המשפחה נלי נולדה בפריז, במונמארטר (רובע 18). כתובת המגורים בצרפת עדיין לא ידועה."
  },
  {
   "id": "Q19",
   "kind": "ask",
   "ask": "מימי וויליאם (האחים של נלי)",
   "people": [
    "P8",
    "P9"
   ],
   "status": "open",
   "text": "מה שם הנעורים של רחל, ואיפה נולדו היא וניסים?"
  },
  {
   "id": "Q20",
   "kind": "ask",
   "ask": "מימי וויליאם (האחים של נלי)",
   "people": [
    "P8",
    "P9",
    "P2"
   ],
   "status": "open",
   "text": "האם לניסים או לרחל הייתה אזרחות צרפתית כשנלי נולדה? למשל תעודת זהות או דרכון צרפתי, שירות בצבא צרפת, התאזרחות, או פנקס משפחה צרפתי (livret de famille)."
  },
  {
   "id": "Q21",
   "kind": "ask",
   "ask": "מימי וויליאם (האחים של נלי)",
   "people": [
    "P8",
    "P9"
   ],
   "status": "open",
   "text": "יש אצל מישהו livret de famille, פנקס משפחה צרפתי של ההורים? ייתכן שזה המסמך החשוב ביותר."
  },
  {
   "id": "Q22",
   "kind": "ask",
   "ask": "מימי וויליאם (האחים של נלי)",
   "people": [
    "P2",
    "P8",
    "P9",
    "P10",
    "P11"
   ],
   "status": "answered",
   "text": "באיזה חודש עלתה המשפחה של נלי? מי עלה איתה, ולאן הגיעו?",
   "sources": [
    "S21"
   ],
   "answer": "לפי רשימת העולים, המשפחה הגיעה באניה “דן” ב-20.7.1971: נסים (1916), רחל (1917), ויליאם (1950, רשום “הי”) ונלי (1957). היעד שנרשם: רמלה."
  },
  {
   "id": "Q23",
   "kind": "ask",
   "ask": "מימי וויליאם (האחים של נלי)",
   "people": [
    "P10",
    "P11",
    "P8"
   ],
   "status": "open",
   "text": "האם למישהו מכם כבר יש דרכון צרפתי או תעודת אזרחות צרפתית (CNF)? אם כן, התיק שלו יכול לקצר מאוד את הדרך."
  },
  {
   "id": "Q24",
   "kind": "ask",
   "ask": "מימי וויליאם (האחים של נלי)",
   "people": [
    "P2"
   ],
   "status": "open",
   "text": "השאלה המכרעת לתיק הצרפתי: אחרי העלייה, האם היו לנלי דרכון או תעודת זהות צרפתיים, אפילו פגי תוקף? האם נרשמה בקונסוליה, הצביעה בבחירות בצרפת, או רשמה את הילדים בקונסוליה?"
  },
  {
   "id": "Q25",
   "kind": "ask",
   "ask": "שכנים ותיקים באברהם שפירא",
   "people": [
    "P1",
    "P2"
   ],
   "status": "open",
   "text": "ממתי אתם זוכרים את משפחת כהן בבניין? תהיו מוכנים לחתום על תצהיר?"
  },
  {
   "id": "Q26",
   "kind": "research",
   "people": [
    "P1",
    "P2"
   ],
   "status": "open",
   "text": "להוציא תמצית רישום של נלי ושל אילן בלשכת רשות האוכלוסין. קרוב מדרגה ראשונה מגיש בקשה ידנית, בלי תשלום. התמצית כוללת עיר לידה, שמות הורים ותאריך עלייה.",
   "sources": [
    "S5"
   ]
  },
  {
   "id": "Q27",
   "kind": "research",
   "people": [
    "P2"
   ],
   "status": "open",
   "text": "להזמין copie intégrale, העתק מלא של תעודת הלידה של נלי, מהעירייה בצרפת. אפשר אחרי שידועים העיר והתאריך.",
   "sources": [
    "S3"
   ]
  },
  {
   "id": "Q28",
   "kind": "research",
   "people": [
    "P1",
    "P2",
    "P4",
    "P8"
   ],
   "status": "answered",
   "text": "לחפש את שתי המשפחות ברשימות העולים של ארכיון המדינה (זמינות עד 1975) לפי חודש העלייה, ולבדוק את ארץ המוצא, שם האב ויעד הקליטה. נדרש תאריך עלייה מתמצית הרישום.",
   "sources": [
    "S21",
    "S25"
   ],
   "answer": "שתי המשפחות נמצאו: אילן ב-14.8.1967 (“ת. הרצל”) ונלי ב-20.7.1971 (“דן”)."
  },
  {
   "id": "Q29",
   "kind": "research",
   "people": [
    "P1",
    "P2"
   ],
   "status": "open",
   "text": "לקבל מעמידר את חוזה השכירות ואת תיק הדייר, ומעיריית רמלה את היסטוריית הארנונה של הדירה.",
   "sources": [
    "S11"
   ]
  },
  {
   "id": "Q30",
   "kind": "research",
   "people": [
    "P12",
    "P13",
    "P14"
   ],
   "status": "open",
   "text": "שכל אחד מהילדים יוציא לעצמו אונליין תמצית רישום מורחבת עם “כתובות קודמות”.",
   "sources": [
    "S5"
   ]
  },
  {
   "id": "Q31",
   "kind": "research",
   "people": [
    "P2",
    "P3",
    "P4",
    "P8",
    "P9"
   ],
   "status": "open",
   "text": "לבדוק באותו מאגר קבורה ברמלה גם את נלי, את ניסים ואשתו, ואת אברהם ופורטונה אם הם קבורים שם. כל רשומה מוסיפה שם אב, כלומר דור נוסף, ותאריכים שמאפשרים לבדוק את המועמדים במרשם הצרפתי.",
   "sources": [
    "S16"
   ]
  },
  {
   "id": "Q32",
   "kind": "research",
   "people": [
    "P1",
    "P2",
    "P4",
    "P8"
   ],
   "status": "open",
   "text": "לחפש בעצמך ב-MyHeritage, ב-Geni וב-BillionGraves, שחוסמים סוכני AI. לחפש בכל צורות השמות: Cohen/Kohen, Ilan/Alain, Nelly, Nissim/Nessim, Fortuna/Fortunée."
  },
  {
   "id": "Q33",
   "kind": "research",
   "people": [
    "P1",
    "P2"
   ],
   "status": "open",
   "text": "לברר את הגוש והחלקה של אברהם שפירא ברמלה, דרך GovMap או חשבון ארנונה.",
   "sources": [
    "S19",
    "S9"
   ]
  },
  {
   "id": "Q34",
   "kind": "research",
   "people": [
    "P2",
    "P12",
    "P13",
    "P14"
   ],
   "status": "open",
   "text": "לפני הגשת CNF, להתייעץ עם עו״ד לאזרחות צרפתית על שני סיכונים: אובדן אזרחות בעלייה לפני 1973, וכלל 50 השנה.",
   "sources": [
    "S4"
   ]
  },
  {
   "id": "Q37",
   "kind": "confirm",
   "people": [
    "P3"
   ],
   "record": "S16",
   "status": "answered",
   "text": "אלברט ואברהם הם אותו אדם? ברשומת הקבורה של אילן שם האב רשום אברהם, ובמשפחה הוא אלברט.",
   "fits": "שני השמות מתייחסים לאביו של אילן.",
   "conflicts": "אין.",
   "sources": [
    "S1",
    "S16"
   ],
   "answer": "שם האב הוא אברהם, לא אלברט."
  },
  {
   "id": "Q38",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P3"
   ],
   "status": "open",
   "text": "מה קרה לאברהם, שלא עלה לישראל? מתי ואיפה נפטר, ואיפה הוא קבור?"
  },
  {
   "id": "Q39",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P8",
    "P9"
   ],
   "status": "open",
   "text": "ניסים ורחל: האם הם נפטרו בארץ וקבורים ברמלה? אם כן, רשומות הקבורה שלהם ייתנו תאריכים ושמות אבות, ויכריעו את Q35."
  },
  {
   "id": "Q40",
   "kind": "confirm",
   "people": [
    "P1",
    "P2"
   ],
   "record": "S17",
   "status": "answered",
   "text": "הכתובת בספח של נלי היא אברהם שפירא, ולא חיים שפירא. זו דירת העמידר שבה גדלו הילדים?",
   "fits": "רמלה, מספר בית 7.",
   "conflicts": "שם הרחוב שנמסר בעל פה היה חיים שפירא, וברמלה יש גם רחוב משה חיים שפירא.",
   "answer": "כן. דירת העמידר היא באברהם שפירא.",
   "sources": [
    "S1",
    "S17"
   ]
  },
  {
   "id": "Q41",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P1",
    "P3",
    "P4"
   ],
   "status": "open",
   "text": "אפשר לצלם את גב תעודת הזהות של אילן? מופיעים שם בדרך כלל שמות ההורים וארץ הלידה. גם תעודת זהות ישנה של אילן עם ספח תעזור, כי בספח יש כתובת."
  },
  {
   "id": "Q42",
   "kind": "ask",
   "ask": "את/ה: מה שידוע לך ומה יש בבית",
   "people": [
    "P10"
   ],
   "status": "answered",
   "text": "מאימה (מימי): באיזה שם פרטי ובאיזה איות היא רשומה במסמכים צרפתיים? אולי Emma Maïha? באיזו שנה ובאיזו עיר נולדה, ובאיזו עיר נפטרה ומתי? בשם Maïma Cohen אין רשומה במרשם הפטירות הצרפתי.",
   "sources": [
    "S24",
    "S1"
   ],
   "answer": "השמות הרשמיים: Emma Maïha. נולדה ב-11.3.1940 בטוניס ונפטרה ב-28.1.2021 בפריז (רובע 19)."
  },
  {
   "id": "Q43",
   "kind": "confirm",
   "people": [
    "P15",
    "P16",
    "P17",
    "P21",
    "P22"
   ],
   "status": "open",
   "record": "S1",
   "text": "ילדיה של מימי הם ז׳אן-פול, אריק, רוני ויעל. האם בנז׳מן הוא ילד נוסף, או שהכוונה לאחד מהם?",
   "fits": "ילדים של מימי.",
   "conflicts": "בנז׳מן לא הוזכר עם הילדים שעלו."
  },
  {
   "id": "Q44",
   "kind": "ask",
   "ask": "ילדי מימי בצרפת (בנז׳מן, יעל, אריק)",
   "people": [
    "P8",
    "P9",
    "P10",
    "P2"
   ],
   "status": "open",
   "text": "האם נשארו אצלכם מסמכים צרפתיים של ניסים ורחל: פנקס משפחה (livret de famille), תעודות זהות או דרכונים? באיזו עיר בצרפת גרה המשפחה כשנלי נולדה ב-1957? ואיך הייתה למימי אזרחות צרפתית: מלידה, בהצהרה או בהתאזרחות?"
  },
  {
   "id": "Q45",
   "kind": "confirm",
   "people": [
    "P11",
    "P2"
   ],
   "record": "S21",
   "status": "answered",
   "text": "ברשימת העולים של האניה “דן” (20.7.1971) מופיע עם נלי והוריה בן בשם “הי”, יליד 1950. האם זה ויליאם, אולי בשמו הרשמי חי (Haï)? או שזה אח נוסף?",
   "fits": "אח של נלי שעלה עם ההורים; גיל מתאים לאח גדול.",
   "conflicts": "השם ברשימה לא דומה לוויליאם.",
   "answer": "כן. “הי” ברשימת העולים הוא ויליאם.",
   "sources": [
    "S1",
    "S21"
   ]
  },
  {
   "id": "Q46",
   "kind": "ask",
   "ask": "ויליאם וג׳נט (האחים של אילן)",
   "people": [
    "P1",
    "P4"
   ],
   "status": "answered",
   "text": "באיזה שם פרטי היה רשום אילן בתוניסיה (למשל Alain, Élie או שם עברי אחר)? הוא עלה לבד, עם פורטונה, עם עליית הנוער או כסטודנט? ברשימות העולים 1965–1972 הוא לא נמצא בשם אילן או אלן.",
   "sources": [
    "S1"
   ],
   "answer": "השם המקורי של אילן הוא אליהו."
  },
  {
   "id": "Q48",
   "kind": "ask",
   "ask": "מירב, ניסים ואליאן",
   "people": [
    "P8",
    "P9",
    "P2",
    "P1"
   ],
   "status": "open",
   "text": "המשפחה של נלי נשלחה לרמלה כשעלתה ב-1971. האם דירת העמידר באברהם שפירא הייתה קודם של ניסים ורחל? אם כן, באיזו שנה עברו אליה אילן ונלי?"
  },
  {
   "id": "Q50",
   "kind": "ask",
   "ask": "יעל גאווי (בתה של מימי)",
   "people": [
    "P10",
    "P20",
    "P16",
    "P8",
    "P9"
   ],
   "status": "open",
   "text": "באיזה חודש ושנה עלו מימי, פרנסואה והילדים? (ברשימות עד יוני 1975 הם לא מופיעים.) מה השם הרשמי של מימי, ומתי ואיפה נולדה? האם נשארו אצלך תעודת עולה, livret de famille, או דרכון או תעודת זהות צרפתיים של מימי או של ניסים ורחל?"
  },
  {
   "id": "Q51",
   "kind": "confirm",
   "people": [
    "P10",
    "P20"
   ],
   "record": "S24",
   "status": "answered",
   "text": "במרשם הפטירות הצרפתי מופיעה Emma Maiha Jaoui, ילידת 11.3.1940 בטוניס, שנפטרה ב-28.1.2021 בפריז (רובע 19). מופיע גם Fraji François Jaoui, יליד 26.12.1934 בלה גולט, שנפטר ב-5.10.2002 בפריז. האם אלה מימי ובעלה?",
   "fits": "Maïha דומה ל-Maïma; שם המשפחה גאווי; פטירה בצרפת לפני כחמש שנים; לידה בטוניס ב-1940 מתאימה לגיל ההורים ולמגורים בתוניסיה.",
   "conflicts": "במרשם בדרך כלל רשום שם המשפחה מהלידה (אצל מימי: כהן). השם Emma לא מוכר במשפחה.",
   "sources": [
    "S1",
    "S24"
   ],
   "answer": "כן. Emma Maiha Jaoui היא מימי, ו-Fraji François Jaoui הוא בעלה פרנסואה."
  },
  {
   "id": "Q52",
   "kind": "research",
   "people": [
    "P10",
    "P8",
    "P2"
   ],
   "status": "open",
   "text": "לבקש מה-SCEC בנאנט את תעודת הלידה של מימי (Emma Maïha COHEN, נולדה ב-11.3.1940 בטוניס). השירות מחזיק רק רשומות של אזרחים צרפתים. אם יש רשומה, המשפחה הייתה רשומה כצרפתית כבר ב-1940, וזו ראיה חזקה שנסים היה צרפתי כשנלי נולדה. אם אין, צריך לחפש צו התאזרחות של נסים מ-1940 עד 1957."
  },
  {
   "id": "Q53",
   "kind": "confirm",
   "people": [
    "P6",
    "P7",
    "P4"
   ],
   "record": "S25",
   "status": "open",
   "text": "ברשימת העולים של 14.8.1967 מופיעה עם פורטונה, ויליאם, ג׳נין (ג׳נט) ואלן (אילן) גם בת ילידת 1950 בשם איוון. האם איוון היא אליאן, האחות שנפטרה צעירה? ובעמודת שם האב בשורה של פורטונה כתוב אלברט: זה אביה?",
   "fits": "כל המשפחה עלתה יחד באוגוסט 1967; השם איוון מוכר למשפחה.",
   "conflicts": "השם ברשימה הוא איוון ולא אליאן."
  },
  {
   "id": "Q54",
   "kind": "ask",
   "ask": "ויליאם (אחיה של נלי)",
   "people": [
    "P8",
    "P9",
    "P10",
    "P11"
   ],
   "status": "open",
   "text": "באיזו שנה עלו ניסים ורחל בפעם הראשונה, עם מי מהילדים, לאן, ומתי חזרו לצרפת? איפה נולד ויליאם ב-1950: בתוניסיה או בישראל?"
  },
  {
   "id": "Q55",
   "kind": "ask",
   "ask": "מירב, ניסים ואליאן",
   "people": [
    "P2"
   ],
   "status": "open",
   "text": "באיזו פנימייה למדה נלי אחרי העלייה ב-1971, ועד מתי?"
  },
  {
   "id": "Q56",
   "kind": "ask",
   "ask": "יעל גאווי (בתה של מימי)",
   "people": [
    "P10",
    "P20"
   ],
   "status": "open",
   "text": "איפה קבורה מימי? האם לצד פרנסואה בבית העלמין של אלפורוויל, או במקום אחר (למשל בישראל)? אפשר גם לשאול בטלפון את שומר בית העלמין באלפורוויל."
  }
 ],
 "stories": [
  {
   "id": "T1",
   "lang": "he",
   "status": "mixed",
   "period": "המסלול דרך נלי",
   "title": "דרכון צרפתי: מה בדיוק צריך להוכיח",
   "lead": "הדרכון של הילדים תלוי בשאלה אחת: האם [[P2|נלי]] הייתה אזרחית צרפתית כשכל אחד מהם נולד, ונשארה כזו כשהיו קטינים [S4]. הלידה שלה בצרפת חשובה, אבל לבדה היא לא מספיקה. לפי הכללים הצרפתיים, מי שנולד בצרפת לשני הורים זרים לא נעשה צרפתי ביום הלידה [S4].",
   "paragraphs": [
    "יש שלוש דרכים שבהן נלי יכלה להיות צרפתייה. בדרך הראשונה, אחד מהוריה היה אזרח צרפתי ביום שנולדה. אז היא צרפתייה מלידה, לא משנה איפה נולדה [S4]. אצל יהודי תוניסיה זה לא מובן מאליו: רבים מהם היו נתינים תוניסאים, ורק חלק התאזרחו בצרפת. זה ידע כללי, שלא נבדק לגבי המשפחה הזאת.",
    "בדרך השנייה, אחד מהוריה נולד בעצמו בצרפת. אז הלידה של נלי בצרפת מספיקה [S4]. לידה של ההורה בתוניסיה כנראה לא נחשבת לידה בצרפת, כי תוניסיה הייתה ארץ חסות ולא חלק מצרפת. גם את זה כדאי לוודא מול עורך דין.",
    "בדרך השלישית, אם שני ההורים זרים ולא נולדו בצרפת, היא הייתה נעשית צרפתייה רק בבגרות. זה קורה רק אם גרה אז בצרפת וחיה שם לפחות חמש שנים מגיל 11 [S4]. זה הכלל של היום, והכלל בזמנה היה דומה אבל לא בהכרח זהה. אם עלתה לישראל כילדה, הדרך הזאת כנראה לא התקיימה. לכן השאלות על [[P8|ניסים]] ועל [[P9|רחל]] הן הדחופות ביותר. הם גרו בתוניסיה לפני שעברו לצרפת [S1], והשאלה היא אם היו אזרחים צרפתים ביום שנלי נולדה או נתינים תוניסאים.",
    "יש שתי מכשלות אפשריות. הראשונה היא אובדן אזרחות. היום רכישת אזרחות ישראלית לא משפיעה על האזרחות הצרפתית [S4], אבל לפני 1973 חלו כללים אחרים. לפי כלל ישן שלא אומת ממקור רשמי, צרפתייה בגירה שרכשה אז מרצונה אזרחות זרה איבדה את האזרחות הצרפתית. גיל הבגרות היה אז 21. לכן צריך לדעת מתי נלי עלתה ובת כמה הייתה.",
    "המכשלה השנייה היא כלל 50 השנה. מי שצרפתי מכוח הורה, ובמשך 50 שנה לפחות לא גר בצרפת ולא פנה לרשויות הצרפתיות, עלול לאבד את האזרחות “מחמת אי-שימוש” [S4]. פנייה לרשויות היא למשל בקשה לדרכון או לתעודת זהות, רישום לידה או רישום בקונסוליה. נלי כנראה חיה בישראל עשרות שנים, ולכן זה הסיכון העיקרי. כל דרכון, תעודת זהות או כרטיס קונסולרי צרפתי שהיה לנלי או לילדים חשוב, גם אם פג תוקפו [S2]. אם עוד לא עברו 50 שנה מאז שנלי עזבה את צרפת, כדאי לשאול עורך דין אם להגיש בהקדם.",
    "מה ידוע עכשיו. נלי נולדה ב-28 ביוני 1957 [S17], לפי המשפחה בפריז, במונמארטר (רובע 18) [S1]. לפי רשימת העולים, היא הגיעה מצרפת באניה “דן” ב-20 ביולי 1971 עם אביה [[P8|נסים]] (יליד 1916), אמה [[P9|רחל]] (ילידת 1917) ואחיה [[P11|ויליאם]] (יליד 1950, רשום ברשימה “הי”). המשפחה נשלחה לרמלה [S21]. ביום ההגעה הייתה בת 14, כלומר קטינה, ולכן כלל אובדן האזרחות הישן, שחל על בגירים, כנראה לא נגע בה. מאז העלייה חלפו יותר מ-55 שנה, ולכן כלל 50 השנה רלוונטי: התיק יישען על הוכחה שנלי או הילדים התנהלו מול צרפת כאזרחים אחרי העלייה, למשל דרכון, תעודת זהות או רישום בקונסוליה, גם אם פג תוקפם [S4] [S2]. אם אין מסמך כזה, כדאי לשאול עורך דין על הצהרה על סמך קשרים ממשיים עם צרפת (סעיף 21-14 לקוד האזרחי, לא אומת ממקור רשמי בבדיקה הזאת).",
    "העלייה הראשונה של ההורים. לפי המשפחה, ניסים ורחל עלו לישראל כבר בשנות ה-50 וחזרו לצרפת לפני שנלי נולדה [S1]. אם ניסים היה אזרח צרפתי וקיבל אז אזרחות ישראלית כמבוגר, צריך לבדוק עם עורך דין אם זה פגע באזרחות הצרפתית שלו לפני 1957. הכללים של אותה תקופה לא נבדקו כאן ממקור רשמי (Q54).",
    "הצעד הבא בצד הצרפתי. נסים נולד ב-1916, כנראה בתוניסיה, שהייתה אז תחת חסות צרפת ולא חלק מצרפת. לכן, אם היה צרפתי, הוא קיבל את האזרחות בהתאזרחות, ולא מעצם הלידה. צו התאזרחות מתפרסם בעיתון הרשמי של צרפת (Journal officiel). בתקופת החסות הקל צו מ-1910 על התאזרחות של יהודי תוניסיה, ולפי חוקי מורינו מ-1923 רבים מהם נעשו זכאים לאזרחות צרפתית [S27]. שנת הלידה 1916 ושם האב כליפה, שמופיעים ברשימת העולים [S21], עוזרים לאתר צו כזה. במרשם הפטירות הצרפתי לא נמצא נסים כהן יליד 1916 [S13]. זה לא מוכיח שלא היה צרפתי, כי במרשם מופיעות רק פטירות שנרשמו ברשומות האזרחיות של צרפת.",
    "מסלול חדש דרך מימי. [[P10|מימי]], אחותה הבכורה של נלי, נולדה בטוניס ב-11 במרץ 1940 ונפטרה בפריז ב-28 בינואר 2021, בשם Emma Maiha Jaoui [S24]. את רשומות הלידה של אזרחים צרפתים שנולדו בתוניסיה מחזיק השירות המרכזי לרשומות אזרחיות (SCEC) בנאנט, והוא מנפיק תעודות לידה רק של אזרחים צרפתים [S3]. לכן, אם יש שם תעודת לידה של מימי מ-1940, המשפחה הייתה רשומה כצרפתית כבר אז. זו ראיה חזקה שנסים היה צרפתי גם כשנלי נולדה ב-1957 (Q52). ילדיה של מימי רשאים לבקש את התעודה בכל עת. לפי הנוסח באתר הרשמי, אחרי 75 שנה מתאריך המסמך גם קרובים אחרים רשאים. הבקשה בחינם, אונליין או בדואר [S3]. תעודת הפטירה של מימי מפריז פתוחה לכל אחד ובחינם, ומופיעים בה שמות ההורים, כולל שם הנעורים של רחל [S20].",
    "מה עושים, לפי הסדר. 1) תמצית רישום של נלי מלשכת רשות האוכלוסין. קרוב מדרגה ראשונה מגיש בקשה ידנית בלשכה, בלי תשלום, והתמצית מודפסת במקום. היא כוללת ארץ ויישוב לידה, שמות ההורים ותאריך העלייה [S5]. 2) עם העיר והתאריך מזמינים copie intégrale, העתק מלא של תעודת הלידה של נלי, מהעירייה שבה נולדה. ילדים ונכדים רשאים לבקש, זה בחינם ואפשר אונליין [S3]. ההעתק המלא מציג את ההורים, ולפעמים גם הערה בשוליים על אזרחות. 3) הוכחה לאזרחות של ההורה הצרפתי, אם הייתה כזו: תעודת זהות או דרכון צרפתי של ניסים, livret de famille (פנקס משפחה צרפתי), צו התאזרחות, או מסמך מצבא צרפת [S2].",
    "4) כל ילד מגיש בקשה לתעודת אזרחות צרפתית (CNF) בדואר לבית המשפט בפריז: tribunal judiciaire de Paris, service de la nationalité française. ממלאים טופס cerfa 16237, והבקשה בחינם. כל המסמכים במקור. תעודות מישראל מגישים בהעתק מלא, עם תרגום של מתרגם מוסמך ליד בית משפט לערעורים בצרפת, ולחלקן צריך אפוסטיל [S2]. הקונסוליה בישראל לא מטפלת ב-CNF ולא עוזרת להכין את התיק [S4]. 5) לבית המשפט יש 6 חודשים להחליט, והוא יכול להאריך פעמיים, עד 18 חודשים. אם לא מגיעה תשובה, זה סירוב. על סירוב מערערים תוך 6 חודשים, ורק באמצעות עורך דין [S2]. 6) עם CNF ביד פונים לקונסוליה כדי להוציא דרכון [S4].",
    "ייתכן שיש מסלול נוסף, דרך [[P1|אילן]]. אם להורים שלו הייתה אזרחות צרפתית בתוניסיה, ייתכן שגם אילן היה צרפתי מלידה. זו השערה בלבד, וצריך לשאול עליה את [[P5|ויליאם]] ואת [[P6|ג׳נט]]. תעודות לידה של צרפתים שנולדו בתוניסיה מזמינים היום מהשירות הצרפתי לרשומות של נולדים בחו״ל, בנאנט [S3].",
    "לפני שמשקיעים בתרגומים ובאפוסטילים צריך לברר שלוש עובדות: איזו אזרחות הייתה להורים של נלי ביום לידתה, באיזו עיר ובאיזה תאריך נולדה, ומתי עלתה ובת כמה הייתה. עם התשובות האלה כדאי להתייעץ עם עורך דין שמתמחה באזרחות צרפתית, כי הכללים ההיסטוריים מורכבים."
   ],
   "open": "לא ידוע: עיר הלידה של נלי, האם נסים או רחל היו אזרחים צרפתים ביום לידתה, והאם היה לנלי או לילדים מסמך צרפתי כלשהו אחרי העלייה. לא אומת ממקור רשמי: איך בדיוק סופרים את 50 השנה, ומסלול ההצהרה לפי סעיף 21-14.",
   "people": [
    "P2",
    "P8",
    "P9",
    "P1",
    "P12",
    "P13",
    "P14",
    "P10"
   ],
   "sources": [
    "S1",
    "S2",
    "S3",
    "S4",
    "S5",
    "S13",
    "S17",
    "S20",
    "S21",
    "S24",
    "S27"
   ],
   "questions": [
    "Q18",
    "Q19",
    "Q20",
    "Q21",
    "Q22",
    "Q23",
    "Q24",
    "Q14",
    "Q26",
    "Q27",
    "Q34",
    "Q42",
    "Q44",
    "Q52"
   ]
  },
  {
   "id": "T2",
   "lang": "he",
   "status": "mixed",
   "period": "עשרות שנים – 2026",
   "title": "דירת עמידר באברהם שפירא, רמלה",
   "lead": "[[P1|אילן]] ו[[P2|נלי]] גרו שנים רבות בדירת עמידר ברמלה, ושם גידלו את [[P12|מירב]], את [[P13|ניסים]] ואת [[P14|אליאן]] [S1]. בספח תעודת הזהות של נלי משנת 2005 הכתובת היא אברהם שפירא [S17]. זו הראיה הרשמית הראשונה למגורים בדירה.",
   "paragraphs": [
    "איפה זה. ברמלה יש שני רחובות בשם שפירא: אברהם שפירא ומשה חיים שפירא [S19]. הכתובת בספח היא אברהם שפירא [S17]. במפה הפתוחה הרחוב מסומן בשם א. שפירא, בלי מספרי בתים [S9]. הגוש והחלקה עוד לא נמצאו.",
    "קשר אפשרי לעלייה של 1971. המשפחה של נלי נשלחה לרמלה כשעלתה ביולי 1971 [S21]. עדיין לא ידוע אם הדירה באברהם שפירא הוקצתה קודם להוריה. תיק הדייר בעמידר יראה מי היה השוכר הראשון ומאיזו שנה (Q48).",
    "למה זה חשוב. אחרי ששני הדיירים נפטרו, בן משפחה יכול להיות מוכר כ“דייר ממשיך”: בן זוג, ילד, נכד או הורה [S6]. התנאי הראשון הוא שהדייר המקורי גר בדירה לפחות 5 שנים לפני הפטירה. בנוסף, הקרוב צריך לעמוד באחת משתי דרכים. בדרך הרגילה הוא גר עם הדייר לפחות 3 שנים בסמוך לפטירה, ועומד בעצמו בתנאי הזכאות לדיור ציבורי. בדרך של כללי המעבר הוא גר בדירה לפחות 4 שנים רצופות, בתקופה שקשורה לתאריך 1.8.2009, ואז הוא לא חייב לעמוד בעצמו בתנאי הזכאות [S6].",
    "מחליטה הוועדה המחוזית בחברה המשכנת, וערעור מגישים במשרדי החברה. משם הערעור עובר לוועדת אכלוס עליונה במשרד הבינוי והשיכון [S6]. מי שלא הוכר צריך לפנות את הדירה תוך 9 חודשים מקבלת ההודעה [S6]. בתי המשפט דחו בקשות של ילדים שלא הוכיחו שגרו בדירה ברציפות לפני הפטירה [S8]. לפי כל זכות, היום דיירי דיור ציבורי לא יכולים לקנות את הדירה [S7].",
    "ראיות שכדאי לאסוף, מהחזקה ביותר. 1) מעמידר: חוזה השכירות המקורי, תיק הדייר והיסטוריית התשלומים. באתר עמידר יש עמוד טפסים, ובו טופס לעיון במידע [S11]. 2) ממשרד הפנים: כל אחד מהילדים יכול להוציא לעצמו אונליין תמצית רישום מורחבת עם “כתובות קודמות”, וכך רואים מתי היה רשום בכתובת [S5]. אצל אילן ונלי התמצית הרגילה מראה רק את הכתובת האחרונה, וכתובות קודמות של נפטר דורשות צו בית משפט [S5].",
    "3) הצעות שעוד לא נבדקו מול נוהל: היסטוריית ארנונה מעיריית רמלה, רישומים מבתי הספר והגנים, ביטוח לאומי (קצבאות ילדים), קופת חולים, וחשבונות חשמל, מים וטלפון ישנים. 4) מהבית: תמונות מתוארכות מהדירה, מכתבים והזמנות עם הכתובת, ותצהירים של שכנים ותיקים.",
    "מה חסר כדי להמשיך. צריך לדעת למה נדרשת ההוכחה, למשל המשך דיירות של אחד הילדים או מכתב מעמידר, והאם יש מועד אחרון. צריך גם לדעת מי גר בדירה בשנים שלפני הפטירות, ובאיזו שנה נכנסה המשפחה לדירה."
   ],
   "open": "שנת הכניסה לדירה. שם הרחוב הרשמי, הגוש והחלקה. האם אחד הילדים גר עם ההורים בדירה לפני הפטירה. האם עמידר כבר שלחה הודעה.",
   "people": [
    "P1",
    "P2",
    "P12",
    "P13",
    "P14"
   ],
   "sources": [
    "S1",
    "S5",
    "S6",
    "S7",
    "S8",
    "S9",
    "S11",
    "S17",
    "S19",
    "S21"
   ],
   "questions": [
    "Q6",
    "Q7",
    "Q29",
    "Q30",
    "Q33",
    "Q25",
    "Q40",
    "Q48"
   ]
  },
  {
   "id": "T3",
   "lang": "he",
   "status": "mixed",
   "period": "לפני העלייה – 2026",
   "title": "מטוניס ומצרפת לרמלה: מה ידוע היום",
   "lead": "תמונת המצב לפי ידע משפחתי, עם רשומת הקבורה של אילן כמסמך ראשון.",
   "paragraphs": [
    "[[P1|אילן כהן]], ששמו המקורי אליהו, נולד ב-17 בפברואר 1949 [S18] ועלה לישראל מתוניסיה [S1]. הוריו הם [[P3|אברהם]] ו[[P4|פורטונה]], ולהם היה מוסך גדול בטוניס. מבין ההורים רק פורטונה עלתה לישראל [S1]. שם האב, אברהם, רשום גם ברשומת הקבורה של אילן [S16]. לאילן היו אח בשם [[P5|ויליאם]] ואחות בשם [[P6|ג׳נט]]. הייתה לו גם אחות שנפטרה צעירה, ואולי קראו לה [[P7|אליאן]] [S1]. בישראל שירת כלוחם בצה״ל [S1].",
    "[[P2|נלי כהן]], שגם שם הנעורים שלה הוא כהן, נולדה בצרפת ב-28 ביוני 1957 [S17], לפי המשפחה בפריז, במונמארטר [S1]. הוריה, [[P8|נסים]] (יליד 1916, בן כליפה) ו[[P9|רחל]] (ילידת 1917), גרו קודם בתוניסיה. בשנות ה-50 עלו לישראל בפעם הראשונה, חזרו לצרפת, ועלו שוב ב-1971 [S1] [S21]. אחיה הם [[P10|מאימה (מימי)]] ו[[P11|ויליאם]] [S1]. מימי, הבכורה, נולדה בטוניס ב-1940 [S24]. היא עלתה אחרי ההורים, עם בעלה [[P20|פרנסואה]] ועם ילדיהם ז׳אן-פול, אריק ורוני, וב-1977 נולדה בישראל בתם [[P16|יעל]] [S1]. מאוחר יותר חזרה מימי לצרפת, ונפטרה בפריז ב-28 בינואר 2021 [S24].",
    "אילן, שנרשם אז בשם אלן, הגיע בגיל 18 עם אמו פורטונה, עם אחיו ויליאם ועם אחיותיו ג׳נט ואיוון (אולי אליאן), באניה “ת. הרצל” של צים ב-14 באוגוסט 1967. המשפחה נשלחה לנתניה [S25]. נלי הגיעה עם הוריה ועם אחיה [[P11|ויליאם]] (יליד 1950, רשום ברשימה “הי”) באניה “דן” ב-20 ביולי 1971, והמשפחה נשלחה לרמלה [S21]. נלי נשלחה לפנימייה [S1]. הם התחתנו בישראל ונולדו להם שלושה ילדים: [[P12|מירב]] ב-1977, [[P13|ניסים]] ב-1981 ו[[P14|אליאן]] ב-1983 [S17]. במשך שנים רבות גרה המשפחה בדירת עמידר ברחוב אברהם שפירא ברמלה [S17] [S1].",
    "אילן נפטר ב-18 בפברואר 2026 (ב׳ באדר תשפ״ו) ונקבר למחרת בבית העלמין החדש ברמלה, בחלקה מא [S16]. נלי נקברה באפריל 2026 באותו בית עלמין [S1]."
   ],
   "open": "חסרים שנות לידה, תאריכי עלייה, שמות הנעורים של פורטונה ושל רחל, ומה עלה בגורלו של אברהם.",
   "people": [
    "P1",
    "P2",
    "P3",
    "P4",
    "P5",
    "P6",
    "P7",
    "P8",
    "P9",
    "P10",
    "P11",
    "P12",
    "P13",
    "P14",
    "P18",
    "P20",
    "P16"
   ],
   "sources": [
    "S1",
    "S16",
    "S17",
    "S18",
    "S21",
    "S24",
    "S25"
   ],
   "questions": [
    "Q2",
    "Q3",
    "Q10",
    "Q13",
    "Q22",
    "Q37",
    "Q38",
    "Q39",
    "Q41",
    "Q42",
    "Q43"
   ]
  },
  {
   "id": "T4",
   "lang": "he",
   "status": "documented",
   "period": "1967, 1971",
   "title": "האוניות: מי הגיע איתם",
   "lead": "שתי המשפחות הגיעו לישראל באוניות. המשפחה של [[P1|אילן]] הגיעה ב-14 באוגוסט 1967, והמשפחה של [[P2|נלי]] ב-20 ביולי 1971 [S25] [S21].",
   "paragraphs": [
    "אוגוסט 1967. ב-5 ביוני 1967, ביום הראשון של מלחמת ששת הימים, פרעו אלפי מפגינים בטוניס. הם הרסו חנויות של יהודים והציתו בתי תפילה, ובהם בית הכנסת הגדול של טוניס, שבו נשרפו ספרי תורה. אחרי הפרעות עלו לישראל 2,362 יהודים מתוניסיה [S27]. [[P4|פורטונה]] וארבעת ילדיה היו ביניהם. הם הגיעו כעשרה שבועות אחרי הפרעות, באניה “ת. הרצל”, שלפי המשפחה הייתה אניית צים [S25] [S1].",
    "על “ת. הרצל” הגיעו באותו יום 70 עולים, רובם משפחות צעירות ממרוקו ומתוניסיה. היו גם כמה נוסעים מאנגליה, מהולנד ומברזיל, ותושב חוזר מאיטליה. שלוש משפחות נשלחו לנתניה, ל“נורדאו”: משפחת כהן מתוניסיה, משפחת בן-דוד ממרוקו (שמעון וג׳ורג׳ט ושלושה ילדים) ומשפחת קסוס ממרוקו (יוסף וחסינה ושלושה ילדים). כנראה גרו בהתחלה באותו מקום. אחרים נשלחו לבאר שבע, לקרית אתא, לפתח תקווה, ללוד, לאשדוד, לעכו ולירושלים. באוגוסט 1967 כולו הגיעו באוניות 593 עולים ובמטוסים 764 [S25].",
    "יולי 1971. על “דן” הגיעו ב-20 ביולי 1971 ‏123 נוסעים: 83 עולים, 38 תושבים ארעיים ושני תושבים חוזרים. כמעט כולם באו מצרפת [S21]. היו על האניה עוד משפחות כהן מצרפת, שאינן קשורות למשפחה. למשל, משפחת רנה והוגט כהן, עם עשרה ילדים לפי הרשימה, נשלחה לחדרה. [[P8|נסים]], [[P9|רחל]], [[P11|ויליאם]] ו[[P2|נלי]] היו המשפחה היחידה מהאניה שנשלחה לרמלה. ביולי 1971 כולו הגיעו לישראל באוניות 975 איש ובמטוסים 2,437 [S21].",
    "אנשים מוכרים. בדקתי את ראשי המשפחות בשתי הרשימות מול ויקיפדיה העברית. לא נמצא אף נוסע מוכר. לתא״ל שמעון בן-דוד יש ערך, אבל הוא אדם אחר: נולד ב-1936 בלוב, ואילו הנוסע נולד ב-1939 במרוקו."
   ],
   "open": "לא ידוע: איפה בדיוק היה “נורדאו” בנתניה, וכמה זמן גרה בו המשפחה של אילן. גם לא ידוע איפה גרה המשפחה של נלי ברמלה בהתחלה.",
   "people": [
    "P1",
    "P2",
    "P4",
    "P5",
    "P6",
    "P7",
    "P8",
    "P9",
    "P11"
   ],
   "sources": [
    "S25",
    "S21",
    "S27",
    "S1"
   ],
   "questions": [
    "Q53"
   ]
  }
 ],
 "log": [
  {
   "date": "2026-12-27",
   "where": "service-public.gouv.fr",
   "url": "https://www.service-public.gouv.fr/",
   "result": "נקראו נוהל ה-CNF (F1051) ונוהל הזמנת תעודת לידה (F1427).",
   "people": [
    "P2"
   ],
   "sources": [
    "S2",
    "S3"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "שגרירות צרפת בישראל",
   "url": "https://il.diplomatie.gouv.fr/fr/identite/nationalite-francaise",
   "result": "נקרא הדף Nationalité française.",
   "people": [
    "P2"
   ],
   "sources": [
    "S4"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "כל זכות",
   "url": "https://www.kolzchut.org.il/",
   "result": "נקראו הדפים על תמצית רישום, דייר ממשיך, רכישת דירה, ופסק דין על דיירים ממשיכים.",
   "people": [
    "P1",
    "P2"
   ],
   "sources": [
    "S5",
    "S6",
    "S7",
    "S8"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "עמידר",
   "url": "https://www.amidar.co.il/wps/portal/amidar/general/forms",
   "result": "באתר יש עמוד טפסים וטופס עיון. התוכן לא נבדק לעומק.",
   "people": [
    "P1",
    "P2"
   ],
   "sources": [
    "S11"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "matchID (מרשם הפטירות הצרפתי)",
   "url": "https://deces.matchid.io/",
   "query": "פטירות 2026 בישראל",
   "result": "אין עדיין רשומות פטירה לנלי או לאילן במרשם הצרפתי.",
   "people": [
    "P1",
    "P2",
    "P4",
    "P8"
   ],
   "sources": [
    "S13"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "הארכיון הציוני המרכזי",
   "url": "https://www.zionistarchives.org.il/he/archives-services/family-research",
   "result": "באתר אין מאגר שמות פתוח של רשימות עולים. יש שירות איתור מידע משפחתי בבקשה בכתב.",
   "people": [
    "P1",
    "P2"
   ],
   "sources": []
  },
  {
   "date": "2026-12-27",
   "where": "מסמכי המשפחה",
   "result": "התקבלו תעודת הזהות והספח של נלי (2005) ותעודת הזהות של אילן (2016). נוספו תאריכי לידה, שמות הורים, כתובת וילדים.",
   "people": [
    "P1",
    "P2",
    "P8",
    "P9",
    "P12",
    "P13",
    "P14"
   ],
   "sources": [
    "S17",
    "S18"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "data.gov.il: רשימת רחובות",
   "url": "https://data.gov.il/dataset/321",
   "query": "שפירא, רמלה",
   "result": "ברמלה שני רחובות: שפירא אברהם (214) ושפירא משה חיים (422). הכתובת בספח תואמת לרחוב 214.",
   "people": [
    "P1",
    "P2"
   ],
   "sources": [
    "S19"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "OpenStreetMap (Overpass)",
   "url": "https://overpass-api.de/",
   "query": "רחובות בשם שפירא בתחום רמלה",
   "result": "נמצא רחוב א. שפירא במרכז-מזרח רמלה, בלי מספרי בתים. המפה עודכנה למיקום הזה.",
   "people": [
    "P1",
    "P2"
   ],
   "sources": [
    "S9"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "ארכיון המדינה: כל רשימות העולים 1966–1975 (93 רשימות, 13,311 עמודים)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "חיפוש בטקסט הממוחשב של כל העמודים: משפחות כהן מצרפת, נלי, נסים/ניסים, רחל, מאימה/מימי, ויליאם, פורטונה, אילן/אלן",
   "result": "נמצאה המשפחה של נלי: רשימת האניה “דן”, 20.7.1971, עמוד 19 (S21).",
   "people": [
    "P2",
    "P8",
    "P9",
    "P10",
    "P11"
   ],
   "sources": [
    "S21",
    "S12"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "ארכיון המדינה: כל רשימות העולים 1966 – יוני 1975",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "מאימה/מימי כראש משפחה או כאשה (כולל חיפוש מקורב לשגיאות זיהוי); שורות מצרפת שבהן שם האב נסים; גאווי/ז׳אוי/ג׳אווי; פרנסואה עם ז׳אן-פול, אריק ורוני; יעל, אריק ובנז׳מן",
   "result": "המשפחה של מימי לא נמצאה. האוסף המקוון מסתיים ביוני 1975, ולכן עלייה ב-1975–1977 לא מכוסה בו.",
   "people": [
    "P10",
    "P20",
    "P17",
    "P21",
    "P22"
   ],
   "sources": [
    "S12"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "matchID (מרשם הפטירות הצרפתי)",
   "url": "https://deces.matchid.io/",
   "query": "Jaoui שנפטרו 2017–2024; שמות פרטיים Maima/Mayma/Meima; François Jaoui",
   "result": "נמצאו (המשפחה אישרה): Emma Maiha Jaoui (נולדה ב-11.3.1940 בטוניס, נפטרה ב-28.1.2021 בפריז 19, אקט 117) ו-Fraji François Jaoui (נולד ב-26.12.1934 בלה גולט, נפטר ב-5.10.2002 בפריז 13) (S24).",
   "people": [
    "P10",
    "P20"
   ],
   "sources": [
    "S24",
    "S13"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "service-public.gouv.fr: Copie intégrale d’acte de naissance (F1427)",
   "url": "https://www.service-public.gouv.fr/particuliers/vosdroits/F1427",
   "query": "תעודת לידה של אדם שנולד בתוניסיה",
   "result": "מבקשים מה-SCEC בנאנט (11, rue de la Maison Blanche, 44941 Nantes Cedex 09) או אונליין (R1405), בחינם. השירות מנפיק תעודות לידה רק של אזרחים צרפתים. צאצאים רשאים תמיד, ואחרים אחרי 75 שנה מתאריך המסמך. כל אחד יכול לקבל תמצית בלי שמות ההורים.",
   "people": [
    "P10",
    "P8"
   ],
   "sources": [
    "S3"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "ארכיון המדינה: רשימת עולים אוגוסט–אוקטובר 1967 (גל-15507-2), רשימות האניות 13–21.8.1967",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "שורות כהן ותוניסיה באניות “ת. הרצל” (14.8), “דן” (14.8), “מספיה” (15.8), “אורדו” ו“בלקיס” (16.8), “מולדת” (21.8)",
   "result": "נמצאה המשפחה של אילן באניה “ת. הרצל”, 14.8.1967, עמוד 11 (S25). הזיהוי הממוחשב קרא “אלץ” במקום אלן.",
   "people": [
    "P1",
    "P4",
    "P5",
    "P6",
    "P7"
   ],
   "sources": [
    "S25",
    "S12"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "מידע מהמשפחה",
   "url": "",
   "query": "מקום הלידה של נלי, העלייה הראשונה של ההורים, אישור רשימת “ת. הרצל”",
   "result": "נלי נולדה בפריז, במונמארטר. ההורים עלו בשנות ה-50, חזרו לצרפת ועלו שוב ב-1971. “אלן” ברשימת “ת. הרצל” הוא אילן; השם איוון מוכר, לא ודאי.",
   "people": [
    "P2",
    "P8",
    "P9",
    "P1",
    "P7"
   ],
   "sources": [
    "S1"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "BillionGraves ו-JewishGen JOWBR",
   "url": "https://www.jewishgen.org/databases/cemetery/jowbr_2.php?rec=J_FRANCE_0044495",
   "query": "Emma Jaoui; Jaoui 2021; Fraji/François Jaoui",
   "result": "נמצא קברו של François Yaacov JAOUI (1934–2002) בבית העלמין של אלפורוויל, בחלקה היהודית מספר 7 (S26). למימי לא נמצאה רשומת קבורה; הסקר של החלקה הזאת נעשה לפני 2021.",
   "people": [
    "P10",
    "P20"
   ],
   "sources": [
    "S26"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "paris.fr ו-alfortville.fr",
   "url": "https://www.alfortville.fr/funeraire-cimetiere",
   "query": "איתור קבר בבתי העלמין של פריז ושל אלפורוויל",
   "result": "בפריז אין כלי חיפוש מקוון לקברים אחרי 1971; פונים בכתב לשירות בתי העלמין המרכזי, עם הוכחת קרבה. בית העלמין של אלפורוויל: 180 rue Étienne-Dolet, טלפון ‎+33 1 58 73 28 69, השומר במקום בימי חול.",
   "people": [
    "P10"
   ],
   "sources": [
    "S26"
   ]
  },
  {
   "date": "2026-12-27",
   "where": "ארכיון המדינה: רשימות העולים 1949–1958 (76 רשימות)",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "כהן נסים ילידי 1913–1919; נסים בן כליפה; משפחות כהן מתוניסיה",
   "result": "העלייה הראשונה של ניסים ורחל לא נמצאה. קרוב אפשרי, לא מאומת: כהן רפאל, יליד 1919, בן כליפה וזלילה, מתוניסיה, יולי 1950.",
   "people": [
    "P8",
    "P9",
    "P18"
   ],
   "sources": [
    "S12"
   ]
  },
  {
   "date": "2026-12-28",
   "where": "ארכיון המדינה: רשימת “ת. הרצל” 14.8.1967 ורשימת “דן” 20.7.1971, כולל עמודי הסיכום החודשי",
   "url": "https://journaliststudio.google.com/pinpoint/search?collection=585158a3cc8e02af",
   "query": "כל הנוסעים בשתי האניות; עמודי הסיכום של אוגוסט 1967 ושל יולי 1971",
   "result": "“ת. הרצל”: 70 עולים, רובם ממרוקו ומתוניסיה; שלוש משפחות נשלחו לנתניה, “נורדאו”. “דן”: 123 נוסעים (83 עולים); משפחת נסים כהן היחידה שנשלחה לרמלה.",
   "people": [
    "P1",
    "P2",
    "P4",
    "P8"
   ],
   "sources": [
    "S25",
    "S21"
   ]
  },
  {
   "date": "2026-12-28",
   "where": "ויקיפדיה העברית",
   "url": "https://he.wikipedia.org/",
   "query": "ראשי המשפחות בשתי הרשימות (כ-40 שמות)",
   "result": "לא נמצא נוסע מוכר באף אחת משתי האניות.",
   "people": [
    "P1",
    "P2"
   ],
   "sources": [
    "S25",
    "S21"
   ]
  }
 ]
};
