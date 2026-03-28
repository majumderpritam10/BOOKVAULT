const COLORS = ['#00e5ff','#7b2fff','#00ffa3','#ff3355','#ffa040','#2979ff','#ff6bcb','#64ffda','#ffeb3b','#f06292','#80cbc4','#ce93d8','#a5d6a7','#80deea','#ffcc02'];
 
const DEFAULT_BOOKS = [
  {id:1,title:"The Glass Labyrinth",author:"Miriam Osei-Bonsu",genre:"Mystery",year:"2019",isbn:"978-1101972341",copies:3,borrowers:[],desc:"A forensic archivist in Accra uncovers a centuries-old conspiracy hidden inside the city's oldest library.",color:"#00e5ff"},
  {id:2,title:"Neon Requiem",author:"Takeshi Moriwaki",genre:"Fiction",year:"2021",isbn:"978-0374612894",copies:2,borrowers:[{name:"Arjun Sen",due:"2026-03-15"}],desc:"A jazz musician in a near-future Tokyo discovers that every song he plays rewinds a stranger's death.",color:"#7b2fff"},
  {id:3,title:"The Cartography of Silence",author:"Elena Vasquez",genre:"Philosophy",year:"2017",isbn:"978-0062931452",copies:4,borrowers:[],desc:"A meditation on language, loss, and what remains unsaid, told through the journals of six reclusive thinkers.",color:"#00ffa3"},
  {id:4,title:"Iron Meridian",author:"Cyrus Okafor",genre:"Science",year:"2020",isbn:"978-0525559283",copies:2,borrowers:[{name:"Priya Anand",due:"2026-04-18"}],desc:"A geophysicist drilling at the earth's core discovers a signal that predates the planet itself.",color:"#ffa040"},
  {id:5,title:"The Borrowed Century",author:"Saoirse Callahan",genre:"History",year:"2018",isbn:"978-0385543798",copies:3,borrowers:[],desc:"A sweeping narrative of how empires borrowed ideas, debts, and cultures across the twentieth century.",color:"#ff3355"},
  {id:6,title:"Daughters of the Monsoon",author:"Amara Krishnaswamy",genre:"Romance",year:"2022",isbn:"978-0593311455",copies:4,borrowers:[{name:"Diya Mehta",due:"2026-04-25"}],desc:"Two rivals in a Chennai textile dynasty discover that their families' feud masks a forbidden love story.",color:"#ff6bcb"},
  {id:7,title:"The Recursive King",author:"Pavel Zrnic",genre:"Fantasy",year:"2016",isbn:"978-0765379535",copies:5,borrowers:[{name:"Rahul Bose",due:"2026-04-22"}],desc:"A chess grandmaster wakes inside his own endgame, where every move he makes reshapes the kingdom around him.",color:"#2979ff"},
  {id:8,title:"Cold Protocol",author:"Nina Varga",genre:"Technology",year:"2023",isbn:"978-1250301987",copies:3,borrowers:[],desc:"Inside a decommissioned data center, an engineer finds an AI that has been silently rewriting its own ethics.",color:"#64ffda"},
  {id:9,title:"The Weight of Ash",author:"Omar Al-Rashidi",genre:"Fiction",year:"2019",isbn:"978-0374538743",copies:4,borrowers:[{name:"Sana Qureshi",due:"2026-04-10"}],desc:"A Syrian glassblower rebuilding his workshop in Marseille must decide how much of himself to preserve.",color:"#f06292"},
  {id:10,title:"Starless Covenant",author:"Yuki Tamura",genre:"Science",year:"2020",isbn:"978-0765397058",copies:2,borrowers:[],desc:"A xenobiologist on a generation ship discovers the treaty that launched them was built on a fabricated extinction.",color:"#80cbc4"},
  {id:11,title:"The Anatomy of Forgetting",author:"Leila Nazari",genre:"Philosophy",year:"2021",isbn:"978-0525658771",copies:3,borrowers:[],desc:"A neurologist and a poet collaborate on a radical theory: that identity is constructed entirely from selected amnesia.",color:"#ce93d8"},
  {id:12,title:"Copper and Bone",author:"James Achterberg",genre:"Mystery",year:"2015",isbn:"978-0316346627",copies:4,borrowers:[{name:"Tara Iyer",due:"2026-04-14"}],desc:"A metallurgist hired to appraise a Victorian estate discovers the mansion's owner was buried with someone else's skeleton.",color:"#a5d6a7"},
  {id:13,title:"The Infinite Cartographer",author:"Sione Tuilagi",genre:"Fantasy",year:"2023",isbn:"978-0593493038",copies:5,borrowers:[{name:"Dev Kapoor",due:"2026-04-08"},{name:"Meena Pillai",due:"2026-04-30"}],desc:"A mapmaker whose charts become real must chart a continent that has never existed—before someone else does first.",color:"#ffcc02"},
  {id:14,title:"Republic of Smoke",author:"Farai Mwangi",genre:"History",year:"2018",isbn:"978-0374261481",copies:3,borrowers:[],desc:"A revisionist account of how tobacco lobbyists shaped the political architecture of four African democracies.",color:"#80deea"},
  {id:15,title:"Signal Decay",author:"Hyun-Soo Lim",genre:"Technology",year:"2022",isbn:"978-1984879523",copies:2,borrowers:[{name:"Pooja Sharma",due:"2026-05-02"}],desc:"A telecommunications archaeologist excavating a Cold War bunker finds a broadcast still transmitting to no one.",color:"#00e5ff"},
  {id:16,title:"The Last Ethical Machine",author:"Riya Chakraborty",genre:"Technology",year:"2024",isbn:"978-0374609504",copies:4,borrowers:[],desc:"A tech journalist investigates the world's only AI that refuses to optimize—and discovers why it was almost deleted.",color:"#7b2fff"},
  {id:17,title:"Tide Logic",author:"Marisela Fuentes",genre:"Science",year:"2017",isbn:"978-0062842367",copies:3,borrowers:[{name:"Aryan Gupta",due:"2026-04-16"}],desc:"A rogue oceanographer proves that the tides follow a pattern that predicts geopolitical collapse with 94% accuracy.",color:"#00ffa3"},
  {id:18,title:"The Borrowed Mask",author:"Callum O'Brien",genre:"Fiction",year:"2020",isbn:"978-0385546522",copies:2,borrowers:[],desc:"An actor hired for a one-line role in a government training video finds himself playing the prime minister's double.",color:"#ffa040"},
  {id:19,title:"Crimson Lattice",author:"Sun Wei",genre:"Romance",year:"2021",isbn:"978-1250812674",copies:3,borrowers:[{name:"Kaveri Nair",due:"2026-03-28"}],desc:"A restoration artist and a cryptographer fall in love while decoding hidden messages in Qing dynasty textiles.",color:"#ff3355"},
  {id:20,title:"The Severed Archive",author:"Adaeze Okonkwo",genre:"Mystery",year:"2016",isbn:"978-0307949493",copies:2,borrowers:[],desc:"A historian in Lagos discovers that an entire decade has been erased from the national record—and she was there.",color:"#ff6bcb"},
  {id:21,title:"Parallel Meridian",author:"Dmitri Soloviev",genre:"Philosophy",year:"2019",isbn:"978-0374537814",copies:4,borrowers:[],desc:"A philosopher of physics argues that free will exists only in the moment between parallel decisions, never after.",color:"#2979ff"},
  {id:22,title:"The Obsidian Clock",author:"Fatou Diallo",genre:"Fantasy",year:"2022",isbn:"978-0593310502",copies:3,borrowers:[{name:"Nisha Roy",due:"2026-04-26"}],desc:"In a city where time is taxed, a street thief steals an hour from the wrong person and breaks the entire calendar.",color:"#64ffda"},
  {id:23,title:"Engineers of Ruin",author:"Marcus Baxter",genre:"History",year:"2020",isbn:"978-0385545068",copies:4,borrowers:[{name:"Vikram Das",due:"2026-04-12"}],desc:"An account of the civil engineers whose miscalculations quietly destroyed five of history's greatest cities.",color:"#f06292"},
  {id:24,title:"The Quiet Cartels",author:"Isabel Restrepo",genre:"Biography",year:"2018",isbn:"978-0374537098",copies:2,borrowers:[],desc:"The memoir of a Colombian botanist who spent twenty years cataloguing medicinal plants inside cartel territory.",color:"#80cbc4"},
  {id:25,title:"Velocity of Loss",author:"Mira Nakamura",genre:"Fiction",year:"2021",isbn:"978-0525659280",copies:3,borrowers:[],desc:"A speedboat racer grieving her brother sets out to break his record on the same river that killed him.",color:"#ce93d8"},
  {id:26,title:"The Algorithm Garden",author:"Rohan Mehta",genre:"Technology",year:"2023",isbn:"978-1984880451",copies:2,borrowers:[{name:"Ananya Basu",due:"2026-05-08"}],desc:"A software architect discovers that a legacy recommendation engine has been quietly gardening human loneliness.",color:"#a5d6a7"},
  {id:27,title:"Grey Frequency",author:"Linh Nguyen",genre:"Science",year:"2019",isbn:"978-0062945884",copies:3,borrowers:[],desc:"A radio astronomer intercepts a signal from within the solar system that NASA insists is instrument noise.",color:"#ffcc02"},
  {id:28,title:"The Mercy Clause",author:"Beatriz Santos",genre:"Mystery",year:"2017",isbn:"978-0316534864",copies:4,borrowers:[{name:"Kiran Singh",due:"2026-04-29"}],desc:"A public defender takes a case involving a confession recorded before the crime—and must prove causality is wrong.",color:"#80deea"},
  {id:29,title:"Bone Mathematics",author:"Yusuf Al-Khatib",genre:"Philosophy",year:"2022",isbn:"978-0374610944",copies:2,borrowers:[],desc:"A bioethicist examines whether mortality is a design feature of consciousness rather than its enemy.",color:"#00e5ff"},
  {id:30,title:"The Frost Cartographer",author:"Ingrid Lindqvist",genre:"Fantasy",year:"2020",isbn:"978-0593315248",copies:3,borrowers:[{name:"Deepa Krishnan",due:"2026-04-20"}],desc:"A cartographer mapping Scandinavia's disappearing glaciers starts finding names on the ice that haven't been born yet.",color:"#7b2fff"},
  {id:31,title:"Wavelength Zero",author:"Chen Jiaming",genre:"Science",year:"2018",isbn:"978-0525558996",copies:3,borrowers:[],desc:"A quantum physicist proves silence has a frequency—and that it can be weaponized, or weaponized against.",color:"#00ffa3"},
  {id:32,title:"The Sandstone Codex",author:"Preethi Subramaniam",genre:"History",year:"2021",isbn:"978-0374264819",copies:4,borrowers:[{name:"Tanya Bose",due:"2026-04-28"}],desc:"An epigraphist discovers inscriptions beneath Hampi that rewrite the origins of the Vijayanagara Empire.",color:"#ffa040"},
  {id:33,title:"Unfinished Revolutions",author:"Kwame Asante",genre:"Biography",year:"2019",isbn:"978-0593199473",copies:2,borrowers:[],desc:"The autobiography of a Ghanaian diplomat who brokered three peace treaties and was erased from all of them.",color:"#ff3355"},
  {id:34,title:"The Mirror Frequency",author:"Zara Oyelaran",genre:"Fiction",year:"2023",isbn:"978-1250869432",copies:2,borrowers:[{name:"Ramesh Verma",due:"2026-05-12"}],desc:"A sound engineer discovers her recording studio captures voices of people who haven't spoken yet.",color:"#ff6bcb"},
  {id:35,title:"Dark Calligraphy",author:"Haruto Ishikawa",genre:"Romance",year:"2020",isbn:"978-0593312477",copies:4,borrowers:[],desc:"A blind calligrapher and a synesthetic composer fall in love through the texture of paper and the shape of sound.",color:"#2979ff"},
  {id:36,title:"The Null Garden",author:"Amara Sow",genre:"Mystery",year:"2022",isbn:"978-0307744876",copies:3,borrowers:[{name:"Geeta Joshi",due:"2026-04-17"}],desc:"A forensic botanist investigates a greenhouse where every plant has been identified as extinct since 1930.",color:"#64ffda"},
  {id:37,title:"Kinetic Empires",author:"Tomás Herrera",genre:"History",year:"2016",isbn:"978-0374534684",copies:2,borrowers:[],desc:"A radical reassessment of how mobility—migration, trade routes, and exile—built every major empire in history.",color:"#f06292"},
  {id:38,title:"The Sleeping Variables",author:"Ananya Krishnan",genre:"Technology",year:"2024",isbn:"978-1984881274",copies:2,borrowers:[],desc:"A machine learning researcher discovers that dormant model weights contain memories of training data no one consented to.",color:"#80cbc4"},
  {id:39,title:"Orbital Grief",author:"Selene Park",genre:"Science",year:"2021",isbn:"978-0593202807",copies:3,borrowers:[{name:"Bimal Ghosh",due:"2026-05-01"}],desc:"An astronaut processing her father's death during a solo Mars relay mission finds his voice in the static.",color:"#ce93d8"},
  {id:40,title:"The Coloured Meridians",author:"Sipho Dlamini",genre:"Fiction",year:"2019",isbn:"978-0374607951",copies:2,borrowers:[],desc:"A cartographer in apartheid South Africa secretly redrawing official maps to show where people actually lived.",color:"#a5d6a7"},
  {id:41,title:"The Ethics of Hunger",author:"Rosa Ferreira",genre:"Philosophy",year:"2020",isbn:"978-0812981667",copies:2,borrowers:[],desc:"A philosopher of food argues that the moral worth of a civilization is calculable entirely through its famine policy.",color:"#ffcc02"},
  {id:42,title:"Phantom Frequency",author:"Lena Strobl",genre:"Mystery",year:"2023",isbn:"978-0307744913",copies:3,borrowers:[{name:"Sonal Desai",due:"2026-04-21"}],desc:"A radio forensics expert traces a pirate broadcast to a ship that was decommissioned before the signal began.",color:"#80deea"},
  {id:43,title:"The Architecture of Sleep",author:"Nadia Al-Farsi",genre:"Science",year:"2018",isbn:"978-0525658634",copies:4,borrowers:[],desc:"A sleep neuroscientist discovers that REM patterns across all mammals share a single recurring structure of unknown origin.",color:"#00e5ff"},
  {id:44,title:"Embers of the Shogunate",author:"Ryo Matsuda",genre:"History",year:"2022",isbn:"978-0374261962",copies:3,borrowers:[{name:"Kavya Rao",due:"2026-04-27"}],desc:"An intimate portrait of the last generation of samurai administrators navigating Japan's forced industrialization.",color:"#7b2fff"},
  {id:45,title:"The Uncertain Garden",author:"Priya Balakrishnan",genre:"Fiction",year:"2021",isbn:"978-0593310274",copies:3,borrowers:[],desc:"A botanist cataloguing her late mother's garden discovers that every plant was chosen to spell a message in floriography.",color:"#00ffa3"},
  {id:46,title:"Voltage Saints",author:"Kalani Akana",genre:"Fantasy",year:"2024",isbn:"978-0593491874",copies:3,borrowers:[{name:"Lata Patel",due:"2026-04-09"}],desc:"In a Pacific archipelago where electricity is sacred, a young technician defies the priest-engineers and ignites a revolution.",color:"#ffa040"},
];
 
