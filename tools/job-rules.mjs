// Plain rules that sort job postings before anyone reads them in full.
//
// checkJob({ title, company, location, text, pay }) returns
//   { verdict: 'read' | 'maybe' | 'skip', score, line, stops, notes, cvNotes, facts }
// `line` says in one line why, in the words of the posting. `cvNotes` compare the posting with the CV:
// show them in the terminal only, never write them to a tracked file. Nothing here calls a network or a model.
//
// How it decides:
//   1. A STOP rule (level, pay, place, travel, years, language, field, employer) ends it: skip.
//      Each stop needs words in the posting. Missing information never stops a job.
//   2. Otherwise the job starts with the points of its title group and moves up or
//      down by the small steps in STEPS. 3.5 and up is `read`, 2.7 to 3.4 is `maybe`.
// The numbers in LIMITS and STEPS are the only knobs. The points come from 219 good and 315 bad past
// decisions and from 537 postings that a reader judged without seeing the verdict of the rules
// (research/60-job-search-system-2026-12-23.md). About 0.5 points double or halve the odds.

export const LIMITS = {
  payCeilingMidpoint: 150_000, // base pay mostly above this: level too high
  payWideLow: 110_000, //        a wide range that starts at or below this is no stop
  payFloor: 80_000, //            top of the range below this: at most `maybe`
  travelMax: 30, //               percent
  yearsStop: 7, //                a posting that requires this many years
  seniorYears: 3, //              a Senior title is fine when the posting asks for at most this many years
  readFrom: 3.5,
  maybeFrom: 2.7,
  employerMax: 2, //             applications to one employer in `employerDays` days
  employerDays: 30,
};

export const STEPS = {
  core: 3.6, //           title group: the target roles
  code: 3.7, //           software, data and AI engineer titles
  near: 3.4, //           title group: next to the target roles
  project: 3.3, //        project and program managers
  broad: 3.1, //          a specialist, consultant or coordinator of something else
  model: 2.9, //          machine learning titles: about 1 in 19 passed triage
  far: 2.7, //            any other title
  sqlOrPython: 0.5, //    the posting names SQL or Python
  payInTarget: 0.3, //    the range reaches into $80,000 to $125,000 at its low end
  years0to2: 0.2,
  years5: -0.4,
  years6: -0.5,
  specialField: -0.5, //  the required years are in a field that is not in cv.md, such as clinical work
  specialTitle: -0.6, //  the title names such a field
  toolsNone: -0.3, //     the posting names fewer than 4 technical tools
  lowPay: -0.4,
  remoteUnclear: -0.2,
  officeElsewhere: -0.4, // the board says remote, the text says on site in another city
  officeDays: -0.7, //    the board says remote, the text or the place says hybrid or office days
  levelThree: -0.3, //    III in the title
  seniorText: -0.5, //    the title doesn't say senior, but the text looks for one
  certNeeded: -0.5, //    a certification is required, not only welcome
  manager: -0.3, //       a manager title that may lead people
  titleTool: -0.4, //     the title is about one tool that is not in cv.md
  facilities: -0.6, //    generators, cooling and wiring, or a builder's project manager
  quota: -0.3,
  codingTest: -0.1,
  // These say something useful, but did not change the odds.
  entryLevel: 0, //       associate, junior, I, early career
  titlePaysLess: 0, //    no pay posted, and jobs with this title mostly end under $80,000
  contract: 0,
};

// ── Titles ──────────────────────────────────────────────────────────

const any = (words) => new RegExp(`(?:^|[^a-z0-9])(?:${words.join('|')})(?:$|[^a-z0-9])`, 'i');

const CORE = any([
  '(?:technical |product |customer |application |production |platform |cloud |data )*support (?:engineer|specialist|analyst|consultant)', 'technical support', 'cloud support',
  'support engineer(?:ing)?', 'solutions? engineer', 'solutions? consultant', 'solutions? analyst', 'customer (?:success|support|solutions|reliability|experience)? ?engineer',
  'technical account manager', 'technical success manager', 'technical customer success', 'forward deployed', 'implementation (?:engineer|consultant|specialist|analyst|manager)', 'integrations? (?:engineer|specialist|analyst|consultant)',
  'onboarding (?:specialist|engineer|manager)', 'technical consultant', 'escalation engineer', 'migration (?:engineer|analyst|specialist)', 'deployment (?:engineer|analyst|specialist)',
  '(?:data|analytics|bi|business intelligence|reporting|operations|capacity|infrastructure|business|systems?|it|technology|product|revenue|supply chain|logistics|inventory|procurement|sourcing|pricing|program|project|cost|financial operations|finops|fraud|risk|quality|sales operations|gtm|marketing operations|workforce|planning) analyst',
  '[a-z]+ (?:data|operations|business|systems|reporting) analyst', 'data analyst', 'analyst', 'analytics engineer', 'bi (?:engineer|developer)', 'database (?:analyst|administrator)', 'data (?:specialist|operations|quality|integration)',
  'automation engineer', 'ai (?:solutions|implementation|operations|automation|enablement)[a-z ]*', 'devops engineer', 'ai [a-z]+ (?:specialist|analyst)', 'incident (?:response )?(?:manager|management|analyst|specialist)',
]);
const NEAR = any([
  'customer success(?: manager| specialist| associate| representative)?', 'client success(?: manager| specialist)?', 'customer (?:support|care|onboarding)', 'client (?:services|support|care)', 'sales engineer', 'pre-?sales',
  'site reliability', 'sre', 'cloud (?:engineer|operations)', 'platform engineer', 'systems? engineer', 'network (?:engineer|operations)', 'noc', 'it (?:specialist|support|technician|administrator)', 'systems? administrator', 'help ?desk',
  'program (?:manager|coordinator|specialist|associate)', 'project (?:manager|coordinator|specialist|controls?|associate)', 'project controls?', 'product (?:operations|specialist|analyst)', 'delivery (?:consultant|manager|specialist)', 'technical project',
  'supply chain', 'procurement', 'buyer', 'planner', 'logistics', 'capacity', 'vendor', 'sourcing', 'category', 'inventory', 'materials', 'scheduler', 'scheduling', 'cost engineer', 'industrial engineer', '(?:systems?|database|network|application|platform|cloud|it) administrator',
  'applied ai', 'llm', 'prompt', 'gtm engineer', 'revenue operations', 'revops', 'sales operations', 'business operations', 'operations (?:specialist|associate|coordinator)',
  'data scientist', 'quality engineer', 'test (?:automation )?engineer', 'fraud', 'trust (?:and|&) safety', 'solutions? architect', 'partner engineer', 'developer (?:support|relations|experience)', 'technical (?:writer|trainer|specialist|program manager|operations)', 'dcim', 'critical environment', 'data center', 'erp', 'crm', 'hris', 'mandarin', 'chinese',
  '(?:operations|systems?|data|technical|implementation|integrations?|process|product|project|program|quality|process improvement|automation|reporting|analytics|revenue|sales operations|digital|platform|application|software|cloud|network|security|solutions?|services?|business|technology|deployment|migration|training|enablement|documentation|ai) (?:[a-z&]+ )?(?:specialist|consultant|coordinator|administrator)',
]);
const BROAD = any(['compliance', 'consultant', 'specialist', 'coordinator', 'administrator']);
const CODE = any(['(?:software|backend|back-end|data|python|ai|applied ai|genai|agentic|application|product) (?:[a-z/&-]+ )?(?:engineer|developer)', 'software development engineer', 'swe', 'sde', 'ai [a-z]+ engineer']);
const MODEL = any(['machine learning', 'ml', 'mlops', 'deep learning', 'computer vision', 'research (?:scientist|engineer)']);
const PROJECT = any(['project manager', 'program manager', 'project lead', 'pmo']);
// Fields that share a keyword with a target title but are another job.
const OTHER_FIELD = any([
  'nurs(?:e|ing)', 'clinical', 'clinician', 'therap(?:y|ist)', 'pharmac(?:y|ist)', 'physician', 'medical (?:assistant|coder|director)', 'patient', 'dental', 'veterinar(?:y|ian)', 'behaviou?r(?:al)?', 'bcba', 'fitness', 'nutrition', 'caregiver', 'social work',
  'urban', 'land use', 'transportation planner', 'planner i(?:/ii)?', 'events?', 'wedding', 'audit', 'tax', 'accountant', 'accounting', 'payroll', 'attorney', 'counsel', 'legal', 'paralegal', 'recruit(?:er|ing|ment)', 'talent acquisition', 'human resources',
  'content', 'creative', 'copywriter', 'editor', 'video', 'graphic', 'designer', 'brand', 'social media', 'seo', 'ppc', 'affiliate', 'influencer', 'demand gen(?:eration)?', 'media (?:planner|specialist)', 'merchandis(?:er|ing)', '(?:lifecycle|content|email|growth|field|digital|brand|product|partner|performance)? ?marketing (?:specialist|coordinator|manager|associate|lead)', 'janitor(?:ial)?', 'workplace (?:specialist|coordinator|associate|experience)', 'teacher', 'instructor', 'tutor', 'faculty', 'professor', 'curriculum',
  'interpret(?:er|ers|ing|ation)', 'translator', 'voice recording', 'driver', 'warehouse', 'forklift', 'mechanic', 'welder', 'hvac', 'plumb(?:er|ing)', 'construction', 'electrical', 'electrician', 'mechanical', 'civil', 'structural', 'roadway', 'landscape', 'superintendent', 'foreman', 'estimator', 'surveyor', 'geotechnical', 'environmental', 'wastewater', 'chemist', 'chemical', 'laborator(?:y|ies)', 'biolog(?:y|ist)', 'scientist, (?:bio|chem)[a-z]*', 'manufacturing', 'machinist',
  'account executive', 'account manager,? sales', '(?<!pre-)(?<!pre )sales (?:representative|development|manager|executive|associate|consultant)', 'business development', 'sdr', 'bdr', 'field sales', 'territory', 'channel sales', 'insurance agent', 'claims', 'underwrit(?:er|ing)', 'loan', 'mortgage', 'teller', 'branch', 'real estate', 'property', 'leasing',
  'retail', 'store', 'restaurant', 'chef', 'cook', 'hospitality', 'housekeep(?:er|ing)', 'security (?:guard|officer)', 'police', 'firefighter', 'dispatcher', 'embedded', 'firmware', 'hardware engineer', 'rf engineer', 'asic', 'fpga', 'ios', 'android', 'mobile', 'game', 'unity', 'frontend', 'front-end', 'full[- ]?stack', 'product manager', 'paid (?:ads|media|social|search)', 'media buyer', 'ads', 'php', 'ruby', '\\.net', 'salesforce (?:developer|administrator|admin)', 'sap', 'workday', 'servicenow', 'expert', 'evaluator', 'annotator', 'trainer - ai', 'freelance', 'penetration', 'soc analyst',
]);

