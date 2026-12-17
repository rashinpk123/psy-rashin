  (function () {
    if (document.getElementById("faq-list")) return;
    var d = document.createElement("div"); d.id = "faq-source"; d.hidden = true;
    d.innerHTML = "<div class=\"faq-list\" id=\"faq-list\">\n        <details class=\"faq-item\"><summary>Is online counselling as effective as face-to-face counselling?</summary><div class=\"faq-a\"><p>Yes. Online counselling can be an effective way to receive psychological support for many common emotional and mental health concerns.</p></div></details>\n        <details class=\"faq-item\"><summary>What if I am unsure whether I need counselling?</summary><div class=\"faq-a\"><p>You don't have to be completely sure before reaching out. If something has been troubling you or affecting your everyday life, <a href=\"https://wa.me/918547168957?text=I%20would%20like%20to%20book%20an%20appointment\" target=\"_blank\" rel=\"noopener\">an initial conversation</a> can help you explore whether counselling might be useful.</p></div></details>\n        <details class=\"faq-item\"><summary>Do I need to have a mental health diagnosis to attend counselling?</summary><div class=\"faq-a\"><p>Not at all. You don't need a diagnosis or a specific problem to seek counselling. You can reach out whenever you feel overwhelmed, emotionally distressed or simply want to understand yourself better.</p></div></details>\n        <details class=\"faq-item\"><summary>What concerns can I seek counselling for?</summary><div class=\"faq-a\"><p>You can seek support for <a href=\"/services\">various concerns</a>, including anxiety, depression, stress, panic, social anxiety, relationship difficulties, low self-esteem, anger, sleep difficulties and academic concerns.</p></div></details>\n        <details class=\"faq-item\"><summary>What therapeutic approach do you follow?</summary><div class=\"faq-a\"><p><a href=\"/about\">My primary approach</a> is Cognitive Behavioural Therapy (CBT), integrated with mindfulness techniques. It focuses on understanding the relationship between thoughts, emotions and behaviours and developing practical ways to manage difficulties.</p></div></details>\n        <details class=\"faq-item\"><summary>Are counselling sessions conducted online or offline?</summary><div class=\"faq-a\"><p><a href=\"/fees\">Sessions are available both online and in person.</a> Online sessions are held through Google Meet, and you can attend from a comfortable and private space with a stable internet connection. In-person sessions are held in Nilambur, Malappuram. Please message on WhatsApp to confirm availability.</p></div></details>\n        <details class=\"faq-item\"><summary>How long does each counselling session last?</summary><div class=\"faq-a\"><p>Each individual counselling session lasts <a href=\"/fees\">approximately 50 minutes</a>. A couple session lasts <a href=\"/fees\">approximately 90 minutes</a>.</p></div></details>\n        <details class=\"faq-item\"><summary>What language can I use during counselling?</summary><div class=\"faq-a\"><p>Sessions are available in English or Malayalam, allowing you to communicate in a language in which you feel comfortable.</p></div></details>\n        <details class=\"faq-item\"><summary>How much does a counselling session cost?</summary><div class=\"faq-a\"><p>An individual 50-minute session costs <a href=\"/fees\">₹700</a>, and a 90-minute couple session costs <a href=\"/fees\">₹1200</a>. A sliding-scale fee is also available for individuals experiencing genuine financial difficulties. You can <a href=\"/contact\">contact me</a> to discuss this.</p></div></details>\n        <details class=\"faq-item\"><summary>How can I book an appointment?</summary><div class=\"faq-a\"><p>Booking is simple. <a href=\"https://wa.me/918547168957?text=I%20would%20like%20to%20book%20an%20appointment\" target=\"_blank\" rel=\"noopener\">Send a message through WhatsApp</a> to discuss your concerns, check availability and schedule a suitable appointment.</p></div></details>\n        <details class=\"faq-item\"><summary>Will my conversations remain confidential?</summary><div class=\"faq-a\"><p>Yes. Your privacy is respected, and information shared during counselling is handled confidentially in accordance with professional ethical guidelines. Applicable safety and legal exceptions to confidentiality will be explained.</p></div></details>\n      </div>";
    document.body.appendChild(d);
  })();