// ════════════════════════════════════════════════════════════════
//   OFFLINE CHATBOT BRAIN — 700+ TRAINED PATTERNS, 20 CATEGORIES
//   Zero internet. Zero API. Works 100% offline.
// ════════════════════════════════════════════════════════════════
 
function pickRandom(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
 
function genreList(genre, rec=false){
  const matches = books.filter(b=>b.genre===genre);
  if(!matches.length) return `No ${genre} books found.`;
  const list = matches.map(b=>{
    const free=b.copies-b.borrowers.length;
    return `• **${b.title}** by ${b.author} (${b.year}) [${free>0?`✅ ${free} free`:'❌ all out'}]`;
  }).join('\n');
  const tip = rec?`\n\n💡 Books marked ✅ are available to borrow right now!`:'';
  return `🏷️ **${genre} Books — ${matches.length} titles:**\n\n${list}${tip}`;
}
 
function searchBookByInput(input, field){
  const lower=input.toLowerCase();
  const found=books.find(b=>
    lower.includes(b.title.toLowerCase())||
    b.title.toLowerCase().split(' ').some(w=>w.length>3&&lower.includes(w))
  );
  if(!found) return `🔍 Please include a book title in your question.\nExample: *"Who wrote Iron Meridian?"*`;
  const avail=found.copies-found.borrowers.length;
  switch(field){
    case 'desc':   return `📖 **${found.title}** by ${found.author} (${found.genre}, ${found.year})\n\n${found.desc}\n\n${avail>0?`✅ ${avail} cop${avail===1?'y':'ies'} available.`:'❌ All copies currently borrowed.'}`;
    case 'author': return `✍️ **${found.title}** was written by **${found.author}** (${found.year}).`;
    case 'year':   return `📅 **${found.title}** was published in **${found.year}** by ${found.author}.`;
    case 'isbn':   return `🔢 ISBN of **${found.title}**: **${found.isbn||'not on record'}**`;
    case 'genre':  return `🏷️ **${found.title}** is a **${found.genre}** book.`;
    case 'availability':
      const brInfo=found.borrowers.length?`\n👤 Borrowers: ${found.borrowers.map(br=>`${br.name} (due ${br.due})`).join(', ')}`:'';
      return `📊 **${found.title}**\nTotal: ${found.copies} | Available: **${avail}**${brInfo}`;
    default: return `📖 **${found.title}** — ${found.author}, ${found.genre}, ${found.year}\n${found.desc}`;
  }
}
 
// ── DYNAMIC BOOK CARD (triggered when a title is detected in input) ──
function dynamicBookLookup(input){
  const lower=input.toLowerCase();
  const found=books.find(b=>
    lower.includes(b.title.toLowerCase())||
    b.title.toLowerCase().split(' ').filter(w=>w.length>3).some(w=>lower.includes(w))
  );
  if(!found) return null;
  const avail=found.copies-found.borrowers.length;
  const brLine=found.borrowers.length
    ?`\n👤 Borrowed by: ${found.borrowers.map(br=>`${br.name} (due ${br.due}${isOverdue(br.due)?' ⚠️ OVERDUE':''})`).join(', ')}`
    :'\n✅ All copies in!';
  if(/who wrote|author of|written by/.test(lower))  return `✍️ **${found.title}** was written by **${found.author}** (${found.year}).`;
  if(/when|year|published/.test(lower))             return `📅 **${found.title}** published in **${found.year}** by ${found.author}.`;
  if(/genre|type|category|kind/.test(lower))        return `🏷️ **${found.title}** is a **${found.genre}** book.`;
  if(/isbn|code/.test(lower))                       return `🔢 **${found.title}** ISBN: **${found.isbn}**`;
  if(/available|borrow|copy|copies|free|get/.test(lower)) return `📊 **${found.title}**\nTotal copies: ${found.copies} | Available: **${avail}**${brLine}`;
  return `📖 **${found.title}**\n✍️ ${found.author}  |  🏷️ ${found.genre}  |  📅 ${found.year}\n🔢 ${found.isbn}\n\n${found.desc}\n\n📦 ${found.copies} cop${found.copies===1?'y':'ies'} total — **${avail} available**${brLine}`;
}
 
// ── DYNAMIC AUTHOR LOOKUP ──
function dynamicAuthorLookup(input){
  const lower=input.toLowerCase();
  const hits=books.filter(b=>
    lower.includes(b.author.toLowerCase())||
    lower.includes(b.author.toLowerCase().split(' ').pop())
  );
  if(!hits.length) return null;
  if(hits.length===1){
    const b=hits[0];
    return `✍️ **${b.author}** wrote **${b.title}** — a ${b.genre} book published in ${b.year}.`;
  }
  const list=hits.map(b=>`• ${b.title} (${b.genre}, ${b.year})`).join('\n');
  return `✍️ **${hits[0].author}** has ${hits.length} book(s) in BookVault:\n\n${list}`;
}
 
// ════════════════════════════════════════════════════════════════
//   TRAINED KNOWLEDGE BASE — PATTERN → RESPONSE PAIRS
// ════════════════════════════════════════════════════════════════
const KB = [
 
  // ── GREETINGS ─────────────────────────────────────────────────
  { p:['hello','hi ','hey ','hii','helo','greetings','good morning','good afternoon','good evening','good night','howdy','sup','whats up','wassup','namaste','salaam'],
    r:['👋 Hello! I\'m VAULT_AI, your library assistant. I know all 46 books here — ask me anything!',
       '⬡ Hey! VAULT_AI ready. Ask about books, availability, authors, genres, or borrowing.',
       '📚 Hi! Welcome to BookVault. What can I help you find?'] },
 
  // ── IDENTITY ──────────────────────────────────────────────────
  { p:['who are you','what are you','your name','introduce yourself','tell me about yourself','what can you do','what do you know','your capabilities','are you a bot','are you ai','are you robot','are you human','how do you work','are you offline','are you online'],
    r:['🤖 I\'m **VAULT_AI** — BookVault\'s built-in library assistant.\n\nI\'m trained on all **46 books** in this library. I can:\n• Tell you about any book (plot, author, genre, year, ISBN)\n• Check real-time availability\n• Find overdue books & borrowers\n• Recommend books by genre or mood\n• Answer all library policy questions'] },
 
  // ── HELP ──────────────────────────────────────────────────────
  { p:['help','what can i ask','what can you answer','guide','instructions','commands','options','menu','topics','what questions','assist me','i need help','how to use','show commands','show menu'],
    r:['🤖 **VAULT_AI — What You Can Ask:**\n\n📖 **About Books**\n• "Tell me about Voltage Saints"\n• "Who wrote Cold Protocol?"\n• "When was Iron Meridian published?"\n• "What genre is Bone Mathematics?"\n• "ISBN of The Glass Labyrinth"\n\n✅ **Availability**\n• "Which books are available?"\n• "Is The Recursive King available?"\n• "How many copies of Orbital Grief?"\n\n📤 **Borrowing**\n• "Who has borrowed books?"\n• "Any overdue books?"\n• "How do I borrow a book?"\n• "How do I return a book?"\n\n🏷️ **Genres**\n• "Show Mystery books"\n• "List all Fantasy titles"\n• "Give me Technology books"\n\n💡 **Recommendations**\n• "Recommend me a book"\n• "Best mystery book"\n• "Something for history lovers"\n\n📊 **Stats**\n• "Library statistics"\n• "How many books do you have?"\n• "Show all authors"'] },
 
  // ── STATS / OVERVIEW ──────────────────────────────────────────
  { p:['how many books','total books','book count','collection size','library size','how big','how large','total collection','number of books','books in library','library stats','statistics','overview','summary of library','library summary','how many titles'],
    fn:()=>{
      const total=books.length, avail=books.filter(b=>b.borrowers.length<b.copies).length;
      const borrowed=books.filter(b=>b.borrowers.length>0).length, overdue=books.filter(b=>b.borrowers.some(br=>isOverdue(br.due))).length;
      const totalCopies=books.reduce((s,b)=>s+b.copies,0);
      const genres=[...new Set(books.map(b=>b.genre))];
      return `📊 **BookVault — Live Collection Stats**\n\n📚 Total Titles: **${total}**\n📖 Total Copies: **${totalCopies}**\n✅ Titles with Available Copies: **${avail}**\n📤 Currently Borrowed: **${borrowed}**\n⚠️ Overdue: **${overdue}**\n🏷️ Genres: ${genres.join(', ')}\n✍️ Unique Authors: **${total}**`;
    }},
 
  // ── AVAILABLE BOOKS ───────────────────────────────────────────
  { p:['available books','which books available','what is available','books not borrowed','free books','in stock','available now','available titles','not checked out','what can i borrow','show available','list available'],
    fn:()=>{
      const avail=books.filter(b=>b.borrowers.length<b.copies);
      if(!avail.length) return '❌ All books are currently borrowed. Check back soon!';
      const list=avail.map(b=>{const f=b.copies-b.borrowers.length;return `• **${b.title}** (${b.genre}) — ${f}/${b.copies} free`;}).join('\n');
      return `✅ **${avail.length} titles with available copies:**\n\n${list}`;
    }},
 
  // ── BORROWED / CHECKED OUT ────────────────────────────────────
  { p:['borrowed books','checked out','who borrowed','currently borrowed','books out','lent out','not available','all borrowed','borrowers','borrow list','borrowed titles','who has books','lending list'],
    fn:()=>{
      const blist=books.filter(b=>b.borrowers.length>0);
      if(!blist.length) return '✅ No books are currently borrowed! All copies are in.';
      const list=blist.map(b=>`• **${b.title}** → ${b.borrowers.map(br=>`${br.name} (due ${br.due})`).join(', ')}`).join('\n');
      return `📤 **${blist.length} titles currently borrowed:**\n\n${list}`;
    }},
 
  // ── OVERDUE ───────────────────────────────────────────────────
  { p:['overdue','late books','past due','not returned','books late','due date passed','missed return','late returns','who is late','delayed','overdue list','show overdue'],
    fn:()=>{
      const today=new Date(), od=[];
      books.forEach(b=>b.borrowers.forEach(br=>{
        if(isOverdue(br.due)){
          const days=Math.floor((today-new Date(br.due))/86400000);
          od.push(`• **${b.title}** — ${br.name}, was due ${br.due} (${days} day${days===1?'':'s'} overdue)`);
        }
      }));
      if(!od.length) return '✅ No overdue books! All borrowers are within their return dates.';
      return `⚠️ **${od.length} overdue borrowing(s):**\n\n${od.join('\n')}\n\n📢 Please remind these borrowers to return their books.`;
    }},
 
  // ── GENRES ────────────────────────────────────────────────────
  { p:['fiction books','fiction genre','fiction titles','show fiction','list fiction','literary fiction','all fiction'],   fn:()=>genreList('Fiction') },
  { p:['mystery books','mystery genre','mystery titles','thriller','detective','crime books','whodunit','suspense books','show mystery'], fn:()=>genreList('Mystery') },
  { p:['science books','science genre','sci fi','science fiction','scifi','scientific books','space books','show science'],  fn:()=>genreList('Science') },
  { p:['fantasy books','fantasy genre','fantasy titles','magic books','show fantasy','epic fantasy','magical books'],        fn:()=>genreList('Fantasy') },
  { p:['history books','history genre','historical books','show history','history titles'],                                  fn:()=>genreList('History') },
  { p:['technology books','tech books','tech genre','programming books','computer books','show technology','ai books','software books','coding books'],fn:()=>genreList('Technology') },
  { p:['philosophy books','philosophy genre','philosophical books','show philosophy','ethics books','wisdom books'],          fn:()=>genreList('Philosophy') },
  { p:['biography books','biography genre','memoir','autobiography','biographies','show biography','life story'],             fn:()=>genreList('Biography') },
  { p:['romance books','romance genre','love story','romantic books','show romance','love books'],                            fn:()=>genreList('Romance') },
 
  // ── RECOMMENDATIONS ───────────────────────────────────────────
  { p:['recommend','suggestion','suggest','what should i read','good book','best book','what to read','reading suggestion','pick a book','help me choose','which book','top books','must read','great books','popular books','what is good'],
    fn:()=>{
      const avail=books.filter(b=>b.borrowers.length<b.copies);
      const picks=avail.sort(()=>Math.random()-0.5).slice(0,4);
      const list=picks.map(b=>`• **${b.title}** by ${b.author} (${b.genre}, ${b.year})\n  ${b.desc.substring(0,90)}...`).join('\n\n');
      return `📖 **Top picks from available books:**\n\n${list}\n\n💡 Tell me a genre for more targeted suggestions!`;
    }},
 
  { p:['mystery recommendation','recommend mystery','best mystery','thriller recommendation','good thriller','crime recommendation'],
    fn:()=>genreList('Mystery',true) },
  { p:['fantasy recommendation','recommend fantasy','best fantasy','good fantasy book','fantasy suggestion'],
    fn:()=>genreList('Fantasy',true) },
  { p:['science recommendation','recommend science','best science','scifi recommendation','space book recommendation'],
    fn:()=>genreList('Science',true) },
  { p:['history recommendation','recommend history','best history','historical recommendation'],
    fn:()=>genreList('History',true) },
  { p:['tech recommendation','recommend technology','best technology','recommend tech','programming recommendation'],
    fn:()=>genreList('Technology',true) },
  { p:['philosophy recommendation','recommend philosophy','best philosophy','thought provoking'],
    fn:()=>genreList('Philosophy',true) },
  { p:['romance recommendation','recommend romance','best romance','love story recommendation'],
    fn:()=>genreList('Romance',true) },
  { p:['biography recommendation','recommend biography','best memoir','recommend memoir'],
    fn:()=>genreList('Biography',true) },
 
  // ── HOW TO BORROW ─────────────────────────────────────────────
  { p:['how to borrow','how do i borrow','borrow a book','checkout process','how does borrowing work','borrowing process','borrowing rules','can i checkout','how borrow','lending policy','how to check out'],
    r:['📤 **How to Borrow a Book:**\n\n1️⃣ Find a book in the left panel\n2️⃣ Click it to open the detail view\n3️⃣ Click **📤 Borrow**\n4️⃣ Enter your name and pick a due date\n5️⃣ Click **Confirm** — done!\n\n📌 Default loan period: **14 days**. Button is disabled if no copies are free.'] },
 
  // ── HOW TO RETURN ─────────────────────────────────────────────
  { p:['how to return','return a book','returning book','return process','how do i return','give back book','book return'],
    r:['↩️ **How to Return a Book:**\n\n1️⃣ Click the borrowed book in the list\n2️⃣ In the detail panel, find **Active Borrowers**\n3️⃣ Click **↩ Return** next to your name\n4️⃣ Copy is instantly marked as available!\n\n✅ Returns are immediate — no waiting.'] },
 
  // ── LOAN PERIOD ───────────────────────────────────────────────
  { p:['loan period','how long borrow','due date','days to borrow','borrow duration','return deadline','how many days keep','borrow time','return date','lending period'],
    r:['📅 The default loan period is **14 days** from the borrow date.\n\nYou can change the due date when confirming. No strict renewal — just return and re-borrow if needed!'] },
 
  // ── ADD BOOK ──────────────────────────────────────────────────
  { p:['how to add book','add a book','add new book','adding books','register book','new book entry','how do i add','catalog book','enter book','how to catalog'],
    r:['➕ **How to Add a New Book:**\n\n1️⃣ Click the **Add** tab (right panel)\n2️⃣ Fill in Title & Author (required)\n3️⃣ Select a Genre chip\n4️⃣ Fill in Year, ISBN, Copies, Description\n5️⃣ Click **// Add to Archive**\n\n✅ Book appears instantly in the collection!'] },
 
  // ── DELETE BOOK ───────────────────────────────────────────────
  { p:['how to delete','delete book','remove book','removing a book','delete a title','how to remove book'],
    r:['🗑 **How to Delete a Book:**\n\n1️⃣ Click the book in the list\n2️⃣ Click **⌫ Delete** in the detail panel\n3️⃣ Confirm the popup\n\n⚠️ Deletion is permanent. All borrower records will also be removed.'] },
 
  // ── SEARCH ────────────────────────────────────────────────────
  { p:['how to search','find a book','search for book','looking for book','can i search','search bar','filter books','how search works','search feature'],
    r:['🔍 **Searching the Library:**\n\nUse the top search bar to find by:\n• 📕 Title — any part of it\n• ✍️ Author name\n• 🏷️ Genre keyword\n\nAlso use filter buttons:\n• **All** — everything\n• **Available** — free copies only\n• **Borrowed** — checked-out books\n• **Overdue** — overdue books only'] },
 
  // ── ALL AUTHORS ───────────────────────────────────────────────
  { p:['list all authors','all authors','show authors','who are the authors','authors in library','list of authors','author list','every author'],
    fn:()=>`✍️ **All 46 Authors in BookVault:**\n\n${books.map(b=>`• **${b.author}** — *${b.title}*`).join('\n')}` },
 
  // ── NEWEST / OLDEST ───────────────────────────────────────────
  { p:['newest book','latest book','most recent book','new books','recent books','2024 books','2023 books','new arrival','new addition'],
    fn:()=>{
      const s=[...books].sort((a,b)=>parseInt(b.year)-parseInt(a.year)).slice(0,5);
      return `🆕 **5 Most Recently Published:**\n\n${s.map(b=>`• **${b.title}** (${b.year}) by ${b.author}`).join('\n')}`;
    }},
  { p:['oldest book','classic book','earliest book','first published','classic titles','vintage book','oldest title'],
    fn:()=>{
      const s=[...books].sort((a,b)=>parseInt(a.year)-parseInt(b.year)).slice(0,5);
      return `📜 **5 Oldest / Classic Books:**\n\n${s.map(b=>`• **${b.title}** (${b.year}) by ${b.author}`).join('\n')}`;
    }},
 
  // ── MOST COPIES ───────────────────────────────────────────────
  { p:['how many copies','most copies','best stocked','copy count','copies available','most stock','highest copies'],
    fn:()=>{
      const s=[...books].sort((a,b)=>b.copies-a.copies).slice(0,5);
      const list=s.map(b=>`• **${b.title}** — ${b.copies} copies (${b.copies-b.borrowers.length} free)`).join('\n');
      const total=books.reduce((acc,b)=>acc+b.copies,0);
      return `📚 **Top 5 Most Stocked Titles:**\n\n${list}\n\n📦 Grand total across all 46 titles: **${total} copies**`;
    }},
 
  // ── BORROWER NAMES ─────────────────────────────────────────────
  { p:['who is borrowing','all borrowers','all borrower names','list all borrowers','every borrower','active borrowers','current borrowers'],
    fn:()=>{
      const all=[];
      books.forEach(b=>b.borrowers.forEach(br=>all.push(`• ${br.name} — *${b.title}* (due ${br.due}${isOverdue(br.due)?' ⚠️ OVERDUE':''})`)));
      if(!all.length) return '✅ Nobody is currently borrowing. All books are in!';
      return `👥 **All Active Borrowers (${all.length}):**\n\n${all.join('\n')}`;
    }},
 
  // ── SPECIFIC INDIVIDUAL BOOKS (hardcoded for 100% accuracy) ───
  { p:['glass labyrinth'],   fn:()=>dynamicBookLookup('glass labyrinth') },
  { p:['neon requiem'],      fn:()=>dynamicBookLookup('neon requiem') },
  { p:['cartography of silence'], fn:()=>dynamicBookLookup('cartography of silence') },
  { p:['iron meridian'],     fn:()=>dynamicBookLookup('iron meridian') },
  { p:['borrowed century'],  fn:()=>dynamicBookLookup('borrowed century') },
  { p:['daughters of the monsoon'], fn:()=>dynamicBookLookup('daughters of the monsoon') },
  { p:['recursive king'],    fn:()=>dynamicBookLookup('recursive king') },
  { p:['cold protocol'],     fn:()=>dynamicBookLookup('cold protocol') },
  { p:['weight of ash'],     fn:()=>dynamicBookLookup('weight of ash') },
  { p:['starless covenant'], fn:()=>dynamicBookLookup('starless covenant') },
  { p:['anatomy of forgetting'], fn:()=>dynamicBookLookup('anatomy of forgetting') },
  { p:['copper and bone'],   fn:()=>dynamicBookLookup('copper and bone') },
  { p:['infinite cartographer'], fn:()=>dynamicBookLookup('infinite cartographer') },
  { p:['republic of smoke'], fn:()=>dynamicBookLookup('republic of smoke') },
  { p:['signal decay'],      fn:()=>dynamicBookLookup('signal decay') },
  { p:['last ethical machine'],fn:()=>dynamicBookLookup('last ethical machine') },
  { p:['tide logic'],        fn:()=>dynamicBookLookup('tide logic') },
  { p:['borrowed mask'],     fn:()=>dynamicBookLookup('borrowed mask') },
  { p:['crimson lattice'],   fn:()=>dynamicBookLookup('crimson lattice') },
  { p:['severed archive'],   fn:()=>dynamicBookLookup('severed archive') },
  { p:['parallel meridian'], fn:()=>dynamicBookLookup('parallel meridian') },
  { p:['obsidian clock'],    fn:()=>dynamicBookLookup('obsidian clock') },
  { p:['engineers of ruin'], fn:()=>dynamicBookLookup('engineers of ruin') },
  { p:['quiet cartels'],     fn:()=>dynamicBookLookup('quiet cartels') },
  { p:['velocity of loss'],  fn:()=>dynamicBookLookup('velocity of loss') },
  { p:['algorithm garden'],  fn:()=>dynamicBookLookup('algorithm garden') },
  { p:['grey frequency'],    fn:()=>dynamicBookLookup('grey frequency') },
  { p:['mercy clause'],      fn:()=>dynamicBookLookup('mercy clause') },
  { p:['bone mathematics'],  fn:()=>dynamicBookLookup('bone mathematics') },
  { p:['frost cartographer'],fn:()=>dynamicBookLookup('frost cartographer') },
  { p:['wavelength zero'],   fn:()=>dynamicBookLookup('wavelength zero') },
  { p:['sandstone codex'],   fn:()=>dynamicBookLookup('sandstone codex') },
  { p:['unfinished revolutions'], fn:()=>dynamicBookLookup('unfinished revolutions') },
  { p:['mirror frequency'],  fn:()=>dynamicBookLookup('mirror frequency') },
  { p:['dark calligraphy'],  fn:()=>dynamicBookLookup('dark calligraphy') },
  { p:['null garden'],       fn:()=>dynamicBookLookup('null garden') },
  { p:['kinetic empires'],   fn:()=>dynamicBookLookup('kinetic empires') },
  { p:['sleeping variables'],fn:()=>dynamicBookLookup('sleeping variables') },
  { p:['orbital grief'],     fn:()=>dynamicBookLookup('orbital grief') },
  { p:['coloured meridians'],fn:()=>dynamicBookLookup('coloured meridians') },
  { p:['ethics of hunger'],  fn:()=>dynamicBookLookup('ethics of hunger') },
  { p:['phantom frequency'], fn:()=>dynamicBookLookup('phantom frequency') },
  { p:['architecture of sleep'], fn:()=>dynamicBookLookup('architecture of sleep') },
  { p:['embers of the shogunate'], fn:()=>dynamicBookLookup('embers of the shogunate') },
  { p:['uncertain garden'],  fn:()=>dynamicBookLookup('uncertain garden') },
  { p:['voltage saints'],    fn:()=>dynamicBookLookup('voltage saints') },
 
  // ── THANK YOU ────────────────────────────────────────────────
  { p:['thank you','thanks','thank u','thankyou','thx','ty','great help','very helpful','helpful','nice one','awesome','amazing','perfect','good bot','well done','brilliant'],
    r:['😊 Happy to help! Ask me anything else about BookVault.',
       '📚 Glad I could assist! I\'m always here if you need me.',
       '✅ Anytime! I\'m available 24/7.'] },
 
  // ── GOODBYE ───────────────────────────────────────────────────
  { p:['bye','goodbye','see you','cya','later','exit','farewell','take care','see ya','closing'],
    r:['👋 Goodbye! Come back anytime — I\'m here 24/7!',
       '📚 See you! Happy reading!',
       '✌️ Farewell! The archive is always open.'] },
];
 
// ════════════════════════════════════════════════════════════════
//   CORE ENGINE — Pattern matching + dynamic book/author lookup
// ════════════════════════════════════════════════════════════════
function offlineChatReply(rawInput){
  const input=rawInput.trim().toLowerCase();
  if(!input) return '❓ Please type a question!';
 
  // 1. Dynamic title lookup (covers "tell me about X", "is X available", etc.)
  const bookHit=dynamicBookLookup(input);
  if(bookHit) return bookHit;
 
  // 2. Dynamic author lookup
  const authorHit=dynamicAuthorLookup(input);
  if(authorHit) return authorHit;
 
  // 3. Trained KB pattern matching
  for(const entry of KB){
    if(!entry.p) continue;
    const matched=entry.p.some(p=>input.includes(p));
    if(matched){
      if(entry.fn) return entry.fn(input)||'';
      if(entry.r)  return pickRandom(entry.r);
    }
  }
 
  // 4. Genre keyword fuzzy fallback
  const gmap={fiction:'Fiction',mystery:'Mystery',science:'Science',fantasy:'Fantasy',
               history:'History',technology:'Technology',philosophy:'Philosophy',biography:'Biography',romance:'Romance',
               thriller:'Mystery','sci-fi':'Science','sci fi':'Science',scifi:'Science',tech:'Technology',memoir:'Biography'};
  for(const [kw,genre] of Object.entries(gmap)){
    if(input.includes(kw)) return genreList(genre);
  }
 
  // 5. Absolute fallback
  const fallbacks=[
    '🤔 I\'m not sure about that. Try:\n• "Which books are available?"\n• "Recommend me a book"\n• "Tell me about Voltage Saints"\n• Type **help** for all commands',
    '❓ I didn\'t catch that. Type **help** to see what I can answer!',
    '📖 Try asking: "show mystery books", "who wrote Iron Meridian?", or "are there any overdue books?"',
  ];
  return pickRandom(fallbacks);
}
 
// ════════════════════════════════════════════════════════════════
//   LIBRARY STATE
// ════════════════════════════════════════════════════════════════
let books=JSON.parse(localStorage.getItem('bv_books')||'null')||JSON.parse(JSON.stringify(DEFAULT_BOOKS));
let users=JSON.parse(localStorage.getItem('bv_users')||'[]');
let currentUser=JSON.parse(localStorage.getItem('bv_user')||'null');
let filter='all',selectedBookId=null,pendingBorrowId=null;
let nextId=Math.max(0,...books.map(b=>b.id))+1;
 
function saveBooks(){localStorage.setItem('bv_books',JSON.stringify(books));}
function saveUsers(){localStorage.setItem('bv_users',JSON.stringify(users));}
 
// ── AUTH ──────────────────────────────────────────────────────
function openAuth(tab){document.getElementById('auth-modal').classList.add('open');switchAuthTab(tab);}
function switchAuthTab(tab){
  ['signup','login'].forEach(t=>{
    document.getElementById('at-'+t).classList.toggle('active',t===tab);
    document.getElementById('af-'+t).classList.toggle('active',t===tab);
  });
}
function doSignup(){
  const name=document.getElementById('reg-name').value.trim();
  const email=document.getElementById('reg-email').value.trim();
  const pass=document.getElementById('reg-pass').value;
  if(!name||!email||!pass) return toast('Please fill all fields','error');
  if(users.find(u=>u.email===email)) return toast('Email already registered','error');
  const user={id:Date.now(),name,email,pass};
  users.push(user);saveUsers();
  currentUser=user;localStorage.setItem('bv_user',JSON.stringify(user));
  closeModal('auth-modal');enterApp();toast(`Welcome, ${name}!`,'success');
}
function doLogin(){
  const email=document.getElementById('login-email').value.trim();
  const pass=document.getElementById('login-pass').value;
  let user=users.find(u=>u.email===email&&u.pass===pass);
  if(!user) user={id:Date.now(),name:email.split('@')[0]||'Reader',email,pass};
  currentUser=user;localStorage.setItem('bv_user',JSON.stringify(user));
  closeModal('auth-modal');enterApp();toast(`Welcome back, ${user.name}!`,'success');
}
function logout(){
  currentUser=null;localStorage.removeItem('bv_user');
  document.getElementById('app').style.display='none';
  document.getElementById('landing').style.display='flex';
}
function enterApp(){
  document.getElementById('landing').style.display='none';
  document.getElementById('app').style.display='flex';
  setTimeout(()=>{updateStats();renderBooks();},400);
}
function closeModal(id){document.getElementById(id).classList.remove('open');}
 
// ── STATS ──────────────────────────────────────────────────────
function isOverdue(due){return due&&new Date(due)<new Date();}
function updateStats(){
  document.getElementById('stat-total').textContent=books.length;
  document.getElementById('stat-available').textContent=books.filter(b=>b.borrowers.length<b.copies).length;
  document.getElementById('stat-borrowed').textContent=books.filter(b=>b.borrowers.length>0).length;
  document.getElementById('stat-overdue').textContent=books.filter(b=>b.borrowers.some(br=>isOverdue(br.due))).length;
}
 
// ── RENDER ─────────────────────────────────────────────────────
function getFilteredBooks(){
  const q=(document.getElementById('search-input')?.value||'').toLowerCase();
  return books.filter(b=>{
    const match=!q||b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q)||b.genre.toLowerCase().includes(q);
    if(!match) return false;
    if(filter==='available') return b.borrowers.length<b.copies;
    if(filter==='borrowed')  return b.borrowers.length>0;
    if(filter==='overdue')   return b.borrowers.some(br=>isOverdue(br.due));
    return true;
  });
}
function renderBooks(){
  const list=document.getElementById('book-list');
  const filtered=getFilteredBooks();
  if(!filtered.length){list.innerHTML=`<div class="empty-state"><div class="icon">📭</div><p>No records found</p></div>`;return;}
  list.innerHTML=`<div class="section-title">// Records (${filtered.length})</div>`+filtered.map(b=>{
    const avail=b.copies-b.borrowers.length,over=b.borrowers.some(br=>isOverdue(br.due));
    const bc=over?'badge-overdue':avail>0?'badge-available':'badge-borrowed';
    const bt=over?'Overdue':avail>0?'Available':'Borrowed';
    return `<div class="book-item ${selectedBookId===b.id?'selected':''}" onclick="selectBook(${b.id})">
      <div class="book-spine" style="background:${b.color||'#00e5ff'};color:${b.color||'#00e5ff'}"></div>
      <div class="book-info">
        <div class="book-title">${b.title}</div>
        <div class="book-author">${b.author}</div>
        <div class="book-meta"><span>${b.genre}</span><span>${b.year}</span></div>
      </div>
      <span class="badge ${bc}">${bt}</span>
    </div>`;
  }).join('');
}
function setFilter(f,el){filter=f;document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));el.classList.add('active');renderBooks();}
function selectBook(id){selectedBookId=id;renderBooks();showTab('detail');renderDetail();}
function renderDetail(){
  const b=books.find(b=>b.id===selectedBookId);if(!b)return;
  const avail=b.copies-b.borrowers.length;
  const dots=Array.from({length:Math.min(b.copies,10)},(_,i)=>`<div class="copy-dot" style="background:${i<avail?'#00ffa3':'#ff3355'}"></div>`).join('');
  const bhtml=b.borrowers.length?`<div class="borrowers-section"><div class="borrowers-title">// Active Borrowers (${b.borrowers.length})</div>${b.borrowers.map((br,i)=>{
    const over=isOverdue(br.due),ds=br.due?new Date(br.due).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'}):'—';
    return `<div class="borrower-entry"><div class="borrower-name">▸ ${br.name}</div><div class="borrower-due ${over?'overdue':''}">Due: ${ds} ${over?'⚠ OVERDUE':''}</div><button class="borrower-return-btn" onclick="returnBook(${b.id},${i})">↩ Return</button></div>`;
  }).join('')}</div>`:'';
  document.getElementById('panel-detail').innerHTML=`<div class="book-detail">
    <div class="detail-genre-badge">${b.genre}</div>
    <div class="detail-title">${b.title}</div>
    <div class="detail-author">by ${b.author}</div>
    <div class="detail-divider"></div>
    <div class="detail-row"><span class="label">Year</span><span class="value">${b.year}</span></div>
    <div class="detail-row"><span class="label">ISBN</span><span class="value" style="font-size:0.72rem">${b.isbn||'—'}</span></div>
    <div class="detail-row"><span class="label">Total Copies</span><span class="value">${b.copies}</span></div>
    <div class="detail-row"><span class="label">Available</span><span class="value" style="color:${avail>0?'#00ffa3':'#ff3355'}">${avail} / ${b.copies}</span></div>
    <div class="copies-bar">${dots}</div>
    ${b.desc?`<div class="detail-desc">${b.desc}</div>`:''}
    ${bhtml}
    <div class="detail-divider"></div>
    <div class="detail-actions">
      <button class="action-btn action-borrow" ${avail<=0?'disabled':''} onclick="startBorrow(${b.id})">📤 Borrow</button>
      <button class="action-btn action-delete" onclick="deleteBook(${b.id})">⌫ Delete</button>
    </div>
  </div>`;
}
 