const LEVEL_OUT = /\b(senior|sr|staff|principal|director|head of|head,|vp|avp|svp|vice president|president|chief|distinguished|fellow|founding|intern|internship|co-op)\b/i;
const LEVEL_MIXED = /\b(?:mid(?:-?level)?\s*(?:\/|or|to|-)\s*(?:senior|sr)|(?:ii|2)\s*\/\s*(?:iii|3|senior|sr)|associate\s*(?:\/|or)\s*(?:senior|sr)|(?:senior|sr)\.?\s+associate|key accounts?\s*\/\s*senior)\b/i;
// "Senior" as the only level word: the posting itself decides (owner, 2026-12-29). A Senior data center technician at
// Oracle asked for 0 to 2 years. Without the text of the posting, the title alone does not stop the job.
const SENIOR_WORD = /\b(?:senior|sr)\b\.?/gi;
export const onlySenior = (title) => { const rest = title.replace(SENIOR_WORD, ' '); return rest !== title && !LEVEL_OUT.test(rest) && !LEAD.test(rest) && !LEVEL_NUMBER.test(rest) && !MANAGER_FIRST.test(rest.trim()); };
// No pay posted: in 655 postings with pay read on 2026-12-23, most ranges for these titles ended under $80,000.
const PAYS_LESS = /\b(?:coordinator|customer (?:support|service|care) (?:specialist|representative|agent|associate)|support (?:representative|agent)|representative|agent|assistant|receptionist|clerk|health information|patient)\b/i;
const LEAD = /\blead(?:er)?\b(?!\s*(?:gen|management|time|routing))/i;
const LEVEL_NUMBER = /\b(?:engineer|scientist|analyst|developer|manager|architect|level|ic|l)[\s-]?(?:[4-9]|iv|v|vi)\b/i;
// Manager titles for one person's own work, not for leading people.
const OWN_WORK_MANAGER = /\b(?:customer|client|partner|technical|key|strategic|enterprise|named|digital|commercial|scaled?|program|project|product|incident|implementation|onboarding|change|release|community|engagement|delivery|vendor|category|relationship|account|success|migration|capacity|deployment|contracts?|supplier|launch|operations program)\s+(?:success |account |relationship |delivery |program |project |operations |marketing |adoption )*(?:manager|mgr|pm)\b/i;
const MANAGER = /\b(?:manager|mgr|supervisor)\b/i;
const MANAGER_FIRST = /^(?:people |team |group |general )?(?:manager|supervisor)\s*(?:,|\bof\b|-|–)/i;
const ENTRY = /\b(?:associate|junior|jr|entry[- ]level|early career|new grad(?:uate)?|graduate|trainee|apprentice|level 1|l1|tier 1|(?:engineer|analyst|specialist|consultant|developer|scientist|manager|administrator|technician) (?:i|1))\b/i;

// Languages cv.md does not list, when the title or a requirement asks for one.
const LANGUAGE = '(?:spanish|french|german|japanese|korean|portuguese|italian|arabic|russian|hindi|vietnamese|tagalog|dutch|polish|hebrew|turkish|ukrainian|thai|farsi|cantonese)';
const LANGUAGE_TITLE = new RegExp(`\\b${LANGUAGE}\\b`, 'i');
const LANGUAGE_NEEDED = new RegExp(`\\b(?:fluen(?:t|cy)|native|bilingual|proficien(?:t|cy))[^.\\n]{0,40}\\b${LANGUAGE}\\b(?![^.\\n]{0,40}\\b(?:plus|preferred|nice|bonus|asset|desirable|advantage|helpful)\\b)`, 'i');

// Boards that post for employers they do not name.
const UNNAMED_EMPLOYER = /^(?:jobgether|weekday(?: ai)?|lensa|talentify|crossing hurdles|mercor|micro1|dataannotation|outlier(?: ai)?|turing|braintrust|jobot|cybercoders|get\.it recruit|remote ?hunter|jobs for humanity|hirehawk|pragmatike|opendatajobs)\b/i;

