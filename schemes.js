/* SCHEME FACTS. The research team can correct everything here without touching any other file.

   For each scheme:
     name, fact   what the visitor reads, in Bengali (bn), Hindi (hi) and English (en)
     go           which office line to use (see "offices" below)
     photo        a file name from assets/photos, without .webp
     checkedOn    the date somebody last confirmed the fact
     checkedBy    the person who confirmed it
     toConfirm    a note for the team. It is never shown on the site.

   Keep facts under 15 words a sentence. */
window.SCHEMES = {
  offices: {
    bdo: {
      bn: "গ্রামে হলে বিডিও অফিস, শহরে হলে ওয়ার্ড অফিস",
      hi: "गाँव में बीडीओ ऑफ़िस, शहर में वार्ड ऑफ़िस",
      en: "BDO office (village) or ward office (city)"
    },
    school: { bn: "আপনার স্কুল বা কলেজ", hi: "अपना स्कूल या कॉलेज", en: "Your school or college" }
  },
  carry: {
    bn: "আধার কার্ড, ব্যাঙ্কের পাসবই, আর যা সার্টিফিকেট আছে",
    hi: "आधार कार्ड, बैंक पासबुक, और जो भी सर्टिफ़िकेट हो",
    en: "Aadhaar card, bank passbook, and any certificate you have"
  },
  ask: {
    bn: "“এখন কি ফর্ম জমা দেওয়া যাবে? কোন কাগজ বাকি আছে?”",
    hi: "“क्या अभी फ़ॉर्म भर सकते हैं? कौन सा काग़ज़ कम है?”",
    en: "“Can I apply now? Which papers are missing?”"
  },
  /* For everyone: two quieter rows on the Schemes page. */
  extra: {
    health: {
      photo: "30-boy-laughing",
      name: { bn: "স্বাস্থ্যসাথী বা আয়ুষ্মান কার্ড", hi: "स्वास्थ्य साथी या आयुष्मान कार्ड", en: "Swasthya Sathi or Ayushman card" },
      fact: { bn: "হাসপাতালের খরচে সাহায্য করে। এখন কোন কার্ড দিচ্ছে, জেনে নিন।", hi: "अस्पताल के ख़र्च में मदद करता है। अभी कौन सा कार्ड मिल रहा है, पूछ लें।", en: "It helps with hospital costs. Ask which card they are giving now." },
      goText: { bn: "গ্রামে হলে বিডিও অফিস, শহরে হলে ওয়ার্ড অফিস", hi: "गाँव में बीडीओ ऑफ़िस, शहर में वार्ड ऑफ़िस", en: "BDO office (village) or ward office (city)" },
      carryText: { bn: "পরিবারের সবার আধার কার্ড", hi: "परिवार में सबके आधार कार्ड", en: "Aadhaar cards of everyone in the family" },
      askText: { bn: "“আমাদের পরিবার এখন কোন কার্ড পাবে?”", hi: "“हमारे परिवार को अभी कौन सा कार्ड मिलेगा?”", en: "“Which card can our family get now?”" },
      checkedOn: "2026-12-27", checkedBy: "", toConfirm: "Swasthya Sathi is being moved to the Ayushman card. Confirm which one offices issue now."
    },
    bank: {
      photo: "36-shopkeeper",
      name: { bn: "জন ধন ব্যাঙ্ক অ্যাকাউন্ট", hi: "जन धन बैंक खाता", en: "Jan Dhan bank account" },
      fact: { bn: "যাঁর কোনও ব্যাঙ্ক অ্যাকাউন্ট নেই, তাঁর জন্য সহজ অ্যাকাউন্ট।", hi: "जिनका कोई बैंक खाता नहीं है, उनके लिए आसान खाता।", en: "A simple account for anyone who does not have one." },
      goText: { bn: "কাছের যে কোনও ব্যাঙ্ক", hi: "पास का कोई भी बैंक", en: "Any bank near you" },
      carryText: { bn: "আধার কার্ড", hi: "आधार कार्ड", en: "Aadhaar card" },
      askText: { bn: "“আমি একটা জন ধন অ্যাকাউন্ট খুলতে চাই।”", hi: "“मुझे जन धन खाता खुलवाना है।”", en: "“I want to open a Jan Dhan account.”" },
      checkedOn: "2026-12-27", checkedBy: "", toConfirm: ""
    }
  },
  /* Facts used in "More help people miss". The words are in copy.js (m1 to m4). */
  moreToConfirm: { m1: "Ration card use in another state needs Aadhaar linked to the card.", m2: "Taposili Bandhu and Jai Johar both start at 60. Confirm the amounts before adding any.", checkedOn: "2026-12-27", checkedBy: "" },
  everyone: {
    bn: "সবাই এগুলোও জানতে চাইতে পারেন: স্বাস্থ্যসাথী বা আয়ুষ্মান কার্ড, জন ধন ব্যাঙ্ক অ্যাকাউন্ট।",
    hi: "सब लोग ये भी पूछ सकते हैं: स्वास्थ्य साथी या आयुष्मान कार्ड, जन धन बैंक खाता।",
    en: "Everyone can also ask about: Swasthya Sathi or Ayushman health card, Jan Dhan bank account.",
    checkedOn: "2026-12-27", checkedBy: "",
    toConfirm: "Swasthya Sathi is being moved to the Ayushman card. Confirm which one offices issue now."
  },

  list: {
    woman: {
      photo: "20-women-laughing", go: "bdo",
      name: { bn: "অন্নপূর্ণা যোজনা", hi: "अन्नपूर्णा योजना", en: "Annapurna Yojana" },
      fact: {
        bn: "নিয়মে মিললে মহিলারা মাসে ₹3,000 পান। লক্ষ্মীর ভাণ্ডারের বদলে এখন এটাই।",
        hi: "नियम पूरे हों, तो महिलाओं को महीने के ₹3,000। लक्ष्मीर भंडार की जगह अब यही है।",
        en: "₹3,000 a month for women who meet the rules. It has replaced Lakshmir Bhandar."
      },
      checkedOn: "2026-12-27", checkedBy: "",
      toConfirm: "New forms may have closed on 31 July 2026. Confirm when they open again."
    },
    over60: {
      photo: "34-mechanic-smiling", go: "bdo",
      name: { bn: "বার্ধক্য ভাতা", hi: "बुढ़ापा पेंशन", en: "Old age pension" },
      fact: {
        bn: "মাসে ₹1,500। যে পরিবারের আয় কম, তাদের জন্য।",
        hi: "महीने के ₹1,500। कम आमदनी वाले परिवारों के लिए।",
        en: "₹1,500 a month, for families with low income."
      },
      checkedOn: "2026-12-27", checkedBy: "", toConfirm: "Amount rose from ₹1,000 on 1 August 2026."
    },
    girl: {
      photo: "24-girl-mustard-field", go: "school",
      name: { bn: "কন্যাশ্রী", hi: "कन्याश्री", en: "Kanyashree" },
      fact: {
        bn: "নতুন নাম কন্যারত্ন। 13 থেকে 18 বছরের মেয়েদের জন্য, যারা পড়ছে, বিয়ে হয়নি।",
        hi: "नया नाम कन्यारत्न। 13 से 18 साल की लड़कियों के लिए, जो पढ़ रही हैं, शादी नहीं हुई।",
        en: "New name: Kanyaratna. For unmarried girls aged 13 to 18 who are studying."
      },
      checkedOn: "2026-12-27", checkedBy: "",
      toConfirm: "Renamed Kanyaratna on 14 August 2026. Confirm which name schools use on the form."
    },
    widow: {
      photo: "27-woman-glasses-smile", go: "bdo",
      name: { bn: "বিধবা ভাতা", hi: "विधवा पेंशन", en: "Widow pension" },
      fact: {
        bn: "মাসে ₹1,500, যদি আর কোনও পেনশন না পান।",
        hi: "महीने के ₹1,500, अगर कोई और पेंशन न मिलती हो।",
        en: "₹1,500 a month, if she gets no other pension."
      },
      checkedOn: "2026-12-27", checkedBy: "", toConfirm: "Amount rose from ₹1,000 on 1 August 2026."
    },
    disability: {
      photo: "35-young-man-yellow-kurta", go: "bdo",
      name: { bn: "প্রতিবন্ধী ভাতা", hi: "दिव्यांग पेंशन", en: "Disability pension" },
      fact: {
        bn: "মাসে ₹1,500। প্রতিবন্ধী সার্টিফিকেট লাগবে।",
        hi: "महीने के ₹1,500। दिव्यांग सर्टिफ़िकेट चाहिए।",
        en: "₹1,500 a month. A disability certificate is needed."
      },
      checkedOn: "2026-12-27", checkedBy: "", toConfirm: "Amount rose from ₹1,000 on 1 August 2026."
    }
  },

  /* "My scheme money did not come": one slip for each answer. */
  stuck: {
    no: {
      photo: "11-heritage-door",
      go: { bn: "বিডিও অফিস বা ওয়ার্ড অফিস", hi: "बीडीओ या वार्ड ऑफ़िस", en: "BDO or ward office" },
      carry: { bn: "আধার, ফর্মের নম্বর বা মেসেজ", hi: "आधार, फ़ॉर्म नंबर या मैसेज", en: "Aadhaar, form number or SMS" },
      ask: { bn: "“কেন হল না, কারণটা লিখে দিন।”", hi: "“मना करने की वजह लिखकर दीजिए।”", en: "“Please give me the reason in writing.”" },
      after: { bn: "আগে ওই একটা জিনিস ঠিক করুন।", hi: "पहले वही एक चीज़ ठीक करें।", en: "Fix that one thing first." }
    },
    nomoney: {
      photo: "15-coin-macro",
      go: { bn: "আপনার ব্যাঙ্ক", hi: "अपना बैंक", en: "Your bank" },
      carry: { bn: "আধার, পাসবই", hi: "आधार, पासबुक", en: "Aadhaar, passbook" },
      ask: { bn: "“সরকারি টাকা আসার জন্য এই অ্যাকাউন্ট কি জোড়া আছে?”", hi: "“क्या यह खाता सरकारी पैसे पाने के लिए जुड़ा है?”", en: "“Is this account linked to get government money?”" },
      small: { bn: "ব্যাঙ্কের লোক একে বলে: DBT সিডিং।", hi: "बैंक वाले इसे कहते हैं: DBT सीडिंग।", en: "Bank people call this: seeded for DBT." },
      think: { bn: "আর কোনও অ্যাকাউন্ট খুলেছিলাম? টাকা সেখানে থাকতে পারে।", hi: "क्या कोई और खाता खोला था? पैसे वहाँ हो सकते हैं।", en: "Did I open another account? The money may be there." }
    },
    waiting: {
      photo: "33-three-men-door",
      go: { bn: "বিডিও অফিস বা ওয়ার্ড অফিস", hi: "बीडीओ या वार्ड ऑफ़िस", en: "BDO or ward office" },
      carry: { bn: "ফর্মের নম্বর বা মেসেজ", hi: "फ़ॉर्म नंबर या मैसेज", en: "Form number or SMS" },
      ask: { bn: "“আমার ফর্মটা এখন কোথায় আছে?”", hi: "“मेरा फ़ॉर्म अभी कहाँ है?”", en: "“Where is my form now?”" }
    },
    paper: {
      photo: "16-rain-taxi",
      check: { bn: "আধার আর পাসবইতে নামের বানান কি এক?", hi: "क्या आधार और पासबुक पर नाम एक जैसा लिखा है?", en: "Is your name spelled the same on your Aadhaar and your passbook?" },
      go: { bn: "বিডিও অফিস বা ওয়ার্ড অফিস", hi: "बीडीओ या वार्ड ऑफ़िस", en: "BDO or ward office" },
      ask: { bn: "“কোন কাগজ লাগবে? কোন অফিসে পাব?”", hi: "“कौन सा काग़ज़ चाहिए? किस ऑफ़िस से मिलेगा?”", en: "“Which paper do I need, and which office gives it?”" }
    }
  },

  /* "Where is my money stuck?" One slip for each of the six questions, most urgent first. */
  finder: {
    order: ["q1", "q4", "q2", "q3", "q6", "q5"], stuckWhen: { q1: "no", q2: "no", q3: "yes", q4: "no", q5: "yes", q6: "yes" },
    q1: { photo: "28-village-classroom", go: { bn: "আপনার ব্যাঙ্ক", hi: "अपना बैंक", en: "Your bank" }, carry: { bn: "আধার, পাসবই", hi: "आधार, पासबुक", en: "Aadhaar, passbook" }, ask: { bn: "“দুটোতে নামটা এক করতে কী করতে হবে?”", hi: "“दोनों पर नाम एक जैसा कैसे होगा?”", en: "“How do I make my name the same on both?”" }, title: { bn: "নামটা এক করান", hi: "नाम एक जैसा करवाइए", en: "Make your name match" } },
    q2: { photo: "18-lane-bw", go: { bn: "আপনার ব্যাঙ্ক", hi: "अपना बैंक", en: "Your bank" }, carry: { bn: "আধার, পাসবই", hi: "आधार, पासबुक", en: "Aadhaar, passbook" }, ask: { bn: "“আমার অ্যাকাউন্ট কি চালু আছে? না থাকলে চালু করে দিন।”", hi: "“क्या मेरा खाता चालू है? नहीं तो चालू कर दीजिए।”", en: "“Is my account still open? If not, please start it again.”" }, title: { bn: "অ্যাকাউন্ট চালু করান", hi: "खाता चालू करवाइए", en: "Wake up your account" } },
    q3: { photo: "15-coin-macro", go: { bn: "আপনার ব্যাঙ্ক", hi: "अपना बैंक", en: "Your bank" }, carry: { bn: "আধার, সব পাসবই", hi: "आधार, सारी पासबुक", en: "Aadhaar, all your passbooks" }, ask: { bn: "“সরকারি টাকা আমার কোন অ্যাকাউন্টে আসে?”", hi: "“सरकारी पैसा मेरे किस खाते में आता है?”", en: "“Which of my accounts gets government money?”" }, title: { bn: "পুরোনো অ্যাকাউন্টটা দেখুন", hi: "पुराना खाता देखिए", en: "Look in the old account" } },
    q4: { photo: "15-coin-macro", go: { bn: "আপনার ব্যাঙ্ক", hi: "अपना बैंक", en: "Your bank" }, carry: { bn: "আধার, পাসবই", hi: "आधार, पासबुक", en: "Aadhaar, passbook" }, ask: { bn: "“সরকারি টাকা আসার জন্য এই অ্যাকাউন্ট কি জোড়া আছে?”", hi: "“क्या यह खाता सरकारी पैसे पाने के लिए जुड़ा है?”", en: "“Is this account linked to get government money?”" }, small: { bn: "ব্যাঙ্কের লোক একে বলে: DBT সিডিং।", hi: "बैंक वाले इसे कहते हैं: DBT सीडिंग।", en: "Bank people call this: seeded for DBT." }, title: { bn: "অ্যাকাউন্টটা জুড়ে নিন", hi: "खाता जुड़वाइए", en: "Get the account linked" } },
    q5: { photo: "11-heritage-door", go: { bn: "বিডিও অফিস বা ওয়ার্ড অফিস", hi: "बीडीओ या वार्ड ऑफ़िस", en: "BDO or ward office" }, carry: { bn: "আধার, ফর্মের নম্বর বা মেসেজ", hi: "आधार, फ़ॉर्म नंबर या मैसेज", en: "Aadhaar, form number or SMS" }, ask: { bn: "“আমার ফর্ম এখন কোথায়? না হলে কারণটা লিখে দিন।”", hi: "“मेरा फ़ॉर्म कहाँ है? मना हुआ हो, तो वजह लिख दीजिए।”", en: "“Where is my form? If it is a no, please write the reason.”" }, title: { bn: "ফর্মের খবর নিন", hi: "फ़ॉर्म का पता कीजिए", en: "Ask about your form" } },
    q6: { photo: "16-rain-taxi", go: { bn: "বিডিও অফিস বা ওয়ার্ড অফিস", hi: "बीडीओ या वार्ड ऑफ़िस", en: "BDO or ward office" }, carry: { bn: "আধার, আর যা কাগজ আছে", hi: "आधार, और जो काग़ज़ हों", en: "Aadhaar, and any papers you have" }, ask: { bn: "“কোন কাগজ লাগবে? কোন অফিসে পাব?”", hi: "“कौन सा काग़ज़ चाहिए? किस ऑफ़िस से मिलेगा?”", en: "“Which paper do I need, and which office gives it?”" }, title: { bn: "কাগজটা জোগাড় করুন", hi: "काग़ज़ बनवाइए", en: "Get the missing paper" } },
    none: { photo: "09-bridge-sunrise", go: { bn: "বিডিও অফিস বা ওয়ার্ড অফিস", hi: "बीडीओ या वार्ड ऑफ़िस", en: "BDO or ward office" }, carry: { bn: "ফর্মের নম্বর বা মেসেজ", hi: "फ़ॉर्म नंबर या मैसेज", en: "Form number or SMS" }, ask: { bn: "“আমার ফর্মটা এখন কোথায় আছে?”", hi: "“मेरा फ़ॉर्म अभी कहाँ है?”", en: "“Where is my form now?”" }, title: { bn: "আপনার দিকে সব ঠিক আছে", hi: "आपकी तरफ़ सब ठीक है", en: "Your side looks fine" } }
  },

  /* Saving: rupees a day, and the same money after 365 days. */
  saving: { "10": "₹3,650", "20": "₹7,300", "50": "₹18,250", "100": "₹36,500" }
};