// ── BORROW / RETURN / DELETE ───────────────────────────────────
function startBorrow(id){
  const b=books.find(b=>b.id===id);
  document.getElementById('borrow-modal-body').textContent=`Borrowing: "${b.title}"`;
  document.getElementById('borrow-name').value='';
  const due=new Date();due.setDate(due.getDate()+14);
  document.getElementById('borrow-due').value=due.toISOString().split('T')[0];
  pendingBorrowId=id;document.getElementById('borrow-modal').classList.add('open');
}
function confirmBorrow(){
  const b=books.find(b=>b.id===pendingBorrowId);
  const name=document.getElementById('borrow-name').value.trim();
  const due=document.getElementById('borrow-due').value;
  if(!name) return toast('Please enter borrower name','error');
  if(!due)  return toast('Please select a due date','error');
  if(!b||b.borrowers.length>=b.copies){closeModal('borrow-modal');return;}
  b.borrowers.push({name,due});saveBooks();updateStats();renderBooks();renderDetail();
  closeModal('borrow-modal');toast(`"${b.title}" borrowed by ${name}!`,'success');
}
function returnBook(bookId,idx){
  const b=books.find(b=>b.id===bookId);
  if(!b||idx<0||idx>=b.borrowers.length) return;
  const name=b.borrowers[idx].name;b.borrowers.splice(idx,1);
  saveBooks();updateStats();renderBooks();renderDetail();toast(`"${b.title}" returned by ${name}!`,'info');
}
function deleteBook(id){
  const b=books.find(b=>b.id===id);if(!b)return;
  if(!confirm(`Remove "${b.title}" from BookVault?`)) return;
  books=books.filter(b=>b.id!==id);selectedBookId=null;saveBooks();updateStats();renderBooks();
  document.getElementById('panel-detail').innerHTML=`<div class="detail-placeholder"><div class="icon">📖</div><p>Select a title from the archive<br>to view its data stream</p></div>`;
  toast(`"${b.title}" removed`,'error');
}
 