// Paid by the task, not a job: writing or judging answers for AI models.
const GIG = /\b(?:ai|llm|model) (?:data )?(?:quality )?(?:task creation|trainer|tutor|rater|evaluator|reviewer|annotat(?:or|ion))\b|\bai training\b(?=\s*(?:$|[-–(|,]))|\b(?:data annotat(?:or|ion)|data label(?:er|ing)|search (?:quality )?(?:rater|evaluator))\b/i;
// Ads of travel agencies for self-employed agents, and other booking work.
const BOOKING = /\b(?:travel|vacation|cruise|hotel|resort)\b[^|]*\b(?:planner|agent|advis[oe]r|consultant|specialist|support|booking|assistant|representative)\b|\breservations?\b|\bbooking (?:support|agent|specialist|coordinator)\b/i;
// A posting without a job behind it.
const NO_OPENING = /\b(?:general application|talent (?:community|pool|network|pipeline|bench)|future (?:opportunit(?:y|ies)|openings?|consideration)|ongoing opportunit(?:y|ies)|expression of interest|evergreen)\b/i;
const NO_OPENING_TEXT = /\b(?:not (?:actively|currently) hiring for (?:this|the)|no (?:current|immediate|active) (?:opening|vacanc\w+)|(?:this is|as) a (?:test|placeholder) (?:job|posting|role|listing|requisition)|(?:test|placeholder) (?:job )?posting)\b/i;
const UNPAID = /\b(?:volunteer (?:role|position|basis)|100% volunteer|unpaid (?:role|position|internship|volunteer))\b/i;

// Life insurance agencies that post sales jobs under customer service titles.
const INSURANCE_SALES = /\b(?:globe life|american income(?: life)?|AIL|AO (?:platinum|globe|garcia)|spade recruiting)\b/i;

// Common words of French, German, Spanish, Portuguese, Dutch and Italian.
const FOREIGN_WORDS = /(?<![\p{L}])(?:und|der|die|das|mit|für|ist|wir|nous|vous|avec|pour|dans|les|des|une|para|con|los|las|una|que|del|het|een|voor|com|uma|não|você|della|sono|per i)(?![\p{L}])/giu;
const notEnglish = (text) => { const t = String(text ?? '').slice(0, 4000), words = t.split(/\s+/).length; return words > 80 && (t.match(FOREIGN_WORDS) ?? []).length / words > 0.08; };

// ── Places ──────────────────────────────────────────────────────────

const HOME = /\b(?:aldie|chantilly|centreville|south riding|ashburn|sterling|dulles|herndon|reston|leesburg|manassas(?: park)?|gainesville|haymarket|bristow|fairfax|tysons(?: corner)?|mclean|vienna|loudoun|northern virginia|arlington|alexandria|falls church|springfield|annandale|burke|lorton|fort belvoir|merrifield|oakton|great falls|woodbridge|dumfries|prince william|rosslyn|ballston|crystal city|national landing|pentagon city|purcellville|lansdowne|brambleton|northern va|nova)\b/i;
const STATES = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming', DC: 'District of Columbia' };
const STATE_NAME = new RegExp(`\\b(?:${Object.values(STATES).sort((a, b) => b.length - a.length).join('|')})\\b`, 'gi');
const STATE_CODE = new RegExp(`(?:^|[\\s,(/|;-])(${Object.keys(STATES).join('|')})(?=$|[\\s,)/|;.-])`, 'g');
export function statesIn(text) {
  const found = new Set();
  const names = String(text ?? '').replace(/washington,?\s*d\.?\s?c\.?/gi, ' DC ');
  for (const m of names.matchAll(STATE_NAME)) found.add(Object.keys(STATES).find((k) => STATES[k].toLowerCase() === m[0].toLowerCase()));
  for (const m of names.matchAll(STATE_CODE)) found.add(m[1]);
  return found;
}
const ABROAD = /\b(?:canada|ontario|toronto|vancouver|montreal|quebec|united kingdom|uk|london|ireland|dublin|germany|berlin|munich|france|paris|spain|madrid|barcelona|portugal|lisbon|poland|warsaw|netherlands|amsterdam|sweden|stockholm|india|bengaluru|bangalore|hyderabad|pune|mumbai|singapore|malaysia|philippines|manila|indonesia|japan|tokyo|korea|seoul|china|shanghai|beijing|taiwan|taipei|hong kong|australia|sydney|melbourne|new zealand|brazil|são paulo|sao paulo|mexico|argentina|colombia|bogot[aá]|costa rica|chile|israel|tel aviv|uae|dubai|saudi|egypt|nigeria|kenya|south africa|emea|apac|latam|europe|romania|bulgaria|ukraine|turkey|vietnam|thailand|serbia|switzerland|zurich|austria|belgium|denmark|norway|finland|czech|prague|greece|hungary|italy|estonia|latvia|lithuania|pakistan|karachi|lahore|islamabad|bangladesh|sri lanka|nepal|brunei|m[üu]nchen|hamburg|cologne|baden|frankfurt|lyon|krakow|kraków|bucharest|sofia|belgrade|kyiv|lviv|uruguay|peru|lima|ecuador|guatemala|puerto rico|cuauht[ée]moc|guadalajara|monterrey|buenos aires|santiago|qatar|doha|riyadh|bahrain|jordan|morocco|ghana|accra|lagos|nairobi|cape town|johannesburg|osaka|chennai|delhi|gurgaon|gurugram|noida|kolkata|ahmedabad|edinburgh|manchester|cambridge, uk|calgary|ottawa|alberta|british columbia|nova scotia|manitoba|brisbane|perth|auckland|cyprus|malta|luxembourg|iceland|croatia|slovenia|slovakia|kazakhstan|georgia \(country\)|armenia|kr|jp|sg)\b/i;
// Every country name, for location lines and for "based in ...". Left out: names that mean something else in the US.
const WORLD_REGION = /\b(?:apac|emea|latam|mena|anz|middle east|africa|asia(?: pacific)?|europe|eu|european union|nordics?|benelux|dach|oceania|caribbean|(?:south|latin|central) america)\b/i;
const REGION_NAMES = new Intl.DisplayNames(['en'], { type: 'region' });
const COUNTRY_LIST = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].flatMap((a) => [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((b) => a + b))
  .map((c) => { const n = REGION_NAMES.of(c); return n === c ? null : n.toLowerCase(); })
  .filter((n) => n && /^[a-z .'-]{4,}$/.test(n) && !/united states|^u\.s|georgia|jersey|jordan|guam|puerto rico|outlying|unknown|chad|guernsey|world|pseudo|european union|mali$/.test(n));
const FOREIGN_CITY = 'cape town|johannesburg|nairobi|lagos|accra|milan|milano|kaunas|vilnius|riga|tallinn|colombo|bangkok|hanoi|ho chi minh|kuala lumpur|jakarta|cebu|makati|taguig|tashkent|almaty|tbilisi|yerevan|minsk|wroc[lł]aw|gda[nń]sk|pozna[nń]|katowice|brno|bratislava|budapest|porto|malaga|m[aá]laga|geneva|basel|lausanne|brussels|antwerp|rotterdam|utrecht|eindhoven|copenhagen|oslo|helsinki|gothenburg|malm[oö]|leeds|glasgow|belfast|galway|zagreb|ljubljana|skopje|sarajevo|istanbul|ankara|cairo|casablanca|tunis|kampala|kigali|amman|beirut|abu dhabi|jeddah|dhaka|kathmandu|jaipur|indore|kochi|coimbatore|medell[ií]n|quito|montevideo|santo domingo|rio de janeiro|belo horizonte|curitiba|recife|shenzhen|guangzhou|hangzhou|suzhou|busan|kyoto|hsinchu|kaohsiung|adelaide|canberra|wellington|christchurch|winnipeg|mississauga|kitchener|markham';
const ABROAD_MORE = new RegExp(`\\b(?:${COUNTRY_LIST.join('|')}|${FOREIGN_CITY})\\b`, 'i');
const US_CITY = 'nyc|manhattan|brooklyn|san francisco|sf|(?:sf )?bay area|silicon valley|palo alto|mountain view|menlo park|san mateo|sunnyvale|santa clara|san jose|oakland|redwood city|los angeles|santa monica|culver city|irvine|san diego|sacramento|seattle|bellevue|redmond|portland|denver|boulder|salt lake city|lehi|phoenix|scottsdale|tempe|tucson|las vegas|austin|dallas(?:[- ]fort worth)?|fort worth|plano|houston|san antonio|chicago|milwaukee|minneapolis|st\\.? louis|kansas city|omaha|detroit|ann arbor|cleveland|columbus|cincinnati|indianapolis|pittsburgh|philadelphia|boston|baltimore|nashville|memphis|louisville|atlanta|charlotte|raleigh|durham|charleston|jacksonville|orlando|tampa|miami|fort lauderdale|new orleans|birmingham|huntsville|oklahoma city|tulsa|boise|albuquerque|honolulu';
const TOWN_KNOWN = new RegExp(`^(?:greater )?(?:${US_CITY})(?: (?:metro(?:politan)?(?: area)?|area|office|hq|hub))?$`, 'i');
const TITLE_TOWN = new RegExp(`[-–,(|]\\s*(?:greater )?(${US_CITY})(?: (?:metro(?:politan)?(?: area)?|area|region|territory))?\\s*\\)?\\s*$`, 'i');
const US = /\b(?:united states|usa|u\.s\.a?\.?|us|north america|americas|nationwide|anywhere(?! in (?!(?:the )?(?:us|usa|u\.s|united states|world|country|north america|america)\b)))\b/i;
const REMOTE = /\b(?:remote|work from home|wfh|home[- ]based|telework|virtual|anywhere|distributed)\b/i;

const ABROAD_TITLE = /\b(?:anz|mena|new zealand|south africa|nigeria|eu remote|philippines|mexico|latam|latin america|emea|apac|europe|canada|india|brazil|colombia|argentina|poland|portugal|spain|germany|france|ireland|israel|singapore|japan|australia)\b|\((?:EU|UK)\)|[-–,|] (?:EU|UK)$/i;
const TITLE_REGION = /(?:[-–,|(]|\b)\s*(west coast|north ?west|south ?west|mid ?west|north central|south central|mountain west|central|west)\b(?=\s*(?:$|[),|-]|region|us\b|territory))/i;
// "Remote" on the board, but the text wants someone in the office of a town the location names.
function officeElsewhere(segs, parts, text) {
  const towns = segs.filter((x, i) => parts[i] instanceof Set || parts[i] === 'townUS').map((x) => x.split(',')[0].replace(/\b(?:remote|hybrid|hub|office|or|us|usa)\b|[^a-z .]/gi, ' ').replace(/\s+/g, ' ').trim()).filter((x) => x.length > 3 && (x === 'New York' || !Object.values(STATES).includes(x)));
  for (const town of new Set(towns)) {
    const t = town.replace(/[.*+?^${}()|[\]\\]/g, '').replace(/^new york(?: city)?$/i, '(?:new york(?: city)?|nyc)').replace(/^san francisco$/i, '(?:san francisco|sf)');
    const m = new RegExp(`\\b(?:on-?site|onsite|hybrid|in[- ]office|in[- ]person|relocat\\w+)\\b[^.\\n]{0,110}\\b${t}\\b|\\b${t}\\b[^.\\n]{0,60}\\b(?:on-?site|onsite|hybrid|in[- ]office|in[- ]person)\\b`, 'i').exec(text);
    // "Hybrid in Dallas or remote" leaves the choice.
    if (m && !/\bremote/i.test(text.slice(Math.max(0, m.index - 60), m.index + m[0].length + 60))) return town;
  }
  return null;
}

// Words around a list of states where the employer does not hire.
const NOT_THERE = /\b(?:not (?:able|eligible|available|currently|open|hiring|considering|accepting|offered)|unable to|cannot|can not|can['’]t|do(?:es)? not|exclud(?:es|ing|ed)|except(?: for| in)?|with the exception of|outside(?: of)?)\b[^\n]{0,420}/gi;
const ABOUT_PLACE = /\b(?:hir(?:e|ing)|employ\w*|resid\w+|locat\w+|live|living|states?|work (?:in|from)|candidates?|applicants?|based)\b/i;
// "Hiring in all states except Virginia", "unable to hire residents of ..., Virginia, ...".
export function excludesVirginia(text) {
  for (const m of String(text ?? '').matchAll(NOT_THERE)) {
    const sentence = m[0].split(/\.(?=\s+[A-Z][a-z]{2,}\s+[a-z])/)[0];
    if (ABOUT_PLACE.test(text.slice(Math.max(0, m.index - 80), m.index + sentence.length)) && statesIn(sentence).has('VA') && !HOME.test(sentence)) return true;
  }
  return false;
}

// Towns here that share their name with a town elsewhere.
const SHARED_TOWN = /\b(leesburg|ashburn|centreville|bristow|herndon|springfield|arlington|alexandria|gainesville|sterling|fairfax|burke|woodbridge|vienna|manassas)\b/i;

// "Austin, United States": a town, with its state left out.
const TOWN_US = /^(?!.*\b(?:remote\w*|any\w*|nationwide|virtual|home|various|multiple|all|coast|east(?:ern)?|west(?:ern)?|central|americas?|time ?zones?|locations?)\b)[a-z][a-z .'’-]{2,40},\s*(?:united states(?: of america)?|usa?|u\.s\.(?:a\.)?)$/i;

// One place of a location line: 'home' (Northern Virginia), 'town' (a shared town name with
// no state), 'townUS' (another town with no state), 'us', 'remote' (no country named), 'abroad',
// 'unclear', or the set of states it names.
function segmentPlace(seg) {
  const states = statesIn(seg);
  const here = HOME.test(seg);
  if (states.has('VA') && (here || (states.size === 1 && !OTHER_VIRGINIA.test(seg)))) return 'home';
  if (states.size) return states;
  if ((ABROAD.test(seg) || ABROAD_MORE.test(seg) || WORLD_REGION.test(seg)) && !US.test(seg)) return 'abroad';
  if (here) return SHARED_TOWN.test(seg) ? 'town' : 'home';
  if (TOWN_US.test(seg.trim()) || TOWN_KNOWN.test(seg.trim())) return 'townUS';
  if (US.test(seg)) return 'us';
  return REMOTE.test(seg) ? 'remote' : 'unclear';
}
const REGION = /\b(?:us|united states|remote)\b[^;·|]{0,12}\b(west|western|central|mountain|pacific|midwest|southwest|northwest)\b(?! virginia)/i;
const OTHER_VIRGINIA = /\b(?:richmond|norfolk|virginia beach|chesapeake|newport news|hampton|suffolk|portsmouth|williamsburg|roanoke|blacksburg|lynchburg|charlottesville|harrisonburg|danville|bristol|abingdon|winchester|fredericksburg|stafford|quantico|dahlgren|king george|culpeper|warrenton|petersburg|glen allen|henrico|chesterfield|mechanicsville|staunton|waynesboro|boydton|clarksville|south hill|yorktown|wallops|ashland|midlothian|martinsville|wytheville|christiansburg|radford|farmville|emporia|south boston|chincoteague|gloucester|smithfield|hopewell|colonial heights|louisa|front royal|strasburg|luray|berryville|sandston|wise|salem|chester|troy|culpepper|lexington|covington|franklin|bedford|orange|pulaski|galax|marion|norton|poquoson|fort lee|2(?:2[4-9]|[34]\d)\d\d)\b/i; // the last one: ZIP codes 224 to 249

// "Candidates must be located in PST, MST or CST": people elsewhere are not wanted.
const ZONES = /\b(?:must|need to|required to|have to|only)\b[^.\n]{0,40}\b(?:reside|live|located|based|residing|living)\b[^.\n]{0,40}\b(?:PST|PDT|PT|Pacific|MST|MDT|MT|Mountain|CST|CDT|CT|Central)\b[^.\n]{0,60}/g;
const westOnly = (text) => { for (const m of text.matchAll(ZONES)) if (!/\b(?:EST|EDT|ET|Eastern|East)\b/i.test(m[0])) return true; return false; };

// A bare "Remote" may mean another country. Words that settle it, in the posting itself.
const SAYS_US = /\b(?:united states|u\.s\.|usa|us[- ](?:based|citizens?|residents?|only|remote|time)|(?:in|within|across|throughout) the us|401\s?\(?k\)?|w-?2\b|e-verify|equal opportunity|eastern time|pacific time|central time|\b(?:EST|CST|PST|EDT|PDT)\b|medical, dental|dental,? (?:and )?vision|fmla|all 50 states)/i;
const SAYS_ABROAD = /\b(?:latam|latin america|rrsp|cad\b|canadian|eu[- ]based|within the eu|european union|cet\b|cest\b|gmt|ltda|nigeria|philippines|colombia|argentina|brazil|portugal|spain|poland|india|ontario|british columbia|quebec|alberta)\b/i;

// "Candidates based out of Argentina", "open to people living in Poland".
const BASED_IN = new RegExp(`\\b(?:candidates?|applicants?|people|professionals|talent|open(?: only)? to|position|role)\\b[^.\\n]{0,60}\\b(?:based|located|living|residing)\\s+(?:out of|in|from)\\s+(?:the\\s+)?(${COUNTRY_LIST.join('|')}|latam|latin america)\\b[^.\\n]{0,60}`, 'i');
// "Applications from across Canada", "candidates located in Quebec", "the best offshore talent".
const CANADA_ONLY = /\b(?:applications?|applicants?|candidates?)\b[^.\n]{0,50}\b(?:from across|located in|based in|residing in|in)\s+(?:canada|ontario|quebec|british columbia|alberta)\b/i;
const OFFSHORE = /\boffshore\b[^.\n]{0,30}\b(?:talent|roles?|positions?|candidates?|team members?|hires?)\b|\bfrom their home countr(?:y|ies)\b/i;
// "Work type: Hybrid", "Charlotte, NC. Hybrid", "- Hybrid work environment": a short line of its own.
const OFFICE_LINE = /^(?=.{4,90}$)(?!.*\bremote)(?:[^\n]{0,45}\b(?:hybrid|on-?site|in[- ]office)\b\s*(?:\(.{0,40}\)|(?:work|role|position|schedule|environment|model).{0,25})?|.{0,30}\b(?:work (?:type|model|arrangement|location|setting)|workplace|location|schedule)\b.{0,12}[:\-–].{0,30}\b(?:hybrid|on-?site|in[- ]office)\b.{0,40})[.!]?$/im;
const HYBRID_JOB = /\b(?:is|as) an? (?:[a-z-]+ ){0,3}(?:hybrid|on-?site|in[- ]office) (?:position|role|job|opportunity)\b[^.\n]{0,80}/i;
// "3 days a week in our office", "work from our Kaunas office 3 days per week".
const DAYS = '(?:[2-5]|two|three|four|five)(?:\\s*(?:\\+|(?:-|–|to)\\s*[2-5]))?\\s*days?\\s*(?:a|per|each|every|\\/)\\s*week';
const OFFICE = '(?:office|on-?site|in[- ]person)';
const OFFICE_DAYS = new RegExp(`\\b${DAYS}\\b[^.\\n]{0,50}\\b${OFFICE}\\b|\\b${OFFICE}\\b[^.\\n]{0,50}\\b${DAYS}\\b`, 'i');

// "Eligible for remote work in one of our entities: CA, CO, ..."
const REMOTE_IN = /\b(?:remote(?:ly)?|hire|hiring|employ|entit(?:y|ies)|registered)\b[^.\n]{0,60}\b(?:in|from)\b[^.\n:]{0,60}:\s*([^\n]{8,300})/i;
// "This is not a remote position", under a board that says remote.
const NOT_REMOTE = /\bthis (?:(?:position|role|job|opportunity) )?is(?: not|n['’]t) (?:a )?remote\b(?![-–])(?! (?:support|hands|sensing|monitoring))/i;
// "Location: ...", a line of the posting itself.
const PLACE_LINE = /^\W{0,4}(?:job |work )?locations?\s*[:–-]\s*(\S.{2,200})$/im;
// Where the job may be done: { ok: true | false | null, why }. null = not clear.
export function checkPlace({ title = '', location = '', text = '' }) {
  // No place on the board: the posting may have a line for it.
  const fromText = !String(location).trim();
  const ownPlace = (PLACE_LINE.exec(String(text).slice(0, 4000))?.[1] ?? '').replace(/[*_]+/g, ' ').trim();
  const loc = String(location).trim() || ownPlace;
  title = String(title).replace(/\bremote (?=(?:support|hands|sensing|monitoring|diagnostics?|operat\w+|service desk|pilot)\b(?!.*\bremote\b))/gi, '');
  const where = `${loc} ${title}`;
  const segs = loc.split(/\s*(?:;|·|\||\n|\s\/\s|\bor\b|•)\s*/i).map((p) => p.trim()).filter(Boolean);
  let parts = segs.map(segmentPlace);
  if (parts.includes('abroad') && !US.test(loc)) parts = parts.map((p, i) => (/^georgia$/i.test(segs[i]) ? 'abroad' : p));
  const stateParts = parts.filter((p) => p instanceof Set);
  const locStates = new Set(stateParts.flatMap((p) => [...p]));
  if (ABROAD_TITLE.test(title) && !US.test(title)) return { ok: false, why: `the title says ${ABROAD_TITLE.exec(title)[0]}` };
  const titled = statesIn(title);
  const titleTown = !REMOTE.test(title) && TITLE_TOWN.exec(title);
  const titleElsewhere = titleTown ? titleTown[1] : titled.size && !titled.has('VA') && !titled.has('DC') && !REMOTE.test(title) ? [...titled].slice(0, 3).join(', ') : null;
  const names = [...locStates].slice(0, 4).join(', ');
  // "Vienna, Austria · Vienna" and "Springfield, OH · Springfield" are not here.
  const elsewhere = (town) => segs.some((x, i) => new RegExp(`\\b${town}\\b`, 'i').test(x) && (parts[i] instanceof Set || parts[i] === 'abroad'));
  const inText = (town) => { const s = [...text.matchAll(new RegExp(`\\b${town}, ?([A-Z]{2}|[A-Z][a-z]+(?: [A-Z][a-z]+)?)\\b`, 'g'))].flatMap((m) => [...statesIn(` ${m[1]} `)]); return s.length > 0 && !s.includes('VA'); };
  const home = parts.some((p, i) => p === 'home' || (p === 'town' && !elsewhere(SHARED_TOWN.exec(segs[i])[1]) && !inText(SHARED_TOWN.exec(segs[i])[1])));
  // "Tel Aviv, Israel · Remote" is remote in Israel.
  const wide = parts.includes('us') || (parts.includes('remote') && !parts.includes('abroad'));
  const remoteWord = REMOTE.test(where) || /\b(?:workplace type|work model|location type|remote)\s*:?\s*(?:fully )?remote\b/i.test(text.slice(0, 1500));
  // A sentence that limits a remote job to some places.
  const limit = /\b(?:must|need to|required to|have to|only|currently)\s+(?:currently\s+)?(?:be\s+)?(?:reside|live|living|located|based|residing|hir(?:e|ing))(?:\s+(?:and work|or work|and be able to work))?[^.\n]{0,25}\s(?:in|within|near|from)\s+([^.\n]{2,160})/gi;
  for (const m of text.matchAll(limit)) {
    const s = statesIn(m[1]);
    if (s.size && !s.has('VA') && !US.test(m[1]) && !/such as|for example|e\.g|except|excluding|not\b/i.test(m[0])) return { ok: false, why: `only in ${[...s].slice(0, 5).join(', ')}` };
  }
  const list = /\b(?:eligible|following|approved|listed|these|hiring in|hire in|registered)\s+(?:u\.?s\.?\s+)?(?:states?|locations?)\b[^.\n]{0,20}[:\s]([^.\n]{8,400})/gi;
  for (const m of text.matchAll(list)) {
    const s = statesIn(m[1]);
    if (s.size >= 3 && !s.has('VA') && !/not (?:able|eligible|hiring|available)|except|exclud|cannot|unable|pay (?:range|transparen)|salary|compensation|\$\s?\d/i.test(text.slice(Math.max(0, m.index - 120), m.index + m[0].length))) return { ok: false, why: `state list without Virginia (${s.size} states)` };
  }
  const sure = parts.includes('home') || !text || /\b(?:virginia|VA|DMV|washington,? d\.?c|DC (?:area|metro))\b/.test(`${title}\n${text}`) || /\bvirginia\b/i.test(text);
  const some = REMOTE_IN.exec(text);
  if (some && !home) {
    const s = statesIn(some[1]);
    if (s.size >= 4 && !s.has('VA') && !US.test(some[1])) return { ok: false, why: `state list without Virginia (${s.size} states)` };
  }
  if (OFFSHORE.test(text) && !home) return { ok: false, why: 'for people outside the US' };
  if (CANADA_ONLY.test(text) && !US.test(loc) && !SAYS_US.test(text) && !home) return { ok: false, why: 'only in Canada' };
  const only = BASED_IN.exec(text);
  if (only && !US.test(only[0]) && !home) return { ok: false, why: `only in ${only[1].replace(/\b[a-z]/g, (c) => c.toUpperCase())}` };
  if (home && !sure && !remoteWord) return { ok: null, why: `${loc.slice(0, 30)}, state not stated`, office: true };
  if (home && sure) return { ok: true, why: remoteWord ? 'Virginia or remote' : 'Northern Virginia', home: true };
  const far = !home && !remoteWord && segs.find((x, i) => parts[i] === 'town' && inText(SHARED_TOWN.exec(x)[1]));
  if (far) return { ok: false, why: `${far.split(',')[0]} in another state` };
  if (remoteWord && excludesVirginia(text)) return { ok: false, why: 'does not hire in Virginia' };
  if (westOnly(text)) return { ok: false, why: 'only in time zones west of Virginia' };
  const region = REGION.exec(where);
  if (region && !/\beast/i.test(where) && (remoteWord || wide)) return { ok: null, why: `US region: ${region[1]}` };
  if (remoteWord) {
    // The board may say only "Remote", and the posting where that is.
    if ((!wide && !stateParts.length && parts.includes('abroad')) || (parts.every((p) => p === 'remote') && segmentPlace(ownPlace) === 'abroad')) return { ok: false, why: 'remote, but not in the US' };
    if (NOT_REMOTE.test(text)) return { ok: false, why: 'not remote, by its own text' };
    if (stateParts.length && !wide && !locStates.has('VA')) {
      if (stateParts.length >= 2 || locStates.size >= 3) return { ok: false, why: `remote only in ${names}` };
      return /\b(?:remote)\b[^.\n]{0,60}\b(?:united states|u\.?s\.?|anywhere|nationwide)\b/i.test(text) ? { ok: true, why: 'remote US' } : { ok: null, why: `remote, but listed under ${names}` };
    }
    const days = OFFICE_DAYS.exec(text);
    if (days && !/\bremote|\bif you\b|\boptional\b|\blocal\b|\bnear\b|\bwithin \d+|\bcommut|\boutside\b/i.test(`${loc} ${text.slice(Math.max(0, days.index - 120), days.index + days[0].length + 80)}`.replace(/^[^a-z]*remote\b|·\s*remote\b/gi, ''))) return { ok: null, why: 'remote label, but the text asks for office days', days: true };
    const hybridAt = segs.find((x, i) => /\b(?:hybrid|on-?site|in[- ]office)\b/i.test(x) && !/\bremote\b/i.test(x) && (parts[i] instanceof Set || parts[i] === 'townUS'));
    if (hybridAt && !/\bor (?:fully )?remote\b|\bremote or\b/i.test(loc)) return { ok: null, why: `remote label, but listed as ${hybridAt.slice(0, 40)}`, days: true };
    const there = stateParts.length > 0 || parts.includes('townUS') || Boolean(titleElsewhere);
    const line = there && !/\b(?:fully|100%) remote\b|\bremote (?:role|position|opportunity|job)\b/i.test(text) ? OFFICE_LINE.exec(text)?.[0] ?? HYBRID_JOB.exec(text)?.[0] : HYBRID_JOB.exec(text)?.[0]?.match(/.*\b(?:for|in)\b.*\b(?:city|area|metro)?\b.*based candidates.*/i)?.[0];
    if (line) return { ok: null, why: `remote label, but the text says "${line.trim().replace(/^\W+/, '').slice(0, 40)}"`, days: true };
    const office = officeElsewhere(segs, parts, text);
    if (office) return { ok: null, why: `remote label, but the text asks for on-site work in ${office}`, office: true };
    if (titleElsewhere) return { ok: null, why: `remote label, but the title says ${titleElsewhere}`, office: true };
    const side = TITLE_REGION.exec(title);
    if (side && !/\beast/i.test(title)) return { ok: null, why: `the title says ${side[1]}` };
    const unknown = parts.indexOf('unclear');
    if (unknown >= 0 && !US.test(loc) && !parts.includes('townUS') && !stateParts.length && /^[A-Z]/.test(segs[unknown]) && !/\b(?:HQ|headquarters|office|team|hybrid|flexible|field)\b/i.test(segs[unknown]) && !SAYS_US.test(text)) return { ok: null, why: `remote label, but listed in ${segs[unknown].slice(0, 30)}`, office: true };
    if (!wide || !US.test(loc) || parts.includes('abroad')) {
      const us = SAYS_US.test(text), abroad = SAYS_ABROAD.exec(text);
      if (!us && !stateParts.length && !US.test(loc) && text) return abroad ? { ok: null, why: `remote, but the text points to ${abroad[0]}`, office: true } : { ok: null, why: 'remote, country not stated' };
    }
    return { ok: true, why: 'remote US' };
  }
  if (!loc) return { ok: null, why: 'place not stated' };
  if (parts.includes('abroad') && !wide && !stateParts.length) return { ok: false, why: `in ${loc.slice(0, 30)}` };
  if (stateParts.length || (parts.includes('townUS') && !wide)) {
    if (fromText && /\b(?:remote(?:ly)?|telecommut\w+|work from home)\b/i.test(text)) return { ok: null, why: `listed in ${names || loc.slice(0, 30)}, text says remote` };
    if (/\b(?:fully remote|100% remote|remote (?:position|role|opportunity|within|in the|across|anywhere)|work remotely|remote-first|remote first)\b/i.test(text) && !/\bhybrid\b/i.test(text)) return { ok: null, why: `listed in ${names || loc.slice(0, 30)}, text says remote` };
    return { ok: false, why: `in ${loc.slice(0, 40)}` };
  }
  if (wide) return text.length > 1500 && !/\bremote(?:ly)?\b|work from home|telework|virtual/i.test(text) ? { ok: null, why: 'United States, and the text never says remote', office: true } : { ok: null, why: 'United States, remote not stated' };
  // A town without a state: elsewhere, unless the text says remote or names a place here.
  const named = parts.length > 0 && !/^\d+ locations?$/i.test(loc);
  if (named && text.length > 600 && !/\bremote(?:ly)?\b|work from home|telework/i.test(text) && !HOME.test(text)) return { ok: false, why: `in ${loc.slice(0, 40)}` };
  return { ok: null, why: `place unclear: ${loc.slice(0, 40)}` };
}

// ── Pay ─────────────────────────────────────────────────────────────

const MONEY = String.raw`(?:US|USD)?\s?\$\s?(\d{1,3}(?:,\d{3})+|\d{2,3}(?:\.\d{1,2})?)(?:\.\d{2})?\s?([kK])?`;
const RANGE = new RegExp(`${MONEY}\\s*(?:USD|per year|annually|/yr|/year|/hr|/hour|per hour|an hour)?\\s*(?:-|–|—|to|and|through|up to)\\s*(?:up to\\s*)?(?:US|USD)?\\s?\\$?\\s?(\\d{1,3}(?:,\\d{3})+|\\d{2,3}(?:\\.\\d{1,2})?)(?:\\.\\d{2})?\\s?([kK])?`, 'g');
const num = (s, k) => Number(s.replace(/,/g, '')) * (k ? 1000 : 1);
export function payRanges(text) {
  const t = String(text ?? '');
  const out = [];
  for (const m of t.matchAll(RANGE)) {
    let lo = num(m[1], m[2] || (!m[1].includes(',') && m[4])), hi = num(m[3], m[4]);
    const around = t.slice(Math.max(0, m.index - 140), m.index + m[0].length + 170);
    const after = t.slice(m.index + m[0].length, m.index + m[0].length + 30);
    const hourly = hi < 400 && lo >= 12 && (/\b(?:hour|hourly|hr|\/h)\b/i.test(after) || /\b(?:hour|hourly|\/hr)\b/i.test(around));
    if (hourly) { lo *= 2080; hi *= 2080; }
    else if (hi >= 400 && hi < 20_000 && (/\b(?:month|mo)\b/i.test(after) || /\bmonthly\b/i.test(t.slice(Math.max(0, m.index - 40), m.index)))) { lo *= 12; hi *= 12; }
    if (!(lo >= 12_000 && hi >= 15_000 && (lo >= 25_000 || /month/i.test(around)) && hi >= lo && hi <= 900_000)) continue;
    if (/\b(?:revenue|funding|raised|series [a-f]|arr\b|valuation|budget of|assets|savings|stipend|allowance|401|bonus of|portfolio|deal size|customers? with|contract value|reimburse)/i.test(t.slice(Math.max(0, m.index - 60), m.index + m[0].length + 25))) continue;
    out.push({ lo, hi, hourly, ote: /\b(?:ote|on[- ]target|total (?:target )?(?:cash|earnings|compensation))\b/i.test(around) && !/\bbase\b/i.test(t.slice(Math.max(0, m.index - 60), m.index)), near: around });
  }
  return out;
}
// The range that applies here: one that names Virginia or DC, else the lowest one.
export function payHere(text) {
  let all = payRanges(text);
  if (!all.length) {
    // "The wage is $23.55 per hour", "Salary: $49,000".
    const m = /\b(?:salary|wage|pay(?: rate| range)?|compensation|hourly rate|hiring range|starting (?:at|pay|rate))\b[^.\n$]{0,60}\$\s?(\d{1,3}(?:,\d{3})+|\d{2,3}(?:\.\d{1,2})?)\s?([kK])?(?=([^\n]{0,30}))/i.exec(text ?? '');
    let v = m ? num(m[1], m[2]) : 0;
    const hourly = v >= 12 && v < 400 && /\b(?:hour|hourly|hr)\b/i.test(m[0] + m[3]);
    if (hourly) v *= 2080;
    if (v >= 25_000 && v <= 400_000 && !/\b(?:bonus|ote|commission|on[- ]target|up to|equity|stipend|budget)\b/i.test(m[0] + m[3])) all = [{ lo: v, hi: v, hourly, ote: false, near: m[0] }];
  }
  if (!all.length && String(text ?? '').length < 200) {
    // The pay field of a board may hold one amount only: "$300K".
    const one = /\$\s?(\d{1,3}(?:,\d{3})+|\d{2,3}(?:\.\d)?)\s?([kK])?/.exec(text ?? '');
    const v = one ? num(one[1], one[2]) : 0;
    if (v >= 25_000 && v <= 900_000) all = [{ lo: v, hi: v, hourly: false, ote: false, near: text }];
  }
  if (!all.length) return null;
  const base = all.filter((r) => !r.ote);
  const pool = base.length ? base : all;
  const local = pool.filter((r) => /\b(?:virginia|, VA\b|washington,? d\.?c|dc metro|d\.c\.|all other|other (?:us )?locations|rest of (?:the )?us|tier [23]|zone [23bc])\b/i.test(r.near));
  const set = local.length ? local : pool;
  return set.reduce((a, b) => (b.hi < a.hi ? b : a));
}

// ── Years ───────────────────────────────────────────────────────────

const OWN_YEARS = /\b(?:we|we've|our|us|company|firm|founded|built on|team of|combined|serving|in business)\b[^.\n]{0,70}\d+\s*\+?\s*years?|\d+\s*\+?\s*years?[^.\n]{0,30}\b(?:serving|servicing|helping|delivering|in business)\b/i;
// The number of years a posting requires, from career-ops' reader (jd-years.mjs).
// That reader calls "6+ years of data work, ideally on BigQuery" preferred. There the years
// are required and only the detail after the comma is a wish, so this counts them.
export function yearsNeeded(parsed) {
  if (!parsed) return null;
  if (parsed.min !== null && parsed.min !== undefined) {
    // "8+ years of analysis, 3+ years of healthcare" asks for 8. "Built on over 20 years of experience" is about the employer.
    const all = (parsed.mentions ?? []).filter((m) => m.kind === 'required' && m.scope === 'overall' && !m.degreeAlt && m.floor <= 15 && !OWN_YEARS.test(m.quote)).map((m) => m.floor);
    return { min: Math.max(parsed.min, ...all), display: String(parsed.display) };
  }
  const asked = (parsed.mentions ?? []).filter((m) => m.kind === 'preferred' && m.floor
    && /\d\s*\+?\s*years?\b[^.]*?(?:[,;]\s*(?:and\s+|but\s+)?|\s)(?:ideally|preferably)\b/i.test(m.quote)
    && !/\b(?:preferred|preferably|ideally|nice to have|bonus|plus)\b[^.]{0,60}\d\s*\+?\s*years?\b/i.test(m.quote));
  if (!asked.length) return null;
  const min = Math.min(...asked.map((m) => m.floor));
  return { min, display: `${min}+` };
}

// "3 years in anti-money laundering", "2 years of eyecare experience": a field cv.md does not cover.
const FIELD_WORDS = any([
  'health ?care', 'clinical', 'medical', 'patients?', 'pay[oe]rs?', 'hospitals?', 'nursing', 'pharma[a-z]*', 'eye ?care', 'dental', 'veterinary', 'aba', 'behaviou?ral', 'claims', 'cpt', 'icd', 'revenue cycle', 'rcm', 'epic', 'ehr', 'emr', 'hl7', 'biotech', 'laborator(?:y|ies)', 'life sciences?', 'gxp', 'medical devices?',
  'insurance', 'underwriting', 'mortgage', 'lending', 'loans?', 'banks?', 'banking', 'credit unions?', 'brokerage', 'broker-dealer', 'ria', 'custodians?', 'investments?', 'securities', 'wealth', 'retirement plans?', '401\\(?k\\)?', 'aml', 'bsa', 'kyc', 'kyb', 'ofac', 'financial crimes?', 'sanctions', 'accounting', 'accounts (?:payable|receivable)', 'tax', 'audit(?:ing)?', 'actuarial',
  'grc', 'security operations', 'security compliance', 'incident response', 'forensics?', 'penetration', 'threat', 'appsec', 'application security', 'offensive security', 'hris', 'hcm', 'human resources', 'hr', 'benefits administration', 'leave management', 'payroll', 'recruit(?:ing|ment)', 'talent acquisition',
  'construction', 'home ?building', 'real estate', 'land development', 'electrical', 'power', 'solar', 'clean energy', 'energy', 'utilit(?:y|ies)', 'oil', 'mechanical', 'plc', 'scada', 'controls? engineering', 'fleet', 'aviation', 'aerospace', 'automotive', 'maritime', 'freight', 'food', 'retail', 'apparel', 'buying', 'category management', 'merchandising', 'hospitality', 'travel', 'e-?commerce merchant',
  'agency', 'influencer', 'affiliate', 'paid media', 'advertising', 'ad campaigns', 'copywriting', 'instructional design', 'grant', 'fundraising', 'procurement code', 'law firm', 'legal (?:industry|field|operations|department)', 'government contracting', 'dod', 'change management', 'intelligence community', 'osint',
  'leading people', 'managing people', 'people leaders?', 'people management', 'managing (?:a )?teams?', 'acumatica', 'netsuite', 'sap', 'oracle', 'dynamics', 'd365', 'deltek', 'workday', 'servicenow', 'drupal', 'sharepoint', 'salesforce', 'jira administration', 'msp',
]);
const OR_WIDER = /\bor (?:in )?(?:an? )?(?:other )?(?:closely )?(?:related|similar|comparable|equivalent|relevant|adjacent)\b|\bor (?:it|data|technical|customer|analytics|software|operations?|implementation)\b/i;
// The same for titles. Data and analytics jobs in such a field stay in.
const SPECIAL_TITLE = /^(?!.*\b(?:data (?:analyst|engineer|scientist)|analytics|marketing[a-z ]* analyst)\b).*\b(health ?care|clinical|clinic|medical|patient|pay[oe]r|rcm|aml|bsa|kyc|kyb|financial crimes?|compliance|investments?|loan|lending|mortgage|insurance|claims|benefits|hris|hcm|payroll|accounts (?:payable|receivable)|billing|audit|grc|fedramp|forensics?|dfir|threat|incident response|security|cybersecurity|permit|power|energy|utility|fleet|aviation|food|marketing|media|agency|influencer|scada|plc|netsuite|dynamics|d365|acumatica|deltek|oracle|sap|servicenow|drupal|sharepoint|scheduling|legal|education|retirement|wealth)\b/i;
export function specialField(parsed) {
  for (const m of parsed?.mentions ?? []) {
    if (m.kind !== 'required' || OWN_YEARS.test(m.quote) || OR_WIDER.test(m.quote)) continue;
    const w = FIELD_WORDS.exec(m.quote);
    if (w) return w[0].replace(/^[^a-z0-9]+|[^a-z0-9)]+$/gi, '').toLowerCase();
  }
  return null;
}

// "We are looking for a Senior Data Engineer", under a title without that word.
const SENIOR_TEXT = /\b(?:seeking|looking for|hiring|searching for|in search of)\b(?:(?!\b(?:to|who|with|for|under)\b)[^.\n]){0,45}\b(?:Senior|Sr\.?|Principal) [A-Z][a-z]+/;
// "Salesforce certifications are mandatory", "must hold a valid certification".
const CERT_NEEDED = /\b[A-Z][\w+.-]*(?: (?:or|and|[A-Z(][\w+.)-]*)){0,4} (?:vendor )?[Cc]ertifications?\b(?:(?!\b(?:not|or|preferred|plus|within)\b)[^.\n]){0,30}\b(?:[Rr]equired|REQUIRED|[Mm]andatory)\b|\b(?:[Mm]ust (?:have|hold|be|possess)|[Rr]equire[ds]?:?)\b(?:(?!\b(?:not|or|preferred|plus|within)\b)[^.\n]){0,40}\b[Cc]ertif(?:ied|ication)\b/;

// ── Travel, tests, contract, quota ──────────────────────────────────

export function travelPercent(text) {
  let max = null;
  text = String(text ?? '').replace(/\b(e)\.g\.|\b(i)\.e\./gi, '').replace(/\b100\s?%\s*(?=remote|virtual|work from home|employer|company|paid)/gi, '');
  for (const m of text.matchAll(/\btravel\w*[^.\n%]{0,110}?(\d{1,3})\s?%|(\d{1,3})\s?(?:%\s?)?(?:-|–|to)\s?(\d{1,3})\s?%[^.\n]{0,40}\btravel|(\d{1,3})\s?%[^.\n]{0,40}\btravel/gi)) {
    const n = Number(m[3] ?? m[1] ?? m[4]);
    const more = /^\s?(?:-|–|to)\s?(\d{1,3})\s?%/.exec(text.slice(m.index + m[0].length));
    const v = more ? Number(more[1]) : n;
    if (v <= 100 && (max === null || v > max)) max = v;
  }
  return max;
}
const CODING_TEST = /\b(?:leetcode|hackerrank|codesignal|coderpad|codility|coding (?:test|challenge|assessment|interview|screen|exercise)|live coding|pair[- ]programming (?:interview|exercise|session)|algorithm(?:s|ic)? interview)\b/i;
const CONTRACT = /\b(?:contract(?:or)? (?:role|position|opportunity|to hire)|(?:\d+|six|twelve|three)[- ](?:month|day) (?:contract|assignment|engagement)|temporary (?:role|position|assignment)|\(temporary\)|\(contract\)|contract[- ]to[- ]hire|w2 contract|1099|fixed[- ]term|part[- ]time)\b/i;
const FACILITIES = ['generators?', 'ups(?= |,|\\))', 'chillers?', 'hvac', 'switchgear', 'crah|crac', 'breakers?', 'arc flash', 'preventive maintenance', 'mechanical', 'electrical', 'plumbing', 'boilers?'].map((w) => new RegExp(`\\b(?:${w})\\b`, 'i'));
const BUILDER = /\b(?:construction|builders?|contracting|homes)\b/i;
const QUOTA = /\b(?:carry(?:ing)? (?:a )?(?:sales )?quota|quota[- ]carrying|quota attainment|(?:meet|exceed)[^.\n]{0,20}(?:sales )?quota)\b/i;
const COMMISSION = /\b(?:commission[- ]only|100% commission|(?:obtain|get|hold|earn|secure)[^.\n]{0,60}\b(?:life|health)\b[^.\n]{0,30}\binsurance licen[cs]e|(?:life|health)(?: and (?:life|health))? insurance licen[cs]e)\b/i;
export const CLOSED = /\b(?:no longer accepting applications|this (?:job|position|role|posting) (?:is|has been) (?:closed|filled|no longer)|position (?:has been )?filled|job (?:is )?closed|not currently hiring for this)\b/i;

// ── Tools named in the posting and in the CV ────────────────────────

const TOOLS = ['python', 'sql', 'java', 'javascript', 'typescript', 'node\\.?js', 'react', 'angular', 'vue', 'go(?:lang)?(?= |,)', 'rust', 'c\\+\\+', 'c#', '\\.net', 'scala', 'ruby', 'php', 'perl', 'bash', 'powershell', 'r(?=,| or | and python)', 'sas', 'matlab', 'elixir', 'kotlin', 'swift',
  'aws', 'azure', 'gcp|google cloud', 'kubernetes|k8s', 'docker', 'helm', 'terraform', 'ansible', 'jenkins', 'github actions', 'gitlab ci', 'argo ?cd', 'linux', 'windows server', 'active directory', 'okta', 'vmware', 'tcp/ip', 'bgp', 'dns', 'load balanc\\w+', 'prometheus', 'grafana', 'datadog', 'splunk', 'elasticsearch|elk', 'opentelemetry', 'new relic', 'pagerduty', 'servicenow', 'jira', 'zendesk', 'salesforce', 'hubspot', 'gainsight', 'intercom', 'netsuite', 'sap', 'oracle', 'workday', 'power automate', 'zapier', 'n8n', 'airtable', 'retool',
  'spark|pyspark', 'databricks', 'snowflake', 'bigquery', 'redshift', 'synapse', 'dbt', 'airflow', 'dagster', 'kafka', 'flink', 'hadoop', 'hive', 'fivetran', 'airbyte', 'informatica', 'ssis', 'sql server', 'postgres(?:ql)?', 'mysql', 'mongodb', 'redis', 'cassandra', 'dynamodb', 'great expectations', 'tableau', 'power bi', 'looker', 'excel', 'alteryx', 'qlik', 'metabase', 'pandas', 'numpy', 'scikit-learn', 'pytorch', 'tensorflow', 'langchain', 'langgraph', 'llms?', 'rag', 'mcp', 'openai', 'claude', 'anthropic', 'fine-?tuning', 'fastapi', 'flask', 'django', 'graphql', 'rest(?:ful)? apis?|apis', 'webhooks?', 'oauth', 'saml|sso', 'procore', 'primavera', 'ms project', 'autocad', 'revit', 'cisco', 'juniper', 'anaplan', 'coupa', 'ariba'];
const toolRes = TOOLS.map((t) => [t.split('|')[0].replace(/\\\\?/g, '').replace(/\(.*?\)|\?/g, ''), new RegExp(`(?:^|[^a-z0-9+#])(?:${t})(?:$|[^a-z0-9+#])`, 'i')]);
const SQL_OR_PYTHON = /\b(?:sql|python)\b/i;
export const toolsIn = (text) => new Set(toolRes.filter(([, re]) => re.test(text)).map(([name]) => name));

// ── The check ───────────────────────────────────────────────────────

const usd = (n) => `$${Math.round(n / 1000)}K`;

/**
 * @param {{ title: string, company?: string, location?: string, text?: string, pay?: string }} job  pay = the board's own pay field, if it has one
 * @param {{ years?: { min: number|null, display: string, confident?: boolean } | null, cvTools?: Set<string> | null }} [extra]
 */
export function checkJob(job, extra = {}) {
  const title = String(job.title ?? '').replace(/[_✓★●•]+/g, ' ').replace(/\s+/g, ' ').trim();
  const text = String(job.text ?? '');
  const stops = [];
  const notes = [];
  const cvNotes = [];
  const facts = {};
  let score = 0;
  const steps = [];
  const step = (name, note) => { score += STEPS[name]; steps.push(name); if (note) notes.push(note); };

  // Level
  const mixed = LEVEL_MIXED.test(title);
  const senior = !mixed && onlySenior(title);
  if (mixed) notes.push('mixed level title, ask');
  else if (senior) {
    const asked = text ? yearsNeeded(extra.years) : null;
    if (asked && asked.min <= LIMITS.seniorYears) notes.push('Senior title, but few years asked');
    else if (text) stops.push(asked ? 'level: senior' : 'level: senior, years not stated');
  }
  else if (LEVEL_OUT.test(title)) stops.push(`level: ${LEVEL_OUT.exec(title)[1]}`);
  else if (LEAD.test(title)) stops.push('level: lead');
  else if (LEVEL_NUMBER.test(title)) stops.push(`level: ${LEVEL_NUMBER.exec(title)[0]}`);
  else if (MANAGER_FIRST.test(title)) stops.push('level: manager of people');
  // Employer, field, language
  if (UNNAMED_EMPLOYER.test(job.company ?? '')) stops.push('employer not named');
  if (INSURANCE_SALES.test(job.company ?? '')) stops.push('insurance sales');
  if (GIG.test(title)) stops.push('paid by the task, for AI training');
  if (BOOKING.test(title)) stops.push('field: travel booking');
  if (NO_OPENING.test(title) || NO_OPENING_TEXT.test(text)) stops.push('no open job behind it');
  if (notEnglish(text)) stops.push('language: the posting is not in English');
  else if (LANGUAGE_TITLE.test(title)) stops.push(`language: ${LANGUAGE_TITLE.exec(title)[0]}`);
  else if (LANGUAGE_NEEDED.test(text)) stops.push('another language required');
  // Title group
  const core = CORE.test(title), near = NEAR.test(title);
  const other = OTHER_FIELD.exec(title);
  const head = title.split(/\s*(?:,|\s[-–|:]\s|\()/)[0];
  const customers = other && !OTHER_FIELD.test(head) && /\b(?:customer|client|support|solutions?|onboarding|implementation|account)\b/i.test(head);
  if (customers) notes.push(`customers in ${other[0].trim().toLowerCase().replace(/^[^a-z0-9.]+|[^a-z0-9]+$/g, '')}`);
  const otherOk = customers || other && ((core && /content|patient|clinical|audit|mobile|property|real estate|workday|event/i.test(other[0])) || (/construction/i.test(other[0]) && /\b(?:controls?|schedul(?:er|ing)|analyst|coordinator)\b/i.test(title)));
  if (other && !otherOk) stops.push(`field: ${other[0].trim().replace(/^[^a-z0-9.]+|[^a-z0-9]+$/gi, '')}`);
  facts.group = MODEL.test(title) ? 'model' : core ? 'core' : CODE.test(title) ? 'code' : PROJECT.test(title) && !/technical/i.test(title) ? 'project' : near ? 'near' : BROAD.test(title) ? 'broad' : 'far';
  step(facts.group);
  if (facts.group === 'far') notes.push('title outside the target roles');
  const fieldTitle = SPECIAL_TITLE.exec(title);
  if (fieldTitle) step('specialTitle', `field: ${fieldTitle[1].toLowerCase()}`);
  if (SQL_OR_PYTHON.test(text)) step('sqlOrPython');
  if (MANAGER.test(title) && !OWN_WORK_MANAGER.test(title)) step('manager', 'manager title, may lead people');
  if (ENTRY.test(title)) step('entryLevel', 'entry level');
  const titleTools = extra.cvTools ? [...toolsIn(title)].filter((t) => !extra.cvTools.has(t)) : [];
  if (titleTools.length) { step('titleTool'); cvNotes.push(`title names ${titleTools.slice(0, 2).join(', ')}`); }
  if (/\b(?:iii|3)\b/i.test(title) && !mixed) step('levelThree', 'level III');
  if (!mixed && !senior && SENIOR_TEXT.test(text)) step('seniorText', 'the text looks for a senior, ask');
  if (CERT_NEEDED.test(text)) step('certNeeded', 'a certification is required');
  // Place
  const place = checkPlace({ title, location: job.location, text });
  facts.place = place.why;
  if (place.ok === false) stops.push(`place: ${place.why}`);
  else if (place.ok === null) step(place.days ? 'officeDays' : place.office ? 'officeElsewhere' : 'remoteUnclear', place.why);
  // Pay
  const pay = payHere(job.pay) ?? payHere(text);
  if (pay) {
    const amounts = [...new Set([pay.lo, pay.hi].map((v) => (pay.hourly ? `$${Math.round(v / 2080)}` : usd(v))))].join('-');
    facts.pay = `${amounts}${pay.hourly ? ' an hour' : pay.ote ? ' with commission' : ''}`;
    const mid = (pay.lo + pay.hi) / 2;
    if (mid > LIMITS.payCeilingMidpoint * (pay.ote ? 1.15 : 1)) {
      if (pay.lo > LIMITS.payWideLow) stops.push(`pay: ${facts.pay}`);
      else notes.push('wide pay range, check the level');
    }
    else if (pay.hi < LIMITS.payFloor) step('lowPay', `pay tops out at ${pay.hourly ? facts.pay : usd(pay.hi)}`);
    else if (pay.lo <= 125_000) step('payInTarget');
  } else if (PAYS_LESS.test(title)) step('titlePaysLess', 'jobs with this title often pay under $80K');
  // Years
  const years = yearsNeeded(extra.years);
  if (years) {
    facts.years = years.display;
    if (years.min >= LIMITS.yearsStop) stops.push(`years: ${years.display}`);
    else if (years.min >= 6) step('years6', `${years.display} years`);
    else if (years.min >= 5) step('years5', `${years.display} years`);
    else if (years.min <= 2) step('years0to2');
  }
  const special = specialField(extra.years);
  if (special) step('specialField', `years in ${special} required`);
  // Travel and the rest
  const travel = travelPercent(text);
  if (travel !== null) {
    facts.travel = `${travel}%`;
    if (travel > LIMITS.travelMax) stops.push(`travel ${travel}%`);
    else if (travel >= 15) notes.push(`travel ${travel}%`);
  }
  if (CODING_TEST.test(text)) step('codingTest', 'coding test');
  if (/\bcontract(?:or)?\b\s*(?:$|[),-])/i.test(title) || CONTRACT.test(title) || CONTRACT.test(text.slice(0, 2500))) step('contract', 'contract or temporary');
  if (QUOTA.test(text)) step('quota', 'sales quota');
  if (/technician|operat|facilit|critical/i.test(title) && FACILITIES.filter((r) => r.test(text)).length >= 4) step('facilities', 'building equipment work');
  if (facts.group === 'project' && BUILDER.test(job.company ?? '')) step('facilities', 'employer is a builder');
  if (/\bpart[- ]?time\b(?!\s*(?:\/|or)\s*full)/i.test(`${title} ${job.location ?? ''}`)) stops.push('part-time');
  if (/\bvolunteer\b/i.test(title) || UNPAID.test(text)) stops.push('unpaid');
  if (COMMISSION.test(text)) stops.push('commission only');
  if (CLOSED.test(text)) stops.push('closed');
  if (extra.cvTools && text) {
    const asked = toolsIn(text);
    const have = [...asked].filter((t) => extra.cvTools.has(t));
    if (asked.size) cvNotes.push(`tools ${have.length} of ${asked.size}`);
  }
  if (text && toolsIn(text).size < 4) step('toolsNone');
  score = Math.round(Math.max(1, Math.min(5, score)) * 10) / 10;
  let verdict = stops.length ? 'skip' : score >= LIMITS.readFrom ? 'read' : score >= LIMITS.maybeFrom ? 'maybe' : 'skip';
  if (verdict === 'read' && pay && pay.hi < LIMITS.payFloor) verdict = 'maybe';
  const known = [facts.pay ?? 'pay not posted', facts.years ? `${facts.years} years` : null, facts.place].filter(Boolean).join(', ');
  const more = [...new Set(notes)].filter((n) => !known.includes(n)).join('; ');
  const line = stops.length ? `skip: ${stops.join('; ')}` : `${verdict} ${score.toFixed(1)}: ${known}${more ? ` (${more})` : ''}`;
  return { verdict, score, line, stops, notes, cvNotes, facts, steps };
}
