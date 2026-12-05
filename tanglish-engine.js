    (function () {
      if (window.__mjTanglishInit) return;
      window.__mjTanglishInit = true;

      const STORAGE_KEY = "MJ_TANGLISH_MODE_V1";
      const TARGET_IDS = new Set([
        "ordCustName",
        "ordPob",
        "ordQuestions",
        "ordRelatedQuestions",
        "detPredText",
        "detRemText",
        "astName",
        "astSpecialty",
        "workPred",
        "workRem",
        "workNote"
      ]);

      const QUICK_DICT = {
        // Astrology & App Terms
        "jathagam": "ஜாதகம்",
        "jaathagam": "ஜாதகம்",
        "jodhidam": "ஜோதிடம்",
        "jothidam": "ஜோதிடம்",
        "porutham": "பொருத்தம்",
        "vasthu": "வாஸ்து",
        "vaasthu": "வாஸ்து",
        "panchangam": "பஞ்சாங்கம்",
        "lagnam": "லக்னம்",
        "rasi": "ராசி",
        "raasi": "ராசி",
        "nakshatram": "நட்சத்திரம்",
        "natchathiram": "நட்சத்திரம்",
        "dosham": "தோஷம்",
        "dasa": "தசா",
        "dasai": "தசை",
        "bhukthi": "புக்தி",
        "bukthi": "புக்தி",
        "tamil": "தமிழ்",
        "thamizh": "தமிழ்",
        "vanakkam": "வணக்கம்",

        // Common Tamil Names (Male & Female)
        "karan": "கரண்",
        "thirunavukkarasu": "திருநாவுக்கரசு",
        "thirunaavukkarasu": "திருநாவுக்கரசு",
        "murugan": "முருகன்",
        "murugesan": "முருகேசன்",
        "karthik": "கார்த்திக்",
        "karthikeyan": "கார்த்திகேயன்",
        "subramani": "சுப்பிரமணி",
        "subramanian": "சுப்பிரமணியன்",
        "vignesh": "விக்னேஷ்",
        "vigneshwaran": "விக்னேஸ்வரன்",
        "ramesh": "ரமேஷ்",
        "ganesh": "கணேஷ்",
        "ganesan": "கணேசன்",
        "suresh": "சுரேஷ்",
        "dinesh": "தினேஷ்",
        "mahesh": "மகேஷ்",
        "rajesh": "ராஜேஷ்",
        "prakash": "பிரகாஷ்",
        "praveen": "பிரவீன்",
        "prabhu": "பிரபு",
        "arun": "அருண்",
        "arunkumar": "அருண்குமார்",
        "aravind": "அரவிந்த்",
        "aravindhan": "அரவிந்தன்",
        "anand": "ஆனந்த்",
        "anandhan": "ஆனந்தன்",
        "ashok": "அசோக்",
        "balaji": "பாலாஜி",
        "bala": "பாலா",
        "balasubramanian": "பாலசுப்பிரமணியன்",
        "bharath": "பாரத்",
        "bharathi": "பாரதி",
        "chandran": "சந்திரன்",
        "deepak": "தீபக்",
        "elango": "இளங்கோ",
        "ezhil": "எழில்",
        "gokul": "கோகுல்",
        "gopal": "கோபால்",
        "govind": "கோவிந்த்",
        "govindhan": "கோவிந்தன்",
        "hari": "ஹரி",
        "harish": "ஹரிஷ்",
        "jagan": "ஜெகன்",
        "jayakumar": "ஜெயக்குமார்",
        "kalyan": "கல்யாண்",
        "kannan": "கண்ணன்",
        "kathir": "கதிர்",
        "kathiravan": "கதிரவன்",
        "krishna": "கிருஷ்ணா",
        "krishnan": "கிருஷ்ணன்",
        "krishnamoorthy": "கிருஷ்ணமூர்த்தி",
        "kumar": "குமார்",
        "kumaran": "குமரன்",
        "lakshmanan": "லட்சுமணன்",
        "loganathan": "லோகநாதன்",
        "madan": "மதன்",
        "mani": "மணி",
        "manikandan": "மணிகண்டன்",
        "manoj": "மனோஜ்",
        "marimuthu": "மாரிமுத்து",
        "mohan": "மோகன்",
        "muthu": "முத்து",
        "muthukumar": "முத்துக்குமார்",
        "nagaraj": "நாகராஜ்",
        "natarajan": "நடராஜன்",
        "naveen": "நவீன்",
        "palani": "பழனி",
        "pandi": "பாண்டி",
        "pandian": "பாண்டியன்",
        "parthiban": "பார்த்திபன்",
        "perumal": "பெருமாள்",
        "ponnusamy": "பொன்னுசாமி",
        "prasanth": "பிரசாந்த்",
        "prem": "பிரேம்",
        "raghav": "ராகவ்",
        "raja": "ராஜா",
        "rajan": "ராஜன்",
        "rajendran": "ராஜேந்திரன்",
        "ram": "ராம்",
        "raman": "ராமன்",
        "ramanathan": "ராமநாதன்",
        "ramachandran": "ராமச்சந்திரன்",
        "ramasamy": "ராமசாமி",
        "ranganathan": "ரங்கநாதன்",
        "ravi": "ரவி",
        "ravichandran": "ரவிச்சந்திரன்",
        "sakthi": "சக்தி",
        "sakthivel": "சக்திவேல்",
        "santhosh": "சந்தோஷ்",
        "saravanan": "சரவணன்",
        "sathish": "சதீஷ்",
        "satish": "சதீஷ்",
        "selvam": "செல்வம்",
        "selvaraj": "செல்வராஜ்",
        "senthil": "செந்தில்",
        "senthilkumar": "செந்தில்குமார்",
        "senthilnathan": "செந்தில்நாதன்",
        "shankar": "சங்கர்",
        "sankar": "சங்கர்",
        "shanmugam": "சண்முகம்",
        "siva": "சிவா",
        "sivakumar": "சிவகுமார்",
        "sivanathan": "சிவநாதன்",
        "sridhar": "ஸ்ரீதர்",
        "srinivasan": "ஸ்ரீநிவாசன்",
        "sriram": "ஸ்ரீராம்",
        "sundar": "சுந்தர்",
        "sundaram": "சுந்தரம்",
        "surya": "சூர்யா",
        "swaminathan": "சுவாமிநாதன்",
        "tamilselvan": "தமிழ்ச்செல்வன்",
        "thangavel": "தங்கவேல்",
        "thirumalai": "திருமலை",
        "udhay": "உதய்",
        "vadivel": "வடிவேல்",
        "vasanth": "வசந்த்",
        "vel": "வேல்",
        "velmurugan": "வேல்முருகன்",
        "venkatesh": "வெங்கடேஷ்",
        "venkatesan": "வெங்கடேசன்",
        "vetri": "வெற்றி",
        "vetrivel": "வெற்றிவேல்",
        "vijay": "விஜய்",
        "vijayakumar": "விஜயகுமார்",
        "vikram": "விக்ரம்",
        "vinoth": "வினோத்",
        "viswanathan": "விஸ்வநாதன்",
        "yuvaraj": "யுவராஜ்",
        "abhirami": "அபிராமி",
        "aishwarya": "ஐஸ்வர்யா",
        "anitha": "அனிதா",
        "anjali": "அஞ்சலி",
        "anusha": "அனுஷா",
        "archana": "அர்ச்சனா",
        "bhavani": "பவானி",
        "bhuvana": "புவனா",
        "chitra": "சித்ரா",
        "deepa": "தீபா",
        "devi": "தேவி",
        "divya": "திவ்யா",
        "durga": "துர்கா",
        "gayathri": "காயத்ரி",
        "geetha": "கீதா",
        "gomathi": "கோமதி",
        "indira": "இந்திரா",
        "janaki": "ஜானகி",
        "jaya": "ஜெயா",
        "jayanthi": "ஜெயந்தி",
        "jyothi": "ஜோதி",
        "kala": "கலா",
        "kalai": "கலை",
        "kalaiselvi": "கலைச்செல்வி",
        "kamala": "கமலா",
        "kanmani": "கண்மணி",
        "karpagam": "கற்பகம்",
        "kavitha": "கவிதா",
        "kavya": "காவ்யா",
        "keerthana": "கீர்த்தனா",
        "keerthi": "கீர்த்தி",
        "kokila": "கோகிலா",
        "lakshmi": "லட்சுமி",
        "latha": "லதா",
        "lavanya": "லாவண்யா",
        "madhu": "மது",
        "mahalakshmi": "மகாலட்சுமி",
        "malar": "மலர்",
        "malathi": "மாலதி",
        "mallika": "மல்லிகா",
        "meena": "மீனா",
        "meenakshi": "மீனாட்சி",
        "mythili": "மைதிலி",
        "nandhini": "நந்தினி",
        "nandini": "நந்தினி",
        "nirmala": "நிர்மலா",
        "nithya": "நித்யா",
        "padma": "பத்மா",
        "pavithra": "பவித்ரா",
        "pooja": "பூஜா",
        "poornima": "பூர்ணிமா",
        "prema": "பிரேமா",
        "priya": "பிரியா",
        "priyanka": "பிரியங்கா",
        "pushpa": "புஷ்பா",
        "radha": "ராதா",
        "radhika": "ராதிகா",
        "rajeshwari": "ராஜேஸ்வரி",
        "ramya": "ரம்யா",
        "rani": "ராணி",
        "rekha": "ரேகா",
        "revathi": "ரேவதி",
        "roja": "ரோஜா",
        "sandhya": "சந்தியா",
        "sangeetha": "சங்கீதா",
        "saranya": "சரண்யா",
        "saraswathi": "சரஸ்வதி",
        "saroja": "சரோஜா",
        "sathya": "சத்யா",
        "selvi": "செல்வி",
        "shanthi": "சாந்தி",
        "sharmila": "ஷர்மிளா",
        "sindhu": "சிந்து",
        "sowmya": "சௌமியா",
        "sridevi": "ஸ்ரீதேவி",
        "subha": "சுபா",
        "sudha": "சுதா",
        "suganya": "சுகன்யா",
        "sumathi": "சுமதி",
        "swathi": "ஸ்வாதி",
        "tamilselvi": "தமிழ்ச்செல்வி",
        "thenmozhi": "தேன்மொழி",
        "uma": "உமா",
        "usha": "உஷா",
        "vanitha": "வனிதா",
        "vasanthi": "வசந்தி",
        "vidya": "வித்யா",
        "vijaya": "விஜயா",
        "vimala": "விமலா",
        "yamuna": "யமுனா",

        // Tamil Nadu Towns & Districts
        "chennai": "சென்னை",
        "sankarapuram": "சங்கராபுரம்",
        "kallakurichi": "கள்ளக்குறிச்சி",
        "madurai": "மதுரை",
        "coimbatore": "கோயம்புத்தூர்",
        "trichy": "திருச்சி",
        "tiruchirappalli": "திருச்சிராப்பள்ளி",
        "salem": "சேலம்",
        "vellore": "வேலூர்",
        "thanjavur": "தஞ்சாவூர்",
        "tirunelveli": "திருநெல்வேலி",
        "erode": "ஈரோடு",
        "villupuram": "விழுப்புரம்",
        "cuddalore": "கடலூர்",
        "kanchipuram": "காஞ்சிபுரம்",
        "puducherry": "புதுச்சேரி",
        "pondicherry": "பாண்டிச்சேரி",
        "tiruppur": "திருப்பூர்",
        "tiruvannamalai": "திருவண்ணாமலை",
        "thoothukudi": "தூத்துக்குடி",
        "tuticorin": "தூத்துக்குடி",
        "dindigul": "திண்டுக்கல்",
        "namakkal": "நாமக்கல்",
        "karur": "கரூர்",
        "krishnagiri": "கிருஷ்ணகிரி",
        "dharmapuri": "தர்மபுரி",
        "kanyakumari": "கன்னியாகுமரி",
        "nagercoil": "நாகர்கோவில்",
        "nagapattinam": "நாகப்பட்டினம்",
        "kumbakonam": "கும்பகோணம்",
        "chidambaram": "சிதம்பரம்",
        "neyveli": "நெய்வேலி",
        "virudhunagar": "விருதுநகர்",
        "sivagangai": "சிவகங்கை",
        "ramanathapuram": "ராமநாதபுரம்",
        "theni": "தேனி",
        "pudukkottai": "புதுக்கோட்டை",
        "perambalur": "பெரம்பலூர்",
        "ariyalur": "அரியலூர்",
        "thiruvarur": "திருவாரூர்",
        "mayiladuthurai": "மயிலாடுதுறை",
        "tenkasi": "தென்காசி",
        "ranipet": "ராணிப்பேட்டை",
        "tirupattur": "திருப்பத்தூர்",
        "chengalpattu": "செங்கல்பட்டு",
        "thiruvallur": "திருவள்ளூர்",
        "hosur": "ஓசூர்",
        "pollachi": "பொள்ளாச்சி",
        "ooty": "ஊட்டி",
        "kodaikanal": "கொடைக்கானல்",
        "ulundurpet": "உளுந்தூர்பேட்டை",
        "vriddhachalam": "விருத்தாசலம்",
        "attur": "ஆத்தூர்",
        "rasipuram": "ராசிபுரம்",
        "bengaluru": "பெங்களூரு",
        "bangalore": "பெங்களூர்"
      };

      // Compound Tamil name roots that begin with dental ந (not ன)
      const NA_DENTAL_ROOTS = [
        "naath", "nath", "naarayan", "narayan", "naayag", "nayag",
        "naayak", "nayak", "naab", "nab", "naavuk", "navuk",
        "neela", "neel", "nivaas", "nivas", "nambi", "nandh", "nand",
        "nethr", "nidhi", "nirmal", "nitya", "nithya", "naga", "naaga",
        "nataraj", "narashim", "narasim", "nallasiv", "nallathamb"
      ];

      const NA_DENTAL_PREFIXES = [
        "thiru", "sri", "shri", "siva", "shiva", "raja", "jaya", "maha",
        "bala", "rama", "ram", "viswa", "swami", "sami", "jagan", "loga",
        "loka", "kasi", "ranga", "soma", "saba", "muthu", "arul", "gnana",
        "deva", "guru", "hari", "mani", "naga", "surya", "lakshmi",
        "venkata", "satya", "sathya", "anantha", "padma", "senthil",
        "tamil", "vetri", "amara", "kamala", "kanaka", "parama"
      ];

      const VOWELS = [
        ["aa", "\u0B86", "\u0BBE"],
        ["A",  "\u0B86", "\u0BBE"],
        ["ii", "\u0B88", "\u0BC0"],
        ["ee", "\u0B88", "\u0BC0"],
        ["I",  "\u0B88", "\u0BC0"],
        ["uu", "\u0B8A", "\u0BC2"],
        ["oo", "\u0B8A", "\u0BC2"],
        ["U",  "\u0B8A", "\u0BC2"],
        ["ai", "\u0B90", "\u0BC8"],
        ["ae", "\u0B8F", "\u0BC7"],
        ["E",  "\u0B8F", "\u0BC7"],
        ["au", "\u0B94", "\u0BCC"],
        ["ou", "\u0B94", "\u0BCC"],
        ["oa", "\u0B93", "\u0BCB"],
        ["O",  "\u0B93", "\u0BCB"],
        ["a",  "\u0B85", ""],
        ["i",  "\u0B87", "\u0BBF"],
        ["u",  "\u0B89", "\u0BC1"],
        ["e",  "\u0B8E", "\u0BC6"],
        ["o",  "\u0B92", "\u0BCA"]
      ];

      // Special full-syllable tokens (do not add pulli or consume vowel)
      const SPECIAL_TOKENS = [
        ["shri", "\u0BB8\u0BCD\u0BB0\u0BC0"],
        ["sri",  "\u0BB8\u0BCD\u0BB0\u0BC0"]
      ];

      const CONS = [
        ["thth", "\u0BA4\u0BCD\u0BA4"],
        ["dhdh", "\u0BA4\u0BCD\u0BA4"],
        ["ksh",  "\u0B95\u0BCD\u0BB7"],
        ["tth",  "\u0BA4\u0BCD\u0BA4"],
        ["ddh",  "\u0BA4\u0BCD\u0BA4"],
        ["nth",  "\u0BA8\u0BCD\u0BA4"],
        ["ndh",  "\u0BA8\u0BCD\u0BA4"],
        ["ng",   "\u0B99"],
        ["nj",   "\u0B9E"],
        ["ny",   "\u0B9E"],
        ["gn",   "\u0B9E"],
        ["nk",   "\u0B99\u0BCD\u0B95"],
        ["nd",   "\u0BA8\u0BCD\u0BA4"],
        ["nt",   "\u0BA8\u0BCD\u0BA4"],
        ["ch",   "\u0B9A"],
        ["sh",   "\u0BB7"],
        ["zh",   "\u0BB4"],
        ["th",   "\u0BA4"],
        ["dh",   "\u0BA4"],
        ["nh",   "\u0BA3"],
        ["lh",   "\u0BB3"],
        ["rh",   "\u0BB1"],
        ["n-",   "\u0BA8"],
        ["ph",   "\u0BAA"],
        ["bh",   "\u0BAA"],
        ["kh",   "\u0B95"],
        ["gh",   "\u0B95"],
        ["ss",   "\u0BB8"],
        ["tr",   "\u0BA4\u0BCD\u0BB0"],
        ["sr",   "\u0BB8\u0BCD\u0BB0"],
        ["N",    "\u0BA3"],
        ["L",    "\u0BB3"],
        ["R",    "\u0BB1"],
        ["S",    "\u0BB8"],
        ["k",    "\u0B95"],
        ["g",    "\u0B95"],
        ["c",    "\u0B9A"],
        ["s",    "\u0B9A"],
        ["j",    "\u0B9C"],
        ["t",    "\u0B9F"],
        ["d",    "\u0B9F"],
        ["n",    "\u0BA9"],
        ["p",    "\u0BAA"],
        ["b",    "\u0BAA"],
        ["m",    "\u0BAE"],
        ["y",    "\u0BAF"],
        ["r",    "\u0BB0"],
        ["l",    "\u0BB2"],
        ["v",    "\u0BB5"],
        ["w",    "\u0BB5"],
        ["f",    "\u0BAA"],
        ["h",    "\u0BB9"],
        ["z",    "\u0BB4"],
        ["q",    "\u0B95"],
        ["x",    "\u0B95\u0BCD\u0BB8"]
      ];

      const PULLI = "\u0BCD";

      function isTanglishEnabled() {
        try {
          const val = localStorage.getItem(STORAGE_KEY);
          return val === null ? true : val === "1";
        } catch (e) {
          return true;
        }
      }

      function setTanglishEnabled(on) {
        try {
          localStorage.setItem(STORAGE_KEY, on ? "1" : "0");
        } catch (e) {}
        updateToggleUi();
      }

      function shouldUseDentalNa(core, i, atStart) {
        if (atStart) return true;
        const rest = core.slice(i + 1).toLowerCase();
        if (rest.startsWith("th") || rest.startsWith("dh")) return true;
        const fromHere = core.slice(i).toLowerCase();
        for (let r = 0; r < NA_DENTAL_ROOTS.length; r++) {
          if (fromHere.startsWith(NA_DENTAL_ROOTS[r])) return true;
        }
        const before = core.slice(0, i).toLowerCase();
        for (let p = 0; p < NA_DENTAL_PREFIXES.length; p++) {
          if (before.endsWith(NA_DENTAL_PREFIXES[p])) return true;
        }
        return false;
      }

      function transliterateCore(core) {
        let out = "";
        let i = 0;
        let atStart = true;

        while (i < core.length) {
          // Check special full-syllable tokens like sri / shri
          let matchedSpecial = null;
          const lowerSlice = core.slice(i).toLowerCase();
          for (let sp = 0; sp < SPECIAL_TOKENS.length; sp++) {
            if (lowerSlice.startsWith(SPECIAL_TOKENS[sp][0])) {
              matchedSpecial = SPECIAL_TOKENS[sp];
              break;
            }
          }
          if (matchedSpecial) {
            out += matchedSpecial[1];
            i += matchedSpecial[0].length;
            atStart = false;
            continue;
          }

          let matchedC = null;
          for (let cIdx = 0; cIdx < CONS.length; cIdx++) {
            if (core.startsWith(CONS[cIdx][0], i)) {
              matchedC = CONS[cIdx];
              break;
            }
          }
          if (!matchedC) {
            const lc = core[i].toLowerCase();
            if (lc !== core[i]) {
              for (let cIdx = 0; cIdx < CONS.length; cIdx++) {
                if (CONS[cIdx][0].length === 1 && CONS[cIdx][0] === lc) {
                  matchedC = CONS[cIdx];
                  break;
                }
              }
            }
          }
          if (matchedC) {
            const pat = matchedC[0];
            let ch = matchedC[1];
            if (pat === "n" && shouldUseDentalNa(core, i, atStart)) {
              ch = "\u0BA8";
            }
            if (pat === "s" && i + 1 < core.length) {
              const nextChar = core[i + 1];
              if (!"aeiouAEIOU".includes(nextChar)) {
                ch = "\u0BB8";
              }
            }
            i += pat.length;
            atStart = false;

            let matchedV = null;
            for (let vIdx = 0; vIdx < VOWELS.length; vIdx++) {
              if (core.startsWith(VOWELS[vIdx][0], i)) {
                matchedV = VOWELS[vIdx];
                break;
              }
            }
            if (matchedV) {
              out += ch + matchedV[2];
              i += matchedV[0].length;
            } else {
              out += ch + PULLI;
            }
            continue;
          }

          let matchedV = null;
          for (let vIdx = 0; vIdx < VOWELS.length; vIdx++) {
            if (core.startsWith(VOWELS[vIdx][0], i)) {
              matchedV = VOWELS[vIdx];
              break;
            }
          }
          if (matchedV) {
            out += matchedV[1];
            i += matchedV[0].length;
            atStart = false;
            continue;
          }

          out += core[i];
          i += 1;
          atStart = false;
        }
        return out;
      }

      function mjTransliterateWordToTamil(word) {
        if (!word || !/[A-Za-z]/.test(word)) return word;
        const m = word.match(/^([^A-Za-z]*)([A-Za-z\-]+)([^A-Za-z\-]*)$/);
        if (!m) return word;
        const lead = m[1], core = m[2], trail = m[3];
        const hasExplicitControl = /[NLRS\-]/.test(core.slice(1));
        const lower = core.toLowerCase();
        if (!hasExplicitControl && QUICK_DICT[lower]) {
          return lead + QUICK_DICT[lower] + trail;
        }
        const normalized = core[0].toLowerCase() + core.slice(1);
        return lead + transliterateCore(normalized) + trail;
      }

      function replaceLastSub(str, fromStr, toStr, minIndex) {
        const idx = str.lastIndexOf(fromStr);
        if (idx === -1 || idx < (minIndex || 0)) return null;
        return str.slice(0, idx) + toStr + str.slice(idx + fromStr.length);
      }

      function mjGetTamilSuggestions(word) {
        const primary = mjTransliterateWordToTamil(word);
        const list = [primary];
        const add = function (v) {
          if (v && list.indexOf(v) === -1 && list.length < 7) {
            list.push(v);
          }
        };

        // 1. Automatic Short <-> Long Vowel (Kuril <-> Nedil) alternatives so users can type normal lowercase!
        // e.g. kodeeswaran -> கொடீஸ்வரன் & கோடீஸ்வரன்; karthik -> கர்திக் & கார்திக்
        const rawW = String(word || "");
        const vPairs = [["o", "O"], ["e", "E"], ["a", "A"], ["i", "I"], ["u", "U"]];
        for (let p = 0; p < vPairs.length && list.length < 7; p++) {
          const lo = vPairs[p][0], hi = vPairs[p][1];
          const idxLo = rawW.indexOf(lo);
          if (idxLo !== -1 && (idxLo === 0 || rawW[idxLo - 1] !== lo) && rawW[idxLo + 1] !== lo) {
            const altWord = rawW.slice(0, idxLo) + hi + rawW.slice(idxLo + 1);
            add(mjTransliterateWordToTamil(altWord));
          }
        }
        // Also try second vowel if word is longer (e.g., raja -> ராஜ -> ராஜா)
        const lastA = rawW.lastIndexOf("a");
        if (lastA > 1 && rawW[lastA - 1] !== "a" && rawW[lastA + 1] !== "a") {
          add(mjTransliterateWordToTamil(rawW.slice(0, lastA) + "A" + rawW.slice(lastA + 1)));
        }

        // 2. High-priority Tamil phonetic alternatives (covers all 3 n's, 3 l's, 2 r's, ndh/nd)
        const swaps = [
          ["\u0BA8\u0BCD\u0BA4", "\u0BA3\u0BCD\u0B9F", 0], // ந்த <-> ண்ட
          ["\u0BA3\u0BCD\u0B9F", "\u0BA8\u0BCD\u0BA4", 0],
          ["\u0BA3", "\u0BA9", 0], // ண <-> ன
          ["\u0BA9", "\u0BA3", 0],
          ["\u0BA9", "\u0BA8", 1], // middle ன <-> ந (e.g., compound names)
          ["\u0BA8", "\u0BA9", 1], // middle ந <-> ன
          ["\u0BB3", "\u0BB2", 0], // ள <-> ல
          ["\u0BB2", "\u0BB3", 0],
          ["\u0BB2", "\u0BB4", 0], // ல <-> ழ
          ["\u0BB4", "\u0BB3", 0], // ழ <-> ள
          ["\u0BB1", "\u0BB0", 0], // ற <-> ர
          ["\u0BB0", "\u0BB1", 0]
        ];
        const baseSnap = list.slice(0, 2);
        for (let b = 0; b < baseSnap.length && list.length < 7; b++) {
          for (let s = 0; s < swaps.length && list.length < 7; s++) {
            const alt = replaceLastSub(baseSnap[b], swaps[s][0], swaps[s][1], swaps[s][2]);
            if (alt) add(alt);
          }
        }
        return list;
      }

      window.mjTransliterateTanglishToTamil = mjTransliterateWordToTamil;
      window.mjGetTamilSuggestions = mjGetTamilSuggestions;

      function isEligibleInput(el) {
        if (!el || (el.tagName !== "INPUT" && el.tagName !== "TEXTAREA")) return false;
        if (el.readOnly || el.disabled) return false;
        if (el.tagName === "INPUT") {
          const typ = (el.type || "text").toLowerCase();
          if (typ !== "text" && typ !== "search") return false;
        }
        return TARGET_IDS.has(el.id) || el.getAttribute("data-mj-tamil") === "1";
      }

      let activeInput = null;
      let previewPill = null;

      function ensurePreviewPill() {
        if (previewPill) return previewPill;
        previewPill = document.createElement("div");
        previewPill.id = "mjTanglishPreviewPill";
        previewPill.style.cssText = [
          "position:fixed",
          "z-index:99999",
          "display:none",
          "flex-wrap:wrap",
          "align-items:center",
          "gap:6px",
          "padding:5px 9px",
          "border-radius:14px",
          "background:#0f172a",
          "color:#fde68a",
          "border:1px solid #f59e0b",
          "box-shadow:0 8px 20px rgba(0,0,0,0.4)",
          "font-size:12px",
          "font-weight:700",
          "max-width:94vw"
        ].join(";");
        document.body.appendChild(previewPill);
        return previewPill;
      }

      function hidePreview() {
        if (previewPill) previewPill.style.display = "none";
      }

      function getCurrentAsciiWordBeforeCaret(el) {
        const pos = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
        const left = el.value.slice(0, pos);
        const m = left.match(/([A-Za-z][A-Za-z\-]*)$/);
        return m ? { word: m[1], start: pos - m[1].length, end: pos } : null;
      }

      function applyTamilChoice(el, chosenTamil, appendSpace) {
        if (!isTanglishEnabled() || !isEligibleInput(el)) return false;
        const pos = typeof el.selectionStart === "number" ? el.selectionStart : el.value.length;
        const left = el.value.slice(0, pos);
        const right = el.value.slice(pos);
        const m = left.match(/([A-Za-z][A-Za-z\-]*)$/);
        if (!m) return false;
        const spacer = appendSpace ? " " : "";
        const newLeft = left.slice(0, left.length - m[1].length) + chosenTamil + spacer;
        el.value = newLeft + right;
        if (typeof el.setSelectionRange === "function") {
          el.setSelectionRange(newLeft.length, newLeft.length);
        }
        el.dispatchEvent(new Event("input", { bubbles: true }));
        hidePreview();
        return true;
      }

      function showPreviewFor(el) {
        if (!isTanglishEnabled() || !isEligibleInput(el)) {
          hidePreview();
          return;
        }
        const info = getCurrentAsciiWordBeforeCaret(el);
        if (!info || !info.word) {
          hidePreview();
          return;
        }
        const suggestions = mjGetTamilSuggestions(info.word);
        const pill = ensurePreviewPill();
        const rect = el.getBoundingClientRect();
        const top = Math.max(8, rect.top - 44);
        const left = Math.min(window.innerWidth - 280, Math.max(8, rect.left));
        pill.style.top = top + "px";
        pill.style.left = left + "px";
        pill.innerHTML = "";

        suggestions.forEach(function (sug, idx) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.style.cssText = idx === 0
            ? "background:#f59e0b;color:#0f172a;border:none;border-radius:9999px;padding:2px 9px;font-size:12px;font-weight:900;cursor:pointer;"
            : "background:#1e293b;color:#fde68a;border:1px solid #475569;border-radius:9999px;padding:2px 9px;font-size:12px;font-weight:700;cursor:pointer;";
          btn.textContent = idx === 0 ? "அ " + sug : sug;
          btn.title = "தமிழில் மாற்ற தட்டவும்";
          btn.onpointerdown = function (ev) {
            ev.preventDefault();
            applyTamilChoice(el, sug, false);
          };
          pill.appendChild(btn);
        });

        const offBtn = document.createElement("button");
        offBtn.type = "button";
        offBtn.style.cssText = "background:#334155;color:#fff;border:none;border-radius:9999px;padding:2px 7px;font-size:10px;font-weight:800;cursor:pointer;";
        offBtn.textContent = "EN";
        offBtn.title = "English-ல் தட்டச்சு செய்ய";
        offBtn.onpointerdown = function (ev) {
          ev.preventDefault();
          setTanglishEnabled(false);
          hidePreview();
        };

        pill.appendChild(offBtn);
        pill.style.display = "flex";
      }

      function convertWordBeforeCaret(el, appendSpace) {
        const info = getCurrentAsciiWordBeforeCaret(el);
        if (!info || !info.word) return false;
        return applyTamilChoice(el, mjTransliterateWordToTamil(info.word), appendSpace);
      }

      function convertTrailingWordsOnBlur(el) {
        if (!isTanglishEnabled() || !isEligibleInput(el)) return;
        if (!/[A-Za-z]/.test(el.value)) return;
        const converted = el.value.replace(/[A-Za-z][A-Za-z\-]*/g, function (w) {
          return mjTransliterateWordToTamil(w);
        });
        if (converted !== el.value) {
          el.value = converted;
          el.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }

      function updateToggleUi() {
        const btn = document.getElementById("mjTanglishToggleBtn");
        if (!btn) return;
        const on = isTanglishEnabled();
        btn.textContent = on ? "அ தமிழ்: ON" : "A Eng: ON";
        btn.style.cssText = on
          ? "padding:7px 11px;border-radius:999px;border:1.5px solid #A7F3D0;background:#10B981;color:#06281E;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;"
          : "padding:7px 11px;border-radius:999px;border:1.5px solid #CBD5E1;background:#E2E8F0;color:#1E293B;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap;";
      }

      function installTanglishListeners() {
        const btn = document.getElementById("mjTanglishToggleBtn");
        if (btn && !btn.__mjBound) {
          btn.__mjBound = true;
          btn.addEventListener("click", function () {
            const next = !isTanglishEnabled();
            setTanglishEnabled(next);
            if (!next) hidePreview();
            else if (activeInput) showPreviewFor(activeInput);
          });
        }
        updateToggleUi();

        if (!document.__mjTanglishBound) {
          document.__mjTanglishBound = true;

          document.addEventListener("focusin", function (e) {
            if (isEligibleInput(e.target)) {
              activeInput = e.target;
              showPreviewFor(activeInput);
            } else {
              activeInput = null;
              hidePreview();
            }
          });

          document.addEventListener("input", function (e) {
            if (!isEligibleInput(e.target) || !isTanglishEnabled()) return;
            activeInput = e.target;
            const pos = typeof e.target.selectionStart === "number" ? e.target.selectionStart : e.target.value.length;
            const left = e.target.value.slice(0, pos);
            const m = left.match(/([A-Za-z][A-Za-z\-]*)(\s)$/);
            if (m) {
              const tamil = mjTransliterateWordToTamil(m[1]);
              const right = e.target.value.slice(pos);
              const newLeft = left.slice(0, left.length - m[0].length) + tamil + m[2];
              e.target.value = newLeft + right;
              if (typeof e.target.setSelectionRange === "function") {
                e.target.setSelectionRange(newLeft.length, newLeft.length);
              }
              hidePreview();
              return;
            }
            showPreviewFor(e.target);
          });

          document.addEventListener("keydown", function (e) {
            if (!isEligibleInput(e.target) || !isTanglishEnabled()) return;
            if (e.key === " " || e.key === "Enter") {
              const info = getCurrentAsciiWordBeforeCaret(e.target);
              if (info && info.word) {
                if (e.key === " ") {
                  e.preventDefault();
                  convertWordBeforeCaret(e.target, true);
                } else if (e.key === "Enter") {
                  convertWordBeforeCaret(e.target, false);
                }
              }
            }
          });

          document.addEventListener("focusout", function (e) {
            if (isEligibleInput(e.target)) {
              convertTrailingWordsOnBlur(e.target);
              setTimeout(hidePreview, 150);
            }
          });
        }
      }

      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", installTanglishListeners);
      } else {
        installTanglishListeners();
      }
      setTimeout(installTanglishListeners, 600);
    })();