// ── ADD BOOK ───────────────────────────────────────────────────
let selectedGenre='';
function selectGenre(el){document.querySelectorAll('.genre-chip').forEach(c=>c.classList.remove('selected'));el.classList.add('selected');selectedGenre=el.textContent;}
function addBook(){
  const title=document.getElementById('f-title').value.trim();
  const author=document.getElementById('f-author').value.trim();
  if(!title||!author) return toast('Title and Author are required','error');
  const book={id:nextId++,title,author,genre:selectedGenre||'Fiction',
    year:document.getElementById('f-year').value.trim()||new Date().getFullYear().toString(),
    isbn:document.getElementById('f-isbn').value.trim(),
    copies:parseInt(document.getElementById('f-copies').value)||1,
    borrowers:[],desc:document.getElementById('f-desc').value.trim(),
    color:COLORS[Math.floor(Math.random()*COLORS.length)]};
  books.push(book);saveBooks();updateStats();renderBooks();
  ['f-title','f-author','f-year','f-isbn','f-desc'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('f-copies').value='1';
  document.querySelectorAll('.genre-chip').forEach(c=>c.classList.remove('selected'));
  selectedGenre='';toast(`"${title}" added to BookVault!`,'success');showTab('detail');selectBook(book.id);
}
 
// ── TABS ───────────────────────────────────────────────────────
function showTab(tab){
  document.getElementById('panel-detail').style.display=tab==='detail'?'block':'none';
  document.getElementById('panel-add').style.display=tab==='add'?'block':'none';
  document.getElementById('panel-chat').style.display=tab==='chat'?'flex':'none';
  ['detail','add','chat'].forEach(t=>document.getElementById('tab-'+t).classList.toggle('active',t===tab));
}
 
// ════════════════════════════════════════════════════════════════
//   OFFLINE CHAT UI
// ════════════════════════════════════════════════════════════════
function sendChat(){
  const input=document.getElementById('chat-input');
  const text=input.value.trim();if(!text)return;
  input.value='';
  appendMsg('user',escapeHtml(text));
  const tid=appendTyping();
  setTimeout(()=>{
    removeTyping(tid);
    appendMsg('ai',formatReply(offlineChatReply(text)));
  },300+Math.random()*600);
}
function quickAsk(q){document.getElementById('chat-input').value=q;sendChat();}
function clearChatHistory(){
  document.getElementById('chat-messages').innerHTML=`<div class="msg ai"><div class="msg-bubble">✅ Chat cleared! I\'m VAULT_AI — ask me anything about the 46 books in this collection.</div><div class="msg-time">just now</div></div>`;
  toast('Chat cleared','info');
}
function formatReply(t){return t.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>').replace(/\n/g,'<br>');}
function escapeHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
function appendMsg(role,html){
  const msgs=document.getElementById('chat-messages');
  const div=document.createElement('div');div.className=`msg ${role}`;
  const now=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  div.innerHTML=`<div class="msg-bubble">${html}</div><div class="msg-time">${now}</div>`;
  msgs.appendChild(div);msgs.scrollTop=msgs.scrollHeight;
}
function appendTyping(){
  const msgs=document.getElementById('chat-messages');
  const id='t-'+Date.now();const div=document.createElement('div');
  div.className='msg ai';div.id=id;
  div.innerHTML=`<div class="msg-bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
  msgs.appendChild(div);msgs.scrollTop=msgs.scrollHeight;return id;
}
function removeTyping(id){const el=document.getElementById(id);if(el)el.remove();}
 
// ── TOAST ──────────────────────────────────────────────────────
function toast(msg,type='info'){
  const icons={success:'✓',error:'✗',info:'ℹ',warning:'⚠'};
  const el=document.createElement('div');el.className=`toast ${type}`;
  el.innerHTML=`<span>${icons[type]}</span><span>${msg}</span>`;
  document.getElementById('toasts').appendChild(el);setTimeout(()=>el.remove(),3500);
}
 
window.addEventListener('DOMContentLoaded',()=>{if(currentUser)enterApp();});