(function () {
    var btn = document.getElementById("ask-btn"), panel = document.getElementById("ask-panel");
    if (!btn || !panel) return;
    var input = document.getElementById("ask-q"), thread = document.getElementById("ask-thread");
    var SYN = {
      effective: "effective effectiveness works work working helpful results result proven evidence compare comparison equal better same",
      unsure: "unsure sure uncertain doubt confused ready need needed necessary whether",
      diagnosis: "diagnosis diagnosed diagnose disorder condition label illness psychiatrist psychiatric",
      concerns: "concerns concern issues issue problems problem anxiety anxious depression depressed stress stressed panic social relationship relationships esteem confidence anger angry sleep insomnia academic exam exams study studies topics help ocd trauma grief",
      approach: "approach therapy therapies cbt cognitive behavioural behavioral mindfulness method methods technique techniques style treatment psychotherapy",
      online: "online offline video call zoom meet google home location place clinic office visit physically person inperson remote internet link",
      duration: "long duration minutes minute hour hours length samayam couple couples husband wife spouse partner marriage married",
      language: "language languages malayalam malayali english speak speaking bhasha hindi tamil",
      cost: "cost costs fee fees price prices pricing charge charges rate rates amount pay paying payment payments rupees rupee rs inr money much afford affordable cheap expensive costly discount concession sliding scale gpay upi ethra kaash kaasu paisa vila couple couples husband wife spouse partner marriage married",
      book: "book booking booked appointment appointments schedule scheduling reserve reservation slot slots availability available vacancy timing timings whatsapp register enroll join start begin",
      privacy: "confidential confidentiality privacy private secret secrets safe safety data record recorded sharing leak rahasyam"
    };
    var ORDER = ["effective", "unsure", "diagnosis", "concerns", "approach", "online", "duration", "language", "cost", "book", "privacy"];
    var KEYS = ORDER.map(function (c) { return SYN[c]; });
    var STOP = "a an the is are am do does did i me my you your we can could would should how what when where which who will to of in on for it be as at or and with about this that there any have has get session sessions counselling counseling".split(" ");
    var EXTRA = "hello hi hey good morning afternoon evening night thanks thank welcome bye namaste namaskaram suicide suicidal kill myself hurt harm die death dying hopeless severe unbearable breakdown crisis emergency lonely worthless sad worried tired scared afraid upset overwhelmed psychologist counsellor psychiatrist rashin session sessions appointment counselling please".split(" ");
    var SLANG = { u: "you", ur: "your", r: "are", y: "why", wat: "what", wht: "what", hw: "how", abt: "about", plz: "please", pls: "please", thx: "thanks", thnx: "thanks", thnks: "thanks", tnx: "thanks", thanku: "thanks", gud: "good", gm: "good morning", gn: "good night", dnt: "dont", cn: "can", bcz: "because", wanna: "want to" };
    var items = Array.prototype.map.call(document.querySelectorAll("#faq-list .faq-item"), function (d, i) {
      var q = d.querySelector("summary").textContent.trim(), a = d.querySelector(".faq-a p");
      return { q: q, html: a.innerHTML, qw: q.toLowerCase(), aw: a.textContent.toLowerCase(), k: (KEYS[i] || "").split(" ") };
    });
    var DICT = "nilambur malappuram kerala aano aanu ability able about above absolute absolutely abuse academic academy accept accepted access accident according account accounts accurate accused achieve achieved acid across acting action actions active activities activity actor actress acts actual actually adam added adding addition additional address administration administrative admit admitted adopted adult adults advance advanced advantage adventure advertising advice affairs affect affected afford afraid africa african after afternoon afterwards again against aged agencies agency agent agents ages agree agreed agreement ahead aircraft airport alan album alcohol alex alive alle allow allowed allowing allows almost alone along alongside already alright also alternative although always amazing amazon america american americans among amount amounts analysis ancient andrew android andy angel angeles anger angry animal animals anniversary announced annual another answer answers anthony anti anxiety anybody anymore anyone anything anyway anywhere apart apartment apparently appeal appear appearance appeared appears apple application applications applied apply appointed appointment appreciate approach appropriate approval approved approximately april architecture area areas argue argument armed arms army around arrest arrested arrival arrived arthur article articles artist artists arts asia asian aside asked asking asks aspect aspects assault assembly assessment assets assist assistance assistant associated association assume athu atmosphere attached attack attacked attacks attempt attempted attempts attend attended attention attitude attorney attractive audience audio august australia australian author authorities authority authors auto automatically available avenue average avoid award awards aware awareness away awesome awful babies baby back background badly bags balance ball balls band bank banks banned barely bars base baseball based basic basically basis basketball bath bathroom battery battle beach bear beat beating beautiful beauty became because become becomes becoming bedroom been beer before began begin beginning begins behalf behavior behavioral behavioural behind being belief believe believed believes bell below belt benefit benefits besides best better between beyond bhasha bible bigger biggest bike bill billion bills bird birds birth birthday bitch black blame blind block blocks blog blood blow blue board boat bodies body bomb bond bone bonus book books boost border boring born boss boston both bottle bottom bought bound bowl boyfriend boys brain branch brand brazil bread break breakfast breaking breaks breath brian bridge brief bright brilliant bring bringing brings britain british broad broke broken brother brothers brought brown budget build building buildings built bullshit bunch bureau burn burning bush business businesses busy button buying cabinet cable cake calicut california call called calling calls calm came camera camp campaign campus canada canadian cancer candidate candidates cannot capable capacity capital captain capture captured carbon card cards care career careful carefully carolina carried carry carrying cars case cases cash cast castle catch category catholic cats caught cause caused causes causing celebrate cell cells cent center centers central centre century ceremony certain certainly chain chair chairman challenge challenges chamber champion champions championship chance chances change changed changes changing channel chapter character characters charge charged charges charity charles charlie chart chase chat cheap check checked checking cheese chemical chest cheyyam cheyyan chicago chicken chief child childhood children china chinese chocolate choice choices choose chose chosen chris christ christian christmas church circle circuit circumstances cities citizens city civil claim claimed claims class classes classic clean clear clearly click client clients climate clinical clinton clock close closed closely closer closing clothes clothing cloud club clubs coach coal coast code coffee cognitive cold collected collection college colonel color colorado colors colour combat combination combined come comedy comes comfort comfortable comic coming command commander comment comments commercial commission commissioner commitment committed committee common communication communications communities community companies company compare compared comparison competition competitive complete completed completely complex complicated components computer concept concern concerned concerns concert concrete condition conditions conduct conducted conference confidence confident confirmed conflict confused congress connected connection consequences conservative consider considered considering consistent constant constantly constitution construction consumer contact contain contained containing contains contemporary content contest context continue continued continues continuing contract contrast control controlled controls convention conversation cook cooking cool copies cops copy core corner corporate corporation correct cost costs could council counseling counselling counsellor count counter countries country county couple course courses court courts cousin cover coverage covered covering covers crack crash crazy cream create created creating creation creative credit crew crime crimes criminal crisis critical criticism cross crowd crown crying cultural culture curious current currently custom customer customers cute cuts cutting cycle daily dallas damage damn dance dancing danger dangerous daniel dark data date dates dating daughter dave david davis days dead deal dealing deals dear death deaths debate debt debut decade decades december decide decided decision decisions deck declared dedicated deep deeply defeat defence defend defense defined definitely definition degree degrees deliver delivered delivery demand demands democracy democratic democrats denied department depending depends depression depth deputy describe described description deserve design designed designer desire desk despite destroy destroyed detail detailed details determine determined develop developed developing development device devices diamond dick died dies diet difference differences different difficult digital dinner direct directed direction directly director directors dirty disappointed discovered discovery discuss discussed discussion disease display distance distribution district divided division doctor doctors document documents does dogs doing dollar dollars domestic donald done dont door doors double doubt down download draft dragon drama dramatic draw drawing drawn dream dreams dress dressed drew drink drinking drinks drive driven driver drivers driving drop dropped drug drugs drunk dude duke dumb during dust dutch duty dying each earlier early earn earned earth easier easily east eastern easy eating economic economics economy edge edition editor education educational edward effect effective effectively effects efficient effort efforts eggs egypt eight either elected election elections electric electrical electricity electronic element elements elizabeth else elsewhere email emergency emotional empire employed employee employees employment empty encourage ended ending ends enemy energy enforcement engaged engane engine engineer engineering engineers england english enjoy enjoyed enjoying enough ensure enter entered entering entertainment entha enthu entire entirely entitled entry environment environmental episode episodes equal equipment equivalent eric error escape especially essential essentially establish established establishment estate estimated ethra europe european even evening event events eventually ever every everybody everyday everyone everything everywhere evide evidence evil evolution exact exactly example examples excellent except exchange excited exciting exclusive excuse executive exercise exist existence existing exists expansion expect expectations expected expecting expensive experience experienced experiences expert experts explain explained explains explanation exposed exposure express expressed expression extended extension extensive extent external extra extreme extremely eyes face facebook faced faces facilities facility facing fact factor factors factory facts fail failed failure fair fairly faith fake fall falling falls false familiar families family famous fans fantastic fantasy farm farmers fashion fast faster father fault favor favorite favourite fear feature featured features featuring february federal feed feel feeling feelings feels fees feet fell fellow felt female festival fiction field fields fifth fight fighting figure figures file filed files fill filled film films final finally finals finance financial find finding finds fine finger fingers finish finished fire fired firm first fish fishing five fixed flag flash flat flight floor florida flow flower flowers flying focus focused folks follow followed following follows food foods foot football force forced forces ford foreign forest forever forget forgot form formal format formation formed former forms formula fort forward fought found foundation founded founder four fourth frame france francisco frank free freedom french frequently fresh friday friend friendly friends from front fruit fuck fucked fucking fuel full fully function functions fund funding funds funny further future gain gained gallery game games gang garden gate gave gear gender general generally generation george georgia german germany gets getting ghost giant gift girl girlfriend girls give given gives giving glad glass global gmail goal goals goes going gold golden golf gone gonna good goods google gotta gotten government governments governor grab grace grade graduate grand grant granted gray great greater greatest greek green grew grey gross ground grounds group groups grow growing grown growth guarantee guard guess guest guests guide guilty guitar guns guys haha hair half hall hand handed handle hands hang hanging happen happened happening happens happiness happy hard harder hardly harm harris harry hate have having head headed heading heads health healthcare healthy hear heard hearing heart hearts heat heaven heavily heavy height held hell hello help helped helpful helping helps henry here hero herself hidden hide high higher highest highly highway hill hills himself hired historic historical history hits hitting hockey hold holding holds hole holiday hollywood holy home homes honest honestly hong honor hope hopefully hoping horrible horror horse horses hospital host hotel hour hours house household houses housing houston howard however http https huge human humans hundred hundreds hungry hunt hunting hurt husband idea ideal ideas identified identify identity ignore illa illegal illinois illness image images imagine immediate immediately immigration impact importance important impossible impressive improve improved improvement inch incident include included includes including income increase increased increases increasing incredible indeed independence independent index india indian individual individuals industrial industries industry influence info information informed infrastructure initial initially injured injuries injury inner innocent inside inspiration inspired instagram instance instead institute institution institutions insurance intelligence intended interest interested interesting interests interior internal international internet interview into introduced introduction investigation investment invited involved involving iphone iran iraq ireland irish iron islam islamic island islands israel issue issued issues italian italy item items ithu itself jack jackson jail james jane january japan japanese jason jeff jersey jesus jewish jews jimmy jobs john johnson join joined joining joint joke jones jordan joseph journal journey judge judges july jump june junior jury just justice kaash kaasu keep keeping keeps kelly kept kerala kevin kick kids kill killed killer killing kind kinda kinds king kingdom kings kiss kitchen knew knife know knowing knowledge known knows kochi kong korea korean label labor labour lack ladies lady laid lake land lane language languages large largely larger largest last late lately later latest latin latter laugh laughing launch launched laws lawyer lead leader leaders leadership leading leads league learn learned learning least leave leaves leaving left legal legend legislation legs length less lesson lets letter letters letting level levels lewis liberal library license lies lieutenant life lift light lights like liked likely likes limit limited limits line lines link linked links list listed listen listening literally literature little live lived liverpool lives living load loan loans local located location locations lock locked london long longer look looked looking looks loose lord lose losing loss losses lost lots loud louis love loved lovely loves loving lower lowest luck lucky luke lunch lying machine machines madam made magazine magic mail main mainly maintain maintenance major majority make makes making malayalam malayalee malayali male manage managed management manager managers manchester manner manufacturing many maps march marine mark marked market marketing markets marks marriage married martin mary mass massive master match matches mate material materials math matt matter matters maximum maybe mayor meal mean meaning means meant meanwhile measure measures meat media medical medicine medium meet meeting meetings member members membership memorial memories memory mental mention mentioned mess message messages metal method methods mexican mexico miami michael michigan middle might mike mile miles military milk miller million millions mind mindfulness minds mine mini minimum mining minister ministry minor minority minute minutes mirror miss missed missing mission mistake mistakes mixed mobile mode model models modern moment moments monday money monster month monthly months mood moon moral more morgan morning moscow most mostly mother motion motor mount mountain mountains mouth move moved movement moves movie movies moving much multi multiple murder muscle museum music musical muslim muslims must myself mystery naked name named names nation national nations native natural naturally nature navy near nearby nearly necessarily necessary neck need needed needs negative neighborhood neither nervous network networks never newly news newspaper next nice nick night nights nine nobody noise none normal normally north northern nose note noted notes nothing notice noticed novel november nuclear number numbers numerous obama object objects obtained obvious obviously occur occurred ocean october offensive offer offered offering offers office officer officers offices official officially officials often ohio okay older olympic olympics once ones online only onto open opened opening opens operate operating operation operations opinion opinions opportunities opportunity opposed opposite opposition option options orange order ordered orders ordinary organization organizations organized origin original originally other others otherwise ourselves output outside outstanding over overall owned owner owners pacific pack package page pages paid pain paint painting pair paisa pakistan palace panel pants paper papers parent parents paris park parking parliament part participate particular particularly parties partner partners partnership parts party pass passed passes passing passion past path patient patients pattern patterns paul paying payment payments peace peak penalty people percent percentage perfect perfectly perform performance performed performing perhaps period permanent permission person personal personality personally personnel persons perspective peter phase philadelphia philosophy phone phones photo photography photos physical pick picked picking picture pictures piece pieces pilot pink pitch pizza place placed places plain plan plane planet planned planning plans plant plants plastic plate platform play played player players playing plays please pleased pleasure plenty plot plus pocket point pointed points police policies policy political politicians politics pool poor popular population porn port portion position positions positive possibility possible possibly post posted posts potential pounds poverty power powerful powers practical practice practices prayer prefer pregnant premier prepare prepared presence present presented presents president presidential press pressure pretty prevent previous previously price prices pride primarily primary prime prince princess principal principles print prior prison private prize probably problem problems procedure process processes processing produce produced producer producing product production products professional professor profile profit program programme programs progress project projects promise promised promote proof proper properly properties property proposal proposed protect protected protection protein protest proud prove proved provide provided provides providing province psychologist public publication published pull pulled purchase purchased pure purpose purposes push pushed pushing puts putting qualified quality quarter queen question questions quick quickly quiet quit quite quote race racing racist radio railway rain raise raised raising random range rank rape rare rarely rashin rate rates rather rating reach reached reaching reaction read reading ready real reality realize realized really rear reason reasonable reasons receive received receiving recent recently recognition recognize recognized recommend recommended record recorded recording records recovery reduce reduced refer reference references referred reform refused regarding regardless region regional regions register registered regular regularly regulations related relations relationship relationships relative relatively release released relevant relief religion religious remain remained remaining remains remember remove removed rent repeat replace replaced replacement reply report reported reporting reports represent representative representatives represented represents republic republican republicans reputation request require required requirements requires rescue research reserve residents resistance resolution resources respect respectively respond response responsibility responsible rest restaurant result resulting results retail retired retirement return returned returning returns reveal revealed revenue review reviews revolution rice rich richard ride ridiculous riding right rights ring rise rising risk river road roads robert rock role roles roll rolling roman romantic rome roof room rooms rose rough round route royal rule rules running runs rupa rural rush russia russian ryan safe safety said sale sales salt samayam same sample sand santa sarah saturday save saved saving savings saying says scale scared scene scenes schedule scheduled scheme school schools science scientific scientists score scored scores scotland scott scottish screen search season seasons seat seats second secondary seconds secret secretary section sector secure security seeing seek seeking seem seemed seems seen sees select selected selection self sell selling semi senate senator send sending senior sense sensitive sent sentence separate september series serious seriously serve served server service services serving session sessions sets setting settled settlement seven several severe sexual sexy shadow shall shame shape share shared shares sharing sharp shift ship shipping ships shirt shit shock shoes shoot shooting shop shopping short shortly shot shots should shoulder show showed shower showing shown shows shut sick side sides sight sign signal signed significant significantly signs silence silent silver similar simon simple simply since sing singer singing single singles sister sisters site sites sitting situation situations size skill skills skin sleep sleeping slightly slow slowly small smaller smart smell smile smith smoke smoking snow soccer social society soft software soil solar sold soldier soldiers solid solo solution solutions solve some somebody somehow someone something sometimes somewhat somewhere song songs sons soon sorry sort sought soul sound sounds source sources south southern soviet space spain spanish speak speaker speaking speaks special species specific specifically speech speed spend spending spent spirit split spoke spoken sport sports spot spread spring squad square stable stadium staff stage stages stand standard standards standing stands star stars start started starting starts state stated statement statements states station stations statistics status stay stayed staying steam steel step stephen steps steve stick still stock stomach stone stood stop stopped storage store stores stories storm story straight strange strategic strategy stream street streets strength stress strike strong stronger strongly struck structure structures struggle stuck student students studied studies studio study studying stuff stupid style subject success successful successfully such suck suddenly suffer suffered suffering sugar suggest suggested suggests suicide suit summer sunday super superior supplies supply support supported supporters supporting supports suppose supposed supreme sure surely surface surgery surprise surprised surrounding survey survive suspect swear sweet swimming switch sydney symptoms system systems table take taken takes taking talent talk talked talking talks tall tank tape target task taste taught taxes taylor teach teacher teachers teaching team teams tears tech technical technique techniques technology teeth television tell telling tells temperature temple temporary tend term terms terrible territory test tested testing tests texas text than thank thanks that thats theatre their them theme themselves then theory therapist therapy there therefore these they thick thin thing things think thinking thinks third this thomas those though thought thoughts thousand thousands thread threat three threw through throughout throw thursday thus ticket tickets tied tight till time times tiny tips tired title today together told tomorrow tone tonight tons tony took tool tools topic toronto total totally touch tough tour tournament toward towards tower town track tracks trade trading tradition traditional traffic trail train trained training transfer transition transport transportation trash travel treat treated treatment tree trees trend trial trick tried tries trip troops trouble truck true truly trump trust truth trying tuesday turkey turn turned turning turns twenty twice twitter type types typical typically ugly ultimate ultimately unable uncle under understand understanding understood undo unfortunately union unique unit united units universal universe university unknown unless unlike until unusual update updated upon upper upset urban used useful user users uses using usual usually valley valuable value values variety various vast vegas vehicle vehicles venam vendam version very vice victim victims victoria victory video videos view views village violence violent virginia virus vision visit visited visiting visitors visual voice volume vote voted voters votes voting wage wait waiting wake wales walk walked walker walking wall walls wanna want wanted wanting wants warm warning wars wash washington waste watch watched watching water waters wave ways weak wealth weapon weapons wear wearing weather website wedding wednesday week weekend weekly weeks weight weird welcome welfare well went were west western what whatever whatsapp wheel when whenever where whether which while white whoever whole whom whose wide widely wife wild will william williams willing wilson wind window windows wine wing wings winner winners winning wins winter wire wise wish with within without witness woman women wonder wonderful wondering wood woods word words work worked worker workers working works world worldwide worried worry worse worst worth would write writer writers writing written wrong wrote yard yards yeah year years yellow yesterday york young younger your yours yourself youth youtube zealand zero zone".split(" "), known = {};
    DICT.forEach(function (w) { known[w] = 1; });
    var WORD = /[^a-z0-9\u20b9]+/;
    var vocab = {}, concept = {};
    (function () {
      function add(w) { if (w && w.length > 1) vocab[w] = (vocab[w] || 0) + 1; }
      KEYS.forEach(function (k) { k.split(" ").forEach(function (w) { add(w); concept[w] = 1; }); });
      STOP.forEach(add); EXTRA.forEach(add);
      items.forEach(function (it) { it.qw.split(WORD).forEach(add); it.aw.split(WORD).forEach(add); });
    })();
    var vocabList = Object.keys(vocab);
    // edit distance that counts a swap of two neighbouring letters as one mistake
    function dist(a, b) {
      var m = a.length, n = b.length, d = [], i, j;
      for (i = 0; i <= m; i++) { d[i] = [i]; }
      for (j = 0; j <= n; j++) d[0][j] = j;
      for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) {
        var c = a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
        if (i > 1 && j > 1 && a.charAt(i - 1) === b.charAt(j - 2) && a.charAt(i - 2) === b.charAt(j - 1)) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
      return d[m][n];
    }
    function correct(t) {
      if (known[t] || t.length < 4 || /\d/.test(t)) return t;
      var max = t.length <= 6 ? 1 : 2, best = null, bd = 9, bs = 0;
      vocabList.forEach(function (w) {
        if (Math.abs(w.length - t.length) > max) return;
        var dd = dist(t, w); if (dd > max) return;
        var sc = (w.charAt(0) === t.charAt(0) ? 2 : 0) + (concept[w] ? 1 : 0) + Math.min(vocab[w], 3) / 10;
        if (dd < bd || (dd === bd && sc > bs)) { best = w; bd = dd; bs = sc; }
      });
      return best || t;
    }
    // lower-cases, expands text-speak, fixes spelling; reports whether anything changed
    function normalize(q) {
      var raw = q.toLowerCase().replace(/[\u2019']/g, "").split(WORD).filter(Boolean), out = [], changed = false;
      raw.forEach(function (t) {
        var r;
        if (SLANG[t] !== undefined) r = SLANG[t];
        else { r = correct(t); if (r !== t) changed = true; }
        if (r) out.push(r);
      });
      return { text: out.join(" "), changed: changed };
    }
    function hit(list, t) { return list.some(function (w) { return w === t || (t.length >= 4 && w.indexOf(t.slice(0, 4)) === 0 && Math.abs(w.length - t.length) <= 3); }); }
    function score(it, tokens) {
      var sc = 0, key = false, qw = it.qw.split(WORD), aw = it.aw.split(WORD);
      tokens.forEach(function (t) { if (hit(it.k, t)) { sc += 3; key = true; } if (hit(qw, t)) sc += 2; if (hit(aw, t)) sc += 1; });
      return { s: sc, key: key };
    }
    var CRISIS = /(suicid|kill myself|end my life|want to die|self[- ]?harm|hurt myself|harm myself|emergency|crisis)/i;
    var HI_WORD = /^(h+i+|h+e+l+o+|h+l+o+|h+e+y+|h+a+i+|hola|yo|howdy|greetings|namaste|namaskaram|namaskar|vanakkam|salaam|salam|assalamu|assalam|good|gm|ge)$/;
    var HI_REST = "there rashin doctor dr doc sir madam maam mam miss ma am ji all everyone everybody folks guys team friend buddy dear alaikum alaykum alaikkum wa morning afternoon evening day".split(" ");
    var HOW = /(how are you|how r u|how are u|how do you do|how\u2019?s it going|hows it going|what\u2019?s up|whats up|wassup|sukhamano|sughamano|sugham aano|enthokke und)/i;
    var THX = /^(thanks?|thank you|thankyou|thx|thanks a lot|thank you so much)[\s!.]*$/i;
    var ACK = /^(ok|okay|great|nice|cool|got it|fine|good|alright|sure)[\s!.]*$/i;
    var BYE = /^(bye+|goodbye|good night|gn|see you|see ya|take care|ok bye|tata)[\s!.]*$/i;
    var WHO = /(who are you|what are you|are you (a |an )?(bot|robot|ai|human|real|person|machine|chatbot)|your name|who am i (talking|speaking|chatting))/i;
    var RASHIN = /(who is rashin|about rashin|tell me about (rashin|you|yourself)|qualification|qualified|credentials|degree|is rashin|are you a (psychologist|doctor|therapist|counsellor|counselor))/i;
    var WHERE = /(where are you|where is rashin|where is (the )?(clinic|office)|located|location|address|clinic|office|nilambur|malappuram|kerala|which (place|city|town|district)|google map|directions)/i;
    var HELP = /^(help|what can you do|what can i ask|what do you know|menu|options|how can i use this)[\s?!.]*$/i;
    var EMO = /\b(i(\u2019?m| am)|im|i feel|feeling)\b.*\b(sad|anxious|anxiety|depress\w*|stress\w*|lonely|overwhelm\w*|low|worried|panic\w*|tired|hopeless|scared|afraid|upset|angry|numb|struggling|not okay|not ok)\b/i;
    var PRACTICAL = /\b(fees?|cost|price|book|how much|how long|language|online|confidential|appointment|sessions?|diagnos\w*)\b/i;
    var SEVERE = /\bsever(e|ely)\b|\b(anxiety|depress\w*|stress|panic|pain|distress|sadness|mood)\b[^.?!]{0,25}\b(unbearable|extreme|too much|out of control|overwhelming|getting worse)\b|\b(serious|extreme|extremely|unbearable|intense|terrible|worst)\b[^.?!]{0,40}\b(anxiety|depress\w*|stress|panic|distress|pain|trauma|sad\w*|problems?|mental|mood|thoughts?|symptoms?|issues?)\b|\bcan[\u2019']?t\s+(cope|go on|take (it|this)( any ?more)?|handle (it|this)|do this any ?more)\b|\bcannot\s+(cope|go on|take (it|this))\b|\b(breaking down|breakdown|in crisis|no way out|losing (my )?(mind|control)|feel(ing)? (completely )?hopeless|giving up)\b|\b(having|getting|got|have)\b[^.?!]{0,15}panic attack/i;
    var BOOKRE = /\b(book|booking|booked|appointments?|schedule|scheduling|reserve|slots?|availability|available|vacanc\w*|timings?|when can (i|we))\b/i;
    var BOOK_ITEMS = [8, 9];
    var HELLO_TAIL = " I can answer questions about fees, booking, language and privacy. Just type your question.";

    var WA_Q = ["Message Psychologist Rashin", "Hello, I have a question:"];
    var INFORMAL = [
      [/\b(are you|r you|is anyone|anybody|anyone) (there|here|online|awake|alive)\b/i, { msg: "Yes, I\u2019m here! What would you like to know?" }],
      [/\b(what do you do|how can you help|what can you help|what are you for|what is your (job|purpose)|what are you doing|what can i ask|what can you tell)\b/i, { msg: "I answer common questions about Psychologist Rashin\u2019s counselling, online and in person: how sessions work, fees, booking, language and privacy. For anything else, I\u2019ll point you to WhatsApp." }],
      [/\bhow (do you work|does this work|does this chat work|does this bot work|do you know)\b/i, { msg: "I look through the questions people ask most often about Rashin\u2019s sessions and show the closest answer. If I can\u2019t find one, I\u2019ll point you to WhatsApp so you can ask Rashin directly." }],
      [/\bwho (made|created|built|designed|programmed|owns|runs) (you|this|the site|the website)\b|\bwho is behind this\b/i, { msg: "I\u2019m a virtual assistant on Psychologist Rashin\u2019s website, set up to answer common questions about sessions, fees and booking." }],
      [/\bcan i trust (you|this|rashin)\b|\bis this (legit|legitimate|genuine|real|safe|authentic|a scam)\b|\b(legit|legitimate|genuine|scam|fake)\b/i, { msg: "That\u2019s a fair thing to ask. Rashin is a counselling psychologist with an M.Sc in Applied Psychology and is UGC NET qualified, and sessions are handled confidentially in line with professional ethical guidelines.", link: ["Read more on the About page", "/about"], book: true }],
      [/\b(this|our) (chat|conversation)\b.*\b(private|safe|saved|stored|recorded|secure)\b|\bdo you (save|store|record|keep)\b.*\b(chat|messages?|conversation|what i (type|say|write))\b|\b(chat|messages?) (private|saved|stored|recorded)\b/i, { msg: "I don\u2019t save or send what you type. The only time any text leaves this chat is if you tap a WhatsApp button, which opens WhatsApp with a message ready for you to send." }],
      [/^(i need help|need help|help me|please help( me)?|can you help me|i need some help)[\s!.?]*$/i, { msg: "I\u2019m glad you reached out. I can answer questions about sessions, fees and booking. To talk with Rashin, you can book a session. If it feels urgent, Tele-MANAS (14416) is free and open 24/7.", book: true }],
      [/\b(love you|like you|you(\u2019|')?re (great|good|nice|awesome|amazing|helpful|smart|sweet|kind)|you are (great|good|nice|awesome|amazing|helpful|smart|sweet|kind)|good (bot|job|work)|well done|nice (work|one)|great (job|work)|awesome|amazing|wonderful|excellent|brilliant)\b/i, { msg: "That\u2019s kind of you, thank you! Let me know if there\u2019s anything else you\u2019d like to know." }],
      [/\b(stupid|useless|dumb|idiot|rubbish|nonsense|worst|waste of time|not helpful|you suck|bad bot)\b/i, { msg: "I\u2019m sorry I wasn\u2019t more helpful. For a proper answer, you can message Psychologist Rashin directly on WhatsApp.", wa: WA_Q }],
      [/\b(tell me a joke|say a joke|joke)\b/i, { msg: "I\u2019ll leave the jokes to others, but I\u2019m happy to answer questions about sessions, fees and booking." }],
      [/\b(lol|haha+|hehe+|lmao|rofl|funny)\b|^(ha)+[\s!.]*$/i, { msg: "Glad that made you smile! Ask me about sessions, fees or booking whenever you like." }],
      [/\b(i am|im|i m) (bored|just (checking|looking|browsing)|testing)\b|^(testing|test|just checking|just looking|nothing|nvm|never ?mind)[\s!.]*$/i, { msg: "No problem, take your time. You can ask me about fees, booking, language or privacy whenever you\u2019re ready." }],
      [/^(yes|yeah|yep|yup|ya|yea|no|nope|nah|maybe)[\s!.]*$/i, { msg: "Alright! Is there anything you\u2019d like to know about sessions, fees or booking?" }],
      [/\bdo you (sleep|eat|get tired)\b|\bare you (tired|busy|bored|alive)\b/i, { msg: "I\u2019m an automated assistant, so no sleep needed. I\u2019m here any time you want to ask something." }],
      [/^(sorry|my bad|excuse me|pardon( me)?|oops)[\s!.]*$/i, { msg: "No worries at all!" }],
      [/^(wait|hold on|one (minute|sec|second)|hmm+|umm+|uh+|err+|ok wait)[\s!.]*$/i, { msg: "Take your time. I\u2019m here when you\u2019re ready." }],
      [/\b(how old are you|where are you from|are you (married|single)|do you like|what(\u2019|')?s your (favourite|favorite))\b/i, { msg: "I\u2019m just a virtual assistant, so I don\u2019t have much to share about myself! I can answer questions about Rashin\u2019s sessions, fees and booking." }],
      [/\b(good luck|all the best|best wishes)\b/i, { msg: "Thank you!" }]
    ];
    function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }
    function toEnd() { thread.scrollTop = thread.scrollHeight; }
    function waLink(label, text) {
      var a = el("a", "ask-book ask-late", label); a.target = "_blank"; a.rel = "noopener";
      a.href = "https://wa.me/918547168957?text=" + encodeURIComponent(text || "I would like to book an appointment"); return a;
    }
    function userSays(t) { thread.appendChild(el("div", "ask-msgbox me", t)); toEnd(); }
    var queue = [], busy = false, reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function typingDots() {
      var t = el("div", "ask-typing"); t.setAttribute("role", "status"); t.setAttribute("aria-label", "Typing");
      t.appendChild(el("i")); t.appendChild(el("i")); t.appendChild(el("i"));
      thread.appendChild(t); toEnd(); return t;
    }
    function next() {
      if (!queue.length) { busy = false; return; }
      busy = true;
      var job = queue.shift(), spec = job.spec;
      if (job.u) userSays(job.u);
      var t = typingDots();
      setTimeout(function () { t.remove(); botSays(spec, next); }, reduce ? 250 : 750 + Math.floor(Math.random() * 350));
    }
    function reply(spec, u) { queue.push({ spec: spec, u: u || null }); if (!busy) next(); }
    function botSays(spec, done) {
      var d = el("div", "ask-msgbox bot");
      if (spec.crisis) {
        var c = el("div", "ask-crisis");
        var nums = 'Call <a href="tel:14416">14416</a> or <a href="tel:18008914416">1-800-891-4416</a> (free, confidential, 24/7, in many languages). If you are in immediate danger, call <a href="tel:112">112</a>.';
        c.innerHTML = spec.crisis === "severe"
          ? "<b>If this feels severe, please reach out to Tele-MANAS now.</b><br>" + nums
          : "<b>If you are in danger or thinking of harming yourself, please reach out now.</b><br>Tele-MANAS: " + nums.charAt(0).toLowerCase() + nums.slice(1) + "<br>You don&rsquo;t have to go through this alone.";
        d.appendChild(c);
      }
      if (spec.msg) {
        var p = el("p", "", spec.msg);
        if (spec.link) { p.appendChild(document.createTextNode(" ")); var l = el("a", "", spec.link[0]); l.href = spec.link[1]; p.appendChild(l); }
        d.appendChild(p);
      }
      if (spec.note) { var nt = el("p", "ask-corrected"); nt.appendChild(document.createTextNode("Showing results for “")); var nb = el("b", "", spec.note); nt.appendChild(nb); nt.appendChild(document.createTextNode("”")); d.appendChild(nt); }
      (spec.items || []).forEach(function (it) {
        var pp = document.createElement("p"); pp.innerHTML = it.html; d.appendChild(pp);
      });
      if (spec.chips) {
        var cw = el("div", "ask-chips ask-late"), extra = [];
        items.forEach(function (it, i) {
          var b = el("button", "ask-chip", it.q); b.type = "button";
          b.addEventListener("click", function () { reply({ items: [it], book: BOOK_ITEMS.indexOf(i) >= 0 }, it.q); });
          if (i >= 4) { b.hidden = true; extra.push(b); }
          cw.appendChild(b);
        });
        if (extra.length) {
          var more = el("button", "ask-chip ask-more", "More questions"); more.type = "button";
          more.addEventListener("click", function () { extra.forEach(function (x) { x.hidden = false; }); more.remove(); toEnd(); });
          cw.appendChild(more);
        }
        d.appendChild(cw);
      }
      if (spec.wa) d.appendChild(waLink(spec.wa[0], spec.wa[1]));
      else if (spec.book) d.appendChild(waLink("Book a session"));
      thread.appendChild(d); toEnd();
      typeOut(d, function () {
        Array.prototype.forEach.call(d.querySelectorAll(".ask-late"), function (x) { x.classList.remove("ask-late"); x.classList.add("ask-fade"); });
        toEnd(); if (done) done();
      });
    }
    function typeOut(root, finish) {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [], full = [], n, total = 0;
      while ((n = walker.nextNode())) {
        if (!n.nodeValue.trim() || (n.parentNode.closest && n.parentNode.closest(".ask-crisis, .ask-late"))) continue;
        nodes.push(n); full.push(n.nodeValue); total += n.nodeValue.length;
      }
      if (reduce || !total) { finish(); return; }
      nodes.forEach(function (x) { x.nodeValue = ""; });
      var caret = el("span", "ask-caret"), i = 0, pos = 0, chunk = Math.max(1, Math.ceil(total / 70));
      function tick() {
        var budget = chunk;
        while (budget > 0 && i < nodes.length) {
          var take = Math.min(budget, full[i].length - pos);
          nodes[i].nodeValue = full[i].slice(0, pos + take); pos += take; budget -= take;
          if (pos >= full[i].length) { i++; pos = 0; }
        }
        var cur = nodes[Math.min(i, nodes.length - 1)];
        if (cur.parentNode) cur.parentNode.insertBefore(caret, cur.nextSibling);
        toEnd();
        if (i < nodes.length) setTimeout(tick, 22);
        else { caret.remove(); finish(); }
      }
      tick();
    }
    function greeting(w) {
      var first = w[0], rest = w.slice(1).join(" "), g = "Hello!";
      if (first === "good" || first === "gm") {
        if (first === "good" && !/^(morning|afternoon|evening|day)$/.test(w[1] || "")) return null;
        g = first === "gm" || w[1] === "morning" ? "Good morning!" : w[1] === "afternoon" ? "Good afternoon!" : w[1] === "evening" ? "Good evening!" : "Hello!";
      } else if (first === "ge") { return null; }
      else if (first === "namaste") g = "Namaste!";
      else if (first === "namaskaram" || first === "namaskar") g = "Namaskaram!";
      else if (first === "vanakkam") g = "Vanakkam!";
      else if (first === "salaam" || first === "salam" || first === "assalamu") g = "Wa alaikum assalam!";
      if (g === "Hello!") { var tod = /\b(morning|afternoon|evening)\b/.exec(rest); if (tod) g = "Good " + tod[1] + "!"; }
      return g + HELLO_TAIL;
    }
    function smalltalk(t) {
      var w = t.toLowerCase().split(/[^a-z]+/).filter(Boolean), gr;
      if (CRISIS.test(t)) return { crisis: "self", msg: "If you\u2019d like to talk to someone, Rashin offers online and in-person sessions.", book: true };
      if (SEVERE.test(t)) return { crisis: "severe", msg: "I\u2019m sorry you\u2019re going through this. You don\u2019t have to face it alone. Tele-MANAS can support you right away, and if you\u2019d like ongoing support, Rashin offers online and in-person sessions.", book: true };
      if (/^[\s\u{1F44B}\u{1F64F}\u{1F3FB}-\u{1F3FF}]+$/u.test(t)) return { msg: "Hello!" + HELLO_TAIL };
      if (w.length && HI_WORD.test(w[0]) && w.slice(1).every(function (x) { return HI_REST.indexOf(x) >= 0 || HI_WORD.test(x); }) && (gr = greeting(w))) return { msg: gr };
      if (HOW.test(t)) return { msg: (w.length && HI_WORD.test(w[0]) ? "Hello! " : "") + "I\u2019m doing well, thank you for asking! How can I help you today?" };
      if (THX.test(t) || (w.length <= 6 && /\b(thank|thanks|thankyou|thx)\b/.test(t.toLowerCase()))) return { msg: "You\u2019re welcome! Ask me anything else, or book a session whenever you\u2019re ready." };
      if (ACK.test(t)) return { msg: "Great! Let me know if you have any other questions." };
      if (BYE.test(t) || (w.length <= 4 && /\b(bye|goodbye|see you|see ya)\b/.test(t.toLowerCase()))) return { msg: "Take care! You can message Rashin on WhatsApp anytime.", book: true };
      if (HELP.test(t)) return { msg: "I can answer common questions about how sessions work, fees, booking, languages, the approach used and privacy. Just type your question." };
      if (WHO.test(t)) return { msg: "I\u2019m Psychologist Rashin\u2019s virtual assistant, an automated tool and not a person or a therapist. I can answer common questions about sessions, fees and booking, and anything else can go to Rashin on WhatsApp." };
      if (RASHIN.test(t)) return { msg: "Rashin is a counselling psychologist with a Master\u2019s in Applied Psychology, specialised in Mindfulness-Integrated Cognitive Behavioural Therapy.", link: ["Read more about Rashin", "/about"], book: true };
      if (WHERE.test(t)) return { msg: "In-person sessions are held in Nilambur, Malappuram, and online sessions are available through Google Meet. Message Rashin on WhatsApp to confirm availability.", book: true };
      for (var k = 0; k < INFORMAL.length; k++) { if (INFORMAL[k][0].test(t)) return INFORMAL[k][1]; }
      if (EMO.test(t) && !PRACTICAL.test(t)) return { msg: "I\u2019m sorry things feel hard right now. I can\u2019t offer counselling in this chat, but you don\u2019t need to be certain before reaching out. You can book a session to talk it through with Rashin.", book: true };
      return null;
    }
    function search(text) {
      var tokens = text.split(" ").filter(function (t) { return t.length > 1 && STOP.indexOf(t) < 0; });
      // whole phrases that point at a topic
      if (/\bhow much\b|\bhow many rupees\b/.test(text)) tokens.push("cost");
      if (/\bhow long\b|\bhow many (minutes|hours)\b/.test(text)) tokens.push("long");
      if (/\bnot sure\b|\bshould i\b|\bam i ready\b/.test(text)) tokens.push("unsure");
      if (/\b(talk|speak) to (someone|rashin|a psychologist|you)\b|\bget in touch\b/.test(text)) tokens.push("book");
      if (/\bface to face\b|\bin person\b|\boffline\b/.test(text)) tokens.push("online");
      if (/\bpsychiatr\w*\b/.test(text)) tokens.push("diagnosis");
      var ranked = items.map(function (it) { var r = score(it, tokens); return { it: it, s: r.s, key: r.key }; }).sort(function (a, b) { return b.s - a.s; });
      return (ranked[0].s >= 3 && ranked[0].key) ? [ranked[0].it] : [];
    }
    function ask(q) {
      q = (q || "").trim(); if (!q) return;
      input.value = "";
      var norm = normalize(q);
      var spec = smalltalk(q) || smalltalk(norm.text);
      if (!spec) {
        var res = search(norm.text), wantsBook = BOOKRE.test(norm.text);
        if (!res.length && wantsBook && items[9]) res = [items[9]];
        var showBook = wantsBook || (res.length && BOOK_ITEMS.indexOf(items.indexOf(res[0])) >= 0);
        spec = res.length ? { items: res, book: !!showBook, note: norm.changed ? norm.text : "" }
          : { msg: "Sorry, I couldn\u2019t understand that or find an answer for it. Could you rephrase your question? Or you can message Psychologist Rashin directly on WhatsApp for a personal reply.", wa: ["Message Psychologist Rashin", "Hello, I have a question: " + q] };
      }
      reply(spec, q);
    }
    var welcomed = false;
    function setOpen(o) {
      panel.hidden = !o; btn.setAttribute("aria-expanded", o ? "true" : "false");
      if (o && !welcomed) { welcomed = true; reply({ msg: "Hi! I\u2019m an assistant. Ask me about fees, booking, language, privacy and more. Here are some frequently asked questions:", chips: true }); }
      if (o) { panel.focus({ preventScroll: true }); toEnd(); } else btn.focus();
    }
    btn.addEventListener("click", function () { setOpen(panel.hidden); });
    document.getElementById("ask-x").addEventListener("click", function () { setOpen(false); });
    document.getElementById("ask-go").addEventListener("click", function () { ask(input.value); });
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); ask(input.value); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) setOpen(false); });
    thread.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a");
      if (a && (a.getAttribute("href") || "").charAt(0) === "#") { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); }
    });
  })();
