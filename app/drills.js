// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Welsh, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Siân ydw i.", "My name is Siân."], ["Dw i'n iawn, diolch.", "I'm fine, thank you."], ["Helô, sut dych chi?", "Hello, how are you?"], ["Nos da, wela i di!", "Good night, see you!"]),
  S("getting-by", ["Esgusodwch fi, dw i ddim yn deall.", "Excuse me, I don't understand."], ["Dych chi'n siarad tipyn bach o Saesneg?", "Do you speak a little English?"], ["Eto, ac yn araf, os gwelwch yn dda.", "Once more and slowly, please."], ["Dw i'n gwybod beth mae'n feddwl.", "I know what it means."]),
  S("numbers", ["Dau ddeg pump.", "Twenty-five."], ["Tri deg wyth.", "Thirty-eight."], ["Dw i'n bum deg oed.", "I'm fifty years old."], ["Dwy fil tri chant.", "Two thousand three hundred."]),
  S("money", ["Faint yw'r coffi?", "How much is the coffee?"], ["Mae'n ddrud iawn.", "It's very expensive."], ["Does dim cerdyn gyda fi.", "I don't have a card."], ["Oes peiriant arian yma?", "Is there a cash machine here?"]),
  S("want-have-can", ["Dw i eisiau te.", "I want tea."], ["Does dim amser gyda fi am goffi.", "I don't have time for coffee."], ["Ga i ddŵr oer?", "Can I have some cold water?"], ["Oes rhaid i ti fynd?", "Do you have to go?"]),
  S("question-words", ["Pwy sydd yna?", "Who is there?"], ["Pryd wyt ti'n mynd adre?", "When are you going home?"], ["Pam dwyt ti ddim yn gwybod?", "Why don't you know?"], ["O ble mae Siân yn dod?", "Where is Siân from?"]),
  S("cafe", ["Dau goffi, os gwelwch yn dda.", "Two coffees, please."], ["Te gyda llaeth, heb siwgr.", "Tea with milk, without sugar."], ["Un peint arall.", "One more pint."], ["Bwrdd i dri, os gwelwch yn dda.", "A table for three, please."]),
  S("food", ["Dw i ddim yn bwyta pysgod.", "I don't eat fish."], ["Dw i'n hoffi cawl.", "I like soup."], ["Oes llysiau gyda chi?", "Do you have vegetables?"], ["Bara a chaws, os gwelwch yn dda.", "Bread and cheese, please."]),
  S("market", ["Faint yw hwnna?", "How much is that one?"], ["Oes maint llai gyda chi?", "Do you have a smaller size?"], ["Cilo o winwns, os gwelwch yn dda.", "A kilo of onions, please."], ["Mae'r siop ar gau.", "The shop is closed."]),
  S("directions", ["Mae'r banc ar y dde.", "The bank is on the right."], ["Ydy'r gwesty'n bell?", "Is the hotel far?"], ["Ewch yn syth ymlaen, ac wedyn trowch i'r dde.", "Go straight on and then right."], ["Mae'r eglwys gyferbyn â'r orsaf.", "The church is opposite the station."]),
  S("transport", ["Pryd mae'r bws i Gaerdydd yn gadael?", "When does the bus to Cardiff leave?"], ["Tri thocyn, os gwelwch yn dda.", "Three tickets, please."], ["Mae'r bws yn hwyr.", "The bus is late."], ["Ble mae'r safle tacsi?", "Where is the taxi rank?"]),
  S("airport", ["Ble mae fy mag i?", "Where is my bag?"], ["Dw i'n aros am wythnos.", "I'm staying one week."], ["Dw i yma gyda fy nheulu.", "I'm here with my family."], ["Dw i angen tacsi i'r gwesty.", "I need a taxi to the hotel."]),
  S("hotel", ["Ystafell am ddwy noson.", "A room for two nights."], ["Ble mae fy allwedd?", "Where is my key?"], ["Dyw'r lifft ddim yn gweithio.", "The lift isn't working."], ["Am faint o'r gloch mae brecwast?", "What time is breakfast?"]),
  S("about-you", ["Dw i'n byw yng Nghaerdydd.", "I live in Cardiff."], ["Athro yw fy ngŵr.", "My husband is a teacher."], ["Wyt ti'n dysgu Cymraeg?", "Are you learning Welsh?"], ["Mae fy chwaer yn byw yn Llundain.", "My sister lives in London."]),
  S("family", ["Mae dau o blant gyda fy mrawd.", "My brother has two children."], ["Dyma fy nhad-cu.", "This is my grandpa."], ["Oes chwaer gyda ti?", "Do you have a sister?"], ["Mae Mam yn dod o Abertawe.", "My mum is from Swansea."]),
  S("free-time", ["Wyt ti'n gallu coginio?", "Can you cook?"], ["Dw i'n chwarae rygbi dros y penwythnos.", "I play rugby at the weekend."], ["Dw i'n hoffi nofio.", "I like swimming."], ["Awn ni i'r traeth!", "Let's go to the beach!"]),
  S("days", ["Dydd Sadwrn yw hi yfory.", "Tomorrow is Saturday."], ["Dw i'n gweithio ddydd Llun.", "On Monday I work."], ["Dydd Sul oedd hi ddoe.", "Yesterday was Sunday."], ["Wela i di nos Wener.", "See you on Friday evening."]),
  S("telling-time", ["Mae'n bump o'r gloch.", "It's five o'clock."], ["Mae'r ffilm am wyth.", "The film is at eight."], ["Bydda i'n dod mewn dau ddeg munud.", "I'll come in twenty minutes."], ["Hanner awr wedi un.", "It's half past one."]),
  S("weather", ["Bydd hi'n braf yfory.", "Tomorrow it will be nice."], ["Dyw hi ddim yn bwrw eira heddiw.", "It isn't snowing today."], ["Mae'n oer iawn yma yn y gaeaf.", "In winter it's very cold here."], ["Ble mae fy ymbarél?", "Where is my umbrella?"]),
  S("feelings", ["Pam wyt ti'n drist?", "Why are you sad?"], ["Dw i wedi blino'n lân heddiw.", "I'm very tired today."], ["Oes ofn arnat ti?", "Are you scared?"], ["Dw i'n eich colli chi.", "I miss you."]),
  S("health", ["Oes pen tost gyda ti?", "Do you have a headache?"], ["Mae fy llaw yn brifo.", "My hand hurts."], ["Dw i angen moddion.", "I need medicine."], ["Dw i'n well heddiw.", "I'm better today."]),
  S("phone", ["Ffonia fi yfory.", "Call me tomorrow."], ["Anfona neges ata i.", "Send me a message."], ["Ble mae fy ffôn i?", "Where is my phone?"], ["Dyw Siân ddim gartref.", "Siân is not at home."]),
  S("city", ["Oes ysbyty yma?", "Is there a hospital here?"], ["Mae Caerdydd yn ddinas hyfryd.", "Cardiff is a beautiful city."], ["Un tocyn i'r amgueddfa, os gwelwch yn dda.", "One ticket to the museum, please."], ["Mae'r bont yn agos.", "The bridge is near."]),
  S("faith", ["Dw i'n darllen y Beibl bob dydd.", "I read the Bible every day."], ["Cariad yw Duw.", "God is love."], ["Dyn ni'n gweddïo gyda'n gilydd.", "We pray together."], ["Nadolig Llawen i'r teulu i gyd!", "Merry Christmas to the whole family!"]),
  S("reactions", ["Dw i ddim yn meddwl.", "I don't think so."], ["Mae hynny'n syniad gwych!", "That's a great idea!"], ["Efallai dy fod ti'n iawn.", "Maybe you're right."], ["Dwyt ti ddim yn gwybod, wir?", "You really don't know?"]),
  S("home", ["Mae Mam yn y gegin.", "Mum is in the kitchen."], ["Wyt ti eisiau mwy o de?", "Do you want more tea?"], ["Roedd cinio'n flasus iawn.", "Lunch was delicious."], ["Ble mae'r golau?", "Where is the light?"]),
  S("problems", ["Dyw'r ffôn ddim yn gweithio.", "The phone isn't working."], ["Dw i wedi colli fy allwedd.", "I've lost my key."], ["Helpwch fi, os gwelwch yn dda.", "Help me, please."], ["Ffoniwch yr heddlu!", "Call the police!"]),
  S("opinions", ["Dyw e ddim yn bwysig iawn.", "It isn't very important."], ["Dyw Cymraeg ddim yn hawdd.", "Welsh isn't easy."], ["Dw i'n meddwl bod hynny'n wir.", "I think it's true."], ["Beth wyt ti'n feddwl?", "What do you think?"]),
  S("work", ["Mae fy mòs yn dod o America.", "My boss is from America."], ["Dw i ddim yn gweithio yfory.", "I'm not working tomorrow."], ["Mae'r cyfarfod am ddeg.", "The meeting is at ten."], ["Dw i angen cyfrifiadur newydd.", "I need a new computer."]),
  S("describing", ["Oes car newydd gyda ti?", "Do you have a new car?"], ["Mae'r dŵr yn oer.", "The water is cold."], ["Mae'r castell yna'n hen iawn.", "That castle is very old."], ["Dw i'n hoffi glas.", "I like the colour blue."]),
  S("past", ["Roedd hi'n bwrw glaw ddoe.", "It rained yesterday."], ["Ble o't ti?", "Where were you?"], ["Gwelais i'r castell.", "I saw the castle."], ["Ro'n i'n gweithio yng Nghaerdydd llynedd.", "Last year I worked in Cardiff."]),
  S("future", ["Bydda i'n gweithio yfory.", "I'll be working tomorrow."], ["Dw i'n mynd i Gymru y flwyddyn nesaf.", "Next year I'll go to Wales."], ["Fyddi di'n dod ddydd Sul?", "Will you come on Sunday?"], ["Byddwn ni'n aros yma.", "We'll wait here."]),
  S("doing-now", ["Dw i'n yfed coffi.", "I'm drinking coffee."], ["Mae'r plant yn cysgu.", "The children are sleeping."], ["Beth wyt ti'n ddarllen?", "What are you reading?"], ["Dw i ddim yn gallu siarad nawr.", "I can't talk now."]),
  S("comparing", ["Mae'r coffi yma'n well.", "This coffee is better."], ["Mae fy mrawd yn dalach na Dad.", "My brother is taller than dad."], ["Mae'r trên yn gyflymach na'r bws.", "The train is faster than the bus."], ["Ble mae'r cwrw gorau?", "Where is the best beer?"]),
  S("connectors", ["Dw i eisiau dod, ond does dim amser gyda fi.", "I want to come, but I have no time."], ["Dw i eisiau bwyd a diod.", "I want food and drink."], ["Os oes amser gyda ti, ffonia fi.", "If you have time, call me."], ["Dw i ddim yn dod, achos mae'n bwrw glaw.", "I won't come, because it's raining."]),
  S("story", ["Un diwrnod bydda i'n mynd i Gaerdydd.", "One day I'll go to Cardiff."], ["Yn y diwedd roedd hi'n braf.", "In the end the weather was nice."], ["Ar ôl hynny aethon ni adre.", "After that we went home."], ["Mae honna'n stori hir.", "That's a long story."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
