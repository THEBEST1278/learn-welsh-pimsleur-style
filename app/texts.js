// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Welsh, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["ar agor", null, "Open"],
    ["ar gau heddiw", null, "Closed today"],
    ["allanfa", null, "Exit"],
    ["tŷ bach", null, "Toilet"],
    ["fferyllfa", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Megan introduces herself", kind: "An introduction", lines: [
    ["helô! Megan ydw i.", null, "Hello! My name is Megan."],
    ["dw i'n byw yng Nghaerdydd.", null, "I live in Cardiff."],
    ["dw i'n dri deg oed, ac athrawes ydw i.", null, "I'm thirty, and I'm a teacher."],
    ["dw i'n briod, ac mae dau o blant gyda fi.", null, "I'm married and I have two children."],
    ["dw i'n hoffi cerddoriaeth.", null, "I like music."],
  ], questions: [
    ["How old is Megan?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["shwmae! mae'n ddrwg gen i, dw i'n hwyr.", null, "Hi! Sorry, I'm late."],
    ["mae'n bwrw glaw yn drwm.", null, "It's raining a lot."],
    ["dw i ar y bws.", null, "I'm on the bus."],
    ["bydda i yn y caffi mewn deg munud.", null, "I'll be at the café in ten minutes."],
    ["dw i eisiau bwyd! wela i di!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["cer i'r farchnad, os gweli di'n dda.", null, "Please go to the market."],
    ["dyn ni angen bara, llaeth ac wyau.", null, "We need bread, milk and eggs."],
    ["a chilo o domatos.", null, "And a kilo of tomatoes."],
    ["paid â phrynu pysgod: maen nhw'n rhy ddrud.", null, "Don't buy fish: it's too expensive."],
    ["diolch! wela i di heno.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Swansea", kind: "A message", lines: [
    ["shwmae! dw i yn Abertawe nawr.", null, "Hi! I'm in Swansea now."],
    ["dyma fy nhro cyntaf i yma, ac mae'n brydferth.", null, "This is my first time here, and it's very beautiful."],
    ["es i i'r amgueddfa ddoe.", null, "Yesterday I went to the museum."],
    ["mae'r bwyd yn flasus iawn, ac mae'n rhad.", null, "The food is very good, and it's cheap."],
    ["bydd hi'n bwrw glaw yfory, felly dw i'n aros yn y gwesty.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["dw i'n dy golli di!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["helô, cariad! sut wyt ti heddiw?", null, "Hello, my dear! How are you today?"],
    ["mae Mam yn dweud bod gwres arnat ti.", null, "Your mum says you have a fever."],
    ["yfa de a chysga lawer.", null, "Drink tea and sleep a lot."],
    ["paid â mynd i'r gwaith yfory.", null, "Don't go to work tomorrow."],
    ["dw i'n gweddïo drosot ti.", null, "I'm praying for you."],
    ["brysia wella! Duw a dy fendithio!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["un diwrnod aeth Siân i'r farchnad.", null, "One day Siân went to the market."],
    ["yn sydyn dwedodd hi: \"ble mae fy waled?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["roedd hi'n poeni.", null, "She was very worried."],
    ["dwedodd dyn: \"eich waled chi yw hon?\"", null, "A man said: “Is this your wallet?”"],
    ["\"ie! diolch!\" dwedodd Siân.", null, "“Yes! Thank you!” said Siân."],
    ["yn y diwedd roedd hi'n hapus. \"diolch i Dduw!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Siân go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
