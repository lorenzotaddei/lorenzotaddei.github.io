/* 0. TRADUZIONI (EN default, IT, FR)
   Products, tools and projects keep their Italian names as internal IDs
   (the same strings used before); only the displayed text is translated. */
const traduzioni = {
    en: {
        pageTitle: "ScART - Creative Recycling",
        appTitle: "ScART for play",
        aboutHeading: "WHAT IT IS",
        aboutText: "This app helps parents and children turn everyday food packaging into simple games and creative activities. No screens, no shopping: just what you already have at home.",
        howHeading: "HOW IT WORKS",
        step1: "<strong>Scan</strong> a package (or add it manually)",
        step2: "<strong>Choose</strong> a creation suited to the age of whoever is going to play",
        step3: "<strong>Follow</strong> the step-by-step instructions and <strong>build your game</strong>",
        selectedProducts: "🛒 Selected products",
        startScanner: "START SCANNER",
        manualAdd: "ADD MANUALLY",
        ready: "✨ I'M READY TO BUILD!",
        add: "ADD",
        dontAdd: "DON'T ADD",
        yourList: "YOUR LIST",
        emptyList: "You haven't added any products yet.",
        productDb: "PRODUCT DATABASE",
        selectProduct: "Select a product to add it:",
        almostReady: "ALMOST READY!",
        childAge: "How old is the child?",
        age35: "3-5 years", age68: "6-8 years", age9: "9+ years",
        atHome: "What do you have at home?",
        seeProjects: "SEE AVAILABLE PROJECTS",
        whatBuild: "WHAT SHALL WE BUILD?",
        btn_casetta: "🏠 Birdhouse",
        btn_portamatite: "✏️ Pencil holder",
        btn_razzo: "🚀 Super Rocket",
        btn_batteria: "🥁 Recycled Drum Set",
        btn_maschera: "🎭 Hero Mask",
        btn_scudo: "🛡️ Knight's Shield",
        btn_salvadanaio: "🐘 Piggy Bank",
        creationsTitle: "Creations",
        myCreations: "MY CREATIONS",
        othersCreations: "OTHER PEOPLE'S CREATIONS",
        others1: "New creations this month",
        others2: "My favourite creations",
        others3: "Search all creations",
        detailTitle: "Project details",
        usedMaterials: "Recycled materials used:",
        editAge: "Change age:",
        extraTools: "Extra tools available:",
        saveChanges: "SAVE CHANGES",
        othersPlaceholder: "Title",
        nothingYet: "Nothing here yet.",
        navAbout: "About", navScan: "Scan", navCreations: "Creations",
        cameraOn: "CAMERA ON",
        cameraError: "Permission denied or camera error.",
        detected: "🌟 DETECTED:",
        code: "Code",
        notInCatalog: "Product not in catalogue.",
        projectOf: "Project from ",
        saved: "Changes saved successfully!",
        matchTitle: "PERFECT MATCHES",
        nearTitle: "ALMOST THERE: ONE THING MISSING",
        noMatch: "No project matches yet. Try adding more packaging or ticking more tools.",
        uses: "Uses",
        alsoNeeds: "Also needs",
        missing: "Missing",
        instructions: "Instructions ↗",
        build: "LET'S BUILD IT",
        instructionsLang: "Instructions open on the original website (in English).",
        showMore: "SHOW {n} MORE",
        detInstructions: "Open the instructions ↗",
        difficulty: "Difficulty",
        diffLegend: "The dots show the <b>difficulty</b>: <b>●○○</b> easy · <b>●●○</b> medium · <b>●●●</b> harder",
        back: "← Change age, tools or packaging",
        yourPackaging: "Your packaging:",
        addPackaging: "+ Add packaging",
        noneYet: "none yet",
        searchPlaceholder: "Search by name…",
        allAges: "All ages", allPackaging: "Any packaging", allDifficulties: "Any difficulty",
        diff1: "●○○ easy", diff2: "●●○ medium", diff3: "●●● harder",
        found: "{n} projects", foundOne: "1 project",
        noResults: "No project matches these filters.",
        ages: "Ages", packaging: "Packaging", tools: "Tools",
        favAdd: "Add to my favourites", favRemove: "Remove from my favourites",
        noFav: "No favourites yet. Tap the ♡ next to a project to save it here.",
        dateLocale: "en-GB"
    },
    it: {
        pageTitle: "ScART - Riciclo Creativo",
        appTitle: "ScART for play",
        aboutHeading: "DI COSA SI TRATTA",
        aboutText: "Questa app aiuta genitori e bambini a trasformare gli imballaggi alimentari di tutti i giorni in semplici giochi e attività creative. Niente schermi, niente acquisti: solo ciò che hai già in casa.",
        howHeading: "COME FUNZIONA",
        step1: "<strong>Scansiona</strong> un imballaggio (o inseriscilo manualmente)",
        step2: "<strong>Scegli</strong> una creazione adatta all’età di chi deve giocare",
        step3: "<strong>Segui</strong> le istruzioni passo dopo passo e <strong>crea il tuo gioco</strong>",
        selectedProducts: "🛒 Prodotti selezionati",
        startScanner: "AVVIA SCANNER",
        manualAdd: "INSERISCI MANUALE",
        ready: "✨ SONO PRONTO PER COSTRUIRE!",
        add: "AGGIUNGI",
        dontAdd: "NON AGGIUNGERE",
        yourList: "LA TUA LISTA",
        emptyList: "Non hai ancora aggiunto prodotti.",
        productDb: "DATABASE PRODOTTI",
        selectProduct: "Seleziona un prodotto per aggiungerlo:",
        almostReady: "QUASI PRONTI!",
        childAge: "Quanti anni ha il bambino?",
        age35: "3-5 anni", age68: "6-8 anni", age9: "9+ anni",
        atHome: "Cosa hai in casa?",
        seeProjects: "VEDI PROGETTI DISPONIBILI",
        whatBuild: "COSA COSTRUIAMO?",
        btn_casetta: "🏠 Casetta per gli uccelli",
        btn_portamatite: "✏️ Porta-matite",
        btn_razzo: "🚀 Super Razzo",
        btn_batteria: "🥁 Set Batteria Riciclata",
        btn_maschera: "🎭 Maschera da Eroe",
        btn_scudo: "🛡️ Scudo del Cavaliere",
        btn_salvadanaio: "🐘 Salvadanaio",
        creationsTitle: "Creazioni",
        myCreations: "LE MIE CREAZIONI",
        othersCreations: "LE CREAZIONI DI ALTRI",
        others1: "Nuove creazioni del mese",
        others2: "Le mie creazioni preferite",
        others3: "Cerca tra tutte le creazioni",
        detailTitle: "Dettaglio Progetto",
        usedMaterials: "Materiali riciclati usati:",
        editAge: "Modifica Età:",
        extraTools: "Utensili extra disponibili:",
        saveChanges: "SALVA MODIFICHE",
        othersPlaceholder: "Titolo",
        nothingYet: "Qui non c'è ancora nulla.",
        navAbout: "About", navScan: "Scan", navCreations: "Creazioni",
        cameraOn: "FOTOCAMERA ON",
        cameraError: "Permesso negato o errore camera.",
        detected: "🌟 RILEVATO:",
        code: "Codice",
        notInCatalog: "Prodotto non a catalogo.",
        projectOf: "Progetto del ",
        saved: "Modifiche salvate con successo!",
        matchTitle: "PERFETTI PER TE",
        nearTitle: "QUASI: MANCA UNA COSA",
        noMatch: "Ancora nessun progetto corrisponde. Prova ad aggiungere altri imballaggi o a spuntare altri utensili.",
        uses: "Usa",
        alsoNeeds: "Serve anche",
        missing: "Manca",
        instructions: "Istruzioni ↗",
        build: "COSTRUIAMOLO",
        instructionsLang: "Le istruzioni si aprono sul sito originale (in inglese).",
        showMore: "MOSTRA ALTRI {n}",
        detInstructions: "Apri le istruzioni ↗",
        difficulty: "Difficoltà",
        diffLegend: "I pallini indicano la <b>difficoltà</b>: <b>●○○</b> facile · <b>●●○</b> media · <b>●●●</b> più difficile",
        back: "← Cambia età, utensili o imballaggi",
        yourPackaging: "I tuoi imballaggi:",
        addPackaging: "+ Aggiungi imballaggi",
        noneYet: "ancora nessuno",
        searchPlaceholder: "Cerca per nome…",
        allAges: "Tutte le età", allPackaging: "Qualsiasi imballaggio", allDifficulties: "Qualsiasi difficoltà",
        diff1: "●○○ facile", diff2: "●●○ media", diff3: "●●● più difficile",
        found: "{n} progetti", foundOne: "1 progetto",
        noResults: "Nessun progetto corrisponde a questi filtri.",
        ages: "Età", packaging: "Imballaggi", tools: "Utensili",
        favAdd: "Aggiungi ai preferiti", favRemove: "Togli dai preferiti",
        noFav: "Ancora nessun preferito. Tocca il ♡ accanto a un progetto per salvarlo qui.",
        dateLocale: "it-IT"
    },
    fr: {
        pageTitle: "ScART - Recyclage créatif",
        appTitle: "ScART for play",
        aboutHeading: "DE QUOI S'AGIT-IL",
        aboutText: "Cette application aide les parents et les enfants à transformer les emballages alimentaires du quotidien en jeux simples et en activités créatives. Pas d'écrans, pas d'achats : seulement ce que tu as déjà à la maison.",
        howHeading: "COMMENT ÇA MARCHE",
        step1: "<strong>Scanne</strong> un emballage (ou ajoute-le manuellement)",
        step2: "<strong>Choisis</strong> une création adaptée à l'âge de l'enfant qui va jouer",
        step3: "<strong>Suis</strong> les instructions étape par étape et <strong>crée ton jeu</strong>",
        selectedProducts: "🛒 Produits sélectionnés",
        startScanner: "LANCER LE SCANNER",
        manualAdd: "AJOUT MANUEL",
        ready: "✨ JE SUIS PRÊT À CONSTRUIRE !",
        add: "AJOUTER",
        dontAdd: "NE PAS AJOUTER",
        yourList: "TA LISTE",
        emptyList: "Tu n'as encore ajouté aucun produit.",
        productDb: "BASE DE PRODUITS",
        selectProduct: "Sélectionne un produit pour l'ajouter :",
        almostReady: "PRESQUE PRÊTS !",
        childAge: "Quel âge a l'enfant ?",
        age35: "3-5 ans", age68: "6-8 ans", age9: "9 ans et +",
        atHome: "Qu'as-tu à la maison ?",
        seeProjects: "VOIR LES PROJETS DISPONIBLES",
        whatBuild: "QU'EST-CE QU'ON CONSTRUIT ?",
        btn_casetta: "🏠 Nichoir à oiseaux",
        btn_portamatite: "✏️ Pot à crayons",
        btn_razzo: "🚀 Super Fusée",
        btn_batteria: "🥁 Batterie recyclée",
        btn_maschera: "🎭 Masque de héros",
        btn_scudo: "🛡️ Bouclier de chevalier",
        btn_salvadanaio: "🐘 Tirelire",
        creationsTitle: "Créations",
        myCreations: "MES CRÉATIONS",
        othersCreations: "LES CRÉATIONS DES AUTRES",
        others1: "Nouvelles créations du mois",
        others2: "Mes créations préférées",
        others3: "Chercher parmi toutes les créations",
        detailTitle: "Détails du projet",
        usedMaterials: "Matériaux recyclés utilisés :",
        editAge: "Modifier l'âge :",
        extraTools: "Outils supplémentaires disponibles :",
        saveChanges: "ENREGISTRER",
        othersPlaceholder: "Titre",
        nothingYet: "Il n'y a encore rien ici.",
        navAbout: "À propos", navScan: "Scan", navCreations: "Créations",
        cameraOn: "CAMÉRA ACTIVÉE",
        cameraError: "Autorisation refusée ou erreur de caméra.",
        detected: "🌟 DÉTECTÉ :",
        code: "Code",
        notInCatalog: "Produit absent du catalogue.",
        projectOf: "Projet du ",
        saved: "Modifications enregistrées !",
        matchTitle: "PARFAITS POUR TOI",
        nearTitle: "PRESQUE : IL MANQUE UNE CHOSE",
        noMatch: "Aucun projet ne correspond pour l'instant. Essaie d'ajouter d'autres emballages ou de cocher d'autres outils.",
        uses: "Utilise",
        alsoNeeds: "Il faut aussi",
        missing: "Il manque",
        instructions: "Instructions ↗",
        build: "ON LE CONSTRUIT",
        instructionsLang: "Les instructions s'ouvrent sur le site d'origine (en anglais).",
        showMore: "VOIR {n} DE PLUS",
        detInstructions: "Ouvrir les instructions ↗",
        difficulty: "Difficulté",
        diffLegend: "Les points indiquent la <b>difficulté</b> : <b>●○○</b> facile · <b>●●○</b> moyen · <b>●●●</b> plus difficile",
        back: "← Changer l'âge, les outils ou les emballages",
        yourPackaging: "Tes emballages :",
        addPackaging: "+ Ajouter des emballages",
        noneYet: "aucun pour l'instant",
        searchPlaceholder: "Chercher par nom…",
        allAges: "Tous les âges", allPackaging: "Tout emballage", allDifficulties: "Toute difficulté",
        diff1: "●○○ facile", diff2: "●●○ moyen", diff3: "●●● plus difficile",
        found: "{n} projets", foundOne: "1 projet",
        noResults: "Aucun projet ne correspond à ces filtres.",
        ages: "Âges", packaging: "Emballages", tools: "Outils",
        favAdd: "Ajouter à mes favoris", favRemove: "Retirer de mes favoris",
        noFav: "Pas encore de favoris. Touche le ♡ à côté d'un projet pour l'enregistrer ici.",
        dateLocale: "fr-FR"
    }
};

/* Names of tools, projects, categories and products: key = Italian ID, value = [EN, FR].
   In Italian the ID itself is shown (unless listed in nomiItaliani). */
const nomi = {
    // utensili
    "Colla": ["Glue", "Colle"],
    "Forbici": ["Scissors", "Ciseaux"],
    "Scotch": ["Tape", "Scotch"],
    "Pennarelli": ["Markers", "Feutres"],
    "Filo": ["String", "Ficelle"],
    "Pinzatrice": ["Stapler", "Agrafeuse"],
    "Tempere": ["Paint", "Peinture"],
    "Martello e chiodo": ["Hammer & nail (adult)", "Marteau et clou (adulte)"],
    "Elastici": ["Rubber bands", "Élastiques"],
    "Colla a caldo": ["Hot glue gun (adult)", "Pistolet à colle (adulte)"],
    "Taglierino": ["Craft knife (adult)", "Cutter (adulte)"],
    // progetti
    "Casetta per gli uccelli": ["Birdhouse", "Nichoir à oiseaux"],
    "Porta-matite": ["Pencil holder", "Pot à crayons"],
    "Super Razzo Space": ["Super Space Rocket", "Super Fusée Spatiale"],
    "Set Batteria Riciclata": ["Recycled Drum Set", "Batterie recyclée"],
    "Maschera da Eroe": ["Hero Mask", "Masque de héros"],
    "Scudo del Cavaliere": ["Knight's Shield", "Bouclier de chevalier"],
    "Salvadaio Elefante": ["Elephant Piggy Bank", "Tirelire éléphant"],
    "Memory Pasta": ["Pasta Memory Game", "Memory de pâtes"],
    "Treno cartoni di latte": ["Milk Carton Train", "Train en briques de lait"],
    // categorie
    "📦 CARTONE E CARTA": ["📦 CARDBOARD AND PAPER", "📦 CARTON ET PAPIER"],
    "🥤 PLASTICA": ["🥤 PLASTIC", "🥤 PLASTIQUE"],
    "🥫 METALLO E VETRO": ["🥫 METAL AND GLASS", "🥫 MÉTAL ET VERRE"],
    "🥖 ALTRO": ["🥖 OTHER", "🥖 AUTRE"],
    // prodotti
    "Cartone del latte": ["Milk carton", "Brique de lait"],
    "Cartone del succo": ["Juice carton", "Brique de jus"],
    "Scatola dei cereali": ["Cereal box", "Boîte de céréales"],
    "Scatola di cereali": ["Cereal box", "Boîte de céréales"],
    "Scatola della pasta": ["Pasta box", "Boîte de pâtes"],
    "Confezione uova": ["Egg carton", "Boîte à œufs"],
    "Scatola dei biscotti": ["Biscuit box", "Boîte de biscuits"],
    "Scatola del tè": ["Tea box", "Boîte de thé"],
    "Tubo patatine": ["Crisps tube", "Tube de chips"],
    "Anima rotolo carta": ["Cardboard roll tube", "Rouleau en carton"],
    "Bottiglia acqua/bibita": ["Water/soft drink bottle", "Bouteille d'eau/de soda"],
    "Vasetto yogurt": ["Yogurt pot", "Pot de yaourt"],
    "Flacone detersivo": ["Detergent bottle", "Flacon de lessive"],
    "Bottiglia latte (rigida)": ["Milk bottle (rigid)", "Bouteille de lait (rigide)"],
    "Vaschetta frutta": ["Fruit tray", "Barquette de fruits"],
    "Contenitore gelato": ["Ice cream tub", "Bac à glace"],
    "Barattolo conserve (latta)": ["Food tin (can)", "Boîte de conserve"],
    "Lattina bibita": ["Drink can", "Canette"],
    "Barattolo marmellata": ["Jam jar", "Pot de confiture"],
    "Bottiglia olio/aceto": ["Oil/vinegar bottle", "Bouteille d'huile/de vinaigre"],
    "Sacchetto pane": ["Bread bag", "Sac à pain"],
    "Rete arance/patate": ["Orange/potato net", "Filet d'oranges/de pommes de terre"],
    "Vaschetta alluminio": ["Aluminium tray", "Barquette en aluminium"],
    "Tappi di bottiglia": ["Bottle caps", "Bouchons"],
    "Scatola di cartone": ["Cardboard box", "Boîte en carton"],
    "Tappi di sughero": ["Corks", "Bouchons en liège"],
    "Vasetto di sugo": ["Pasta sauce jar", "Pot de sauce tomate"],
    "Pacco di pasta": ["Pasta packet", "Paquet de pâtes"],
    "SCATOLA DI CEREALI - muesli croccante": ["CEREAL BOX - crunchy muesli", "BOÎTE DE CÉRÉALES - muesli croustillant"],
    "VASETTO DI MARMELLATA - Fragola Light": ["JAM JAR - Strawberry Light", "POT DE CONFITURE - Fraise Light"]
};
const nomiItaliani = { "Salvadaio Elefante": "Salvadanaio Elefante", "Martello e chiodo": "Martello e chiodo (adulto)",
    "Colla a caldo": "Colla a caldo (adulto)", "Taglierino": "Taglierino (adulto)" };

const LINGUE = ["en", "it", "fr"];
let lingua = "en";
try {
    const salvata = localStorage.getItem("scart-lingua");
    if (LINGUE.includes(salvata)) lingua = salvata;
} catch (e) { /* localStorage not available: stay on English */ }

function t(chiave) { return traduzioni[lingua][chiave] ?? traduzioni.en[chiave] ?? chiave; }
function n(id) {
    if (lingua === "it") return nomiItaliani[id] || id;
    const v = nomi[id];
    return v ? v[lingua === "en" ? 0 : 1] : id;
}
function formattaData(c) {
    const opz = c.conAnno ? { day: 'numeric', month: 'long', year: 'numeric' } : { day: '2-digit', month: 'long' };
    return c.data.toLocaleDateString(t('dateLocale'), opz);
}

function applicaTraduzioni() {
    document.documentElement.lang = lingua;
    document.title = t('pageTitle');
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const k = el.dataset.i18n;
        el.textContent = k.startsWith('tool_') ? n(k.slice(5)) : t(k); // tool_<ID> → name of the tool
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lingua));
    if (html5QrCode && html5QrCode.isScanning) document.getElementById('scan-btn').innerText = t('cameraOn');
}

function impostaLingua(nuova) {
    if (!LINGUE.includes(nuova)) return;
    lingua = nuova;
    try { localStorage.setItem("scart-lingua", nuova); } catch (e) {}
    applicaTraduzioni();
    popolaDatabaseManuale();
    aggiornaUIProdotti();
    aggiornaListaCreazioniUI();
}

/* 1. NAVIGAZIONE E INIZIALIZZAZIONE */
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-target');
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            pages.forEach(p => {
                p.classList.remove('active');
                if (p.id === target) p.classList.add('active');
            });
            if (navigator.vibrate) navigator.vibrate(15);
        });
    });

    // Carichiamo i progetti iniziali "di serie"
    mieCreazioni = [
        {
            titolo: "Memory Pasta",
            data: new Date(2026, 0, 18),
            conAnno: true,
            eta: "3-5",
            materiali: ["Vasetto di sugo", "Pacco di pasta"],
            utensili: ["Forbici"]
        },
        {
            titolo: "Treno cartoni di latte",
            data: new Date(2026, 0, 24),
            conAnno: true,
            eta: "3-5",
            materiali: ["Cartone del latte", "Cartone del latte", "Cartone del latte", "Scatola di cereali"],
            utensili: ["Forbici"]
        }
    ];

    applicaTraduzioni();
    popolaDatabaseManuale();
    aggiornaListaCreazioniUI(); // Mostra subito i progetti iniziali

    ['cerca-testo', 'cerca-eta', 'cerca-materiale', 'cerca-difficolta'].forEach(id =>
        document.getElementById(id).addEventListener('input', cercaProgetti));

    // Click (or tap) on the dark area around a modal closes it
    document.querySelectorAll('.modal').forEach(m => m.addEventListener('click', e => {
        if (e.target === m) chiudiModale(m.id);
    }));
});

/* 2. DATABASE E STATO APP */
const databaseProdotti = {
    "8003170039582": { nome: "SCATOLA DI CEREALI - muesli croccante", tipo: "Scatola dei cereali" },
    "8001120448033": { nome: "VASETTO DI MARMELLATA - Fragola Light", tipo: "Barattolo marmellata" }
};

const databaseCategorie = {
    "📦 CARTONE E CARTA": ["Cartone del latte", "Cartone del succo", "Scatola dei cereali", "Scatola della pasta", "Confezione uova", "Scatola dei biscotti", "Scatola del tè", "Tubo patatine", "Anima rotolo carta", "Scatola di cartone"],
    "🥤 PLASTICA": ["Bottiglia acqua/bibita", "Vasetto yogurt", "Flacone detersivo", "Bottiglia latte (rigida)", "Vaschetta frutta", "Contenitore gelato", "Tappi di bottiglia"],
    "🥫 METALLO E VETRO": ["Barattolo conserve (latta)", "Lattina bibita", "Barattolo marmellata", "Bottiglia olio/aceto"],
    "🥖 ALTRO": ["Sacchetto pane", "Rete arance/patate", "Vaschetta alluminio", "Tappi di sughero"]
};

let prodottiSelezionati = [];
let mieCreazioni = [];
let prodottoInAttesa = null;
let creazCorrenteIndex = null;
let html5QrCode;

/* 3. FUNZIONI SCANNER */
async function iniziaScansione() {
    if (html5QrCode && html5QrCode.isScanning) return;
    html5QrCode = new Html5Qrcode("reader");
    try {
        await html5QrCode.start(
            { facingMode: "environment" },
            { fps: 20, qrbox: { width: 250, height: 150 } },
            (t) => mostraRisultato(t)
        );
        document.getElementById('scan-btn').innerText = t('cameraOn');
    } catch (err) { alert(t('cameraError')); }
}

function mostraRisultato(codice) {
    const resDiv = document.getElementById('scan-result');
    const resText = document.getElementById('result-text');
    const choices = document.getElementById('action-choices');
    resDiv.style.display = 'block';

    if (databaseProdotti[codice]) {
        prodottoInAttesa = databaseProdotti[codice];
        resDiv.style.backgroundColor = "var(--accent)";
        resText.innerHTML = `${t('detected')} ${n(prodottoInAttesa.nome)}`;
        choices.style.display = 'flex';
    } else {
        resText.innerHTML = `${t('code')}: ${codice}<br>${t('notInCatalog')}`;
        choices.style.display = 'none';
        resDiv.style.backgroundColor = "#f0f0f0";
    }
}

/* 4. GESTIONE LISTA PRODOTTI */
function confermaAggiunta() {
    if (prodottoInAttesa) {
        prodottiSelezionati.push(prodottoInAttesa.nome);
        aggiornaUIProdotti();
        annullaScansione();
        if (navigator.vibrate) navigator.vibrate(20);
    }
}

function aggiungiManualmente(nomeProdotto) {
    prodottiSelezionati.push(nomeProdotto);
    aggiornaUIProdotti();   // also highlights the product in the list (aggiornaEvidenziati)
    if (navigator.vibrate) navigator.vibrate(20);
}

// Product list: highlight what is already in your list (with how many), and count per category
function aggiornaEvidenziati() {
    const quanti = {};
    prodottiSelezionati.forEach(p => quanti[p] = (quanti[p] || 0) + 1);
    document.querySelectorAll('#database-manuale-ul .prod-row').forEach(r => {
        const q = quanti[r.dataset.prod] || 0;
        r.classList.toggle('added', q > 0);
        r.querySelector('.prod-count').textContent = q ? (q > 1 ? `✓ ×${q}` : '✓') : '';
    });
    document.querySelectorAll('#database-manuale-ul .cat-count').forEach(c => {
        const tot = databaseCategorie[c.dataset.cat].reduce((s, p) => s + (quanti[p] || 0), 0);
        c.textContent = tot ? ` (${tot})` : '';
    });
}

// "I'm ready" inside the product list
function prontoDaLista() {
    ritornoASetup = false;
    chiudiModale('modal-manuale');
    apriSetupCostruzione();
}

function aggiornaUIProdotti() {
    const count = prodottiSelezionati.length;
    document.getElementById('count-prodotti').innerText = count;
    document.getElementById('btn-ready-scan-page').style.display = count > 0 ? 'block' : 'none';
    document.getElementById('btn-ready-manual').style.display = count > 0 ? 'block' : 'none';
    aggiornaEvidenziati();

    const listaUl = document.getElementById('lista-prodotti-ul');
    listaUl.innerHTML = "";
    prodottiSelezionati.forEach(p => {
        const li = document.createElement('li');
        li.style.cssText = "background:white; padding:10px; margin-bottom:5px; border-radius:10px; display:flex; justify-content:space-between;";
        li.innerHTML = `<span>${n(p)}</span>`;
        listaUl.appendChild(li);
    });
    document.getElementById('empty-msg').style.display = count > 0 ? 'none' : 'block';
}

/* 5. FLUSSO COSTRUZIONE PROGETTI */
function apriSetupCostruzione() {
    chiudiModaleLista();
    const elenco = [...new Set(prodottiSelezionati)].map(n).join(", ");
    document.getElementById('setup-prodotti').textContent = elenco || t('noneYet');
    document.getElementById('modal-setup').style.display = 'block';
}

// "+ Add packaging" in the setup: open the product list, and come back to the setup when it is closed
let ritornoASetup = false;
function aggiungiDaSetup() {
    chiudiModale('modal-setup');
    ritornoASetup = true;
    apriModaleManuale();
}

// "← Change age, tools or packaging" in the results: back to the setup, with the choices kept
function tornaASetup() {
    chiudiModale('modal-progetti');
    apriSetupCostruzione();
}

/* 5b. MATCHING WITH THE PROJECT DATABASE (projects.js)
   A project is a match when: the child's age is one of its age groups, every tool it needs is ticked,
   and every packaging it needs is in the list (or an interchangeable one, see gruppiMateriali).
   "Almost there" = right age, exactly one tool or packaging missing. */
const gruppiMateriali = [
    ["Scatola dei cereali", "Scatola della pasta", "Scatola del tè"],   // thin card boxes (biscuit projects use metal tins, so not here)
    ["Cartone del latte", "Cartone del succo"],                                              // drink cartons
    ["Bottiglia acqua/bibita", "Bottiglia latte (rigida)"],                                  // plastic bottles
    ["Vasetto yogurt", "Contenitore gelato", "Vaschetta frutta"]                             // plastic tubs
];
const aliasProdotti = { "Scatola di cereali": "Scatola dei cereali" };

function tipoProdotto(id) {
    const scansionato = Object.values(databaseProdotti).find(p => p.nome === id);
    const tipo = scansionato ? scansionato.tipo : id;
    return aliasProdotti[tipo] || tipo;
}

// Which of the user's packaging covers a required one: the same, or one from its group (null = none)
function materialeDisponibile(richiesto, posseduti) {
    if (posseduti.includes(richiesto)) return richiesto;
    const gruppo = gruppiMateriali.find(g => g.includes(richiesto));
    return gruppo ? (posseduti.find(m => gruppo.includes(m)) || null) : null;
}

function valutaProgetti(eta, utensili, prodotti) {
    const posseduti = [...new Set(prodotti.map(tipoProdotto))];
    const perfetti = [], quasi = [];
    databaseProgetti.forEach(p => {
        if (!p.ages.includes(eta)) return;
        const mancanti = [], usati = [];
        p.materials.forEach(m => {
            const disp = materialeDisponibile(m, posseduti);
            if (disp) usati.push({ richiesto: m, usato: disp }); else mancanti.push(m);
        });
        p.tools.forEach(u => { if (!utensili.includes(u)) mancanti.push(u); });
        const voce = { progetto: p, usati, mancanti };
        if (mancanti.length === 0) perfetti.push(voce);
        else if (mancanti.length === 1 && usati.length > 0) quasi.push(voce);
    });
    // more of your packaging used first, then hand-classified projects, then simpler ones
    const manuale = p => p.classified === 'auto' ? 1 : 0;
    const ordine = (a, b) => b.usati.length - a.usati.length || manuale(a.progetto) - manuale(b.progetto) ||
        a.progetto.difficulty - b.progetto.difficulty || a.progetto.name.localeCompare(b.progetto.name);
    return { perfetti: perfetti.sort(ordine), quasi: quasi.sort(ordine).slice(0, 6) };
}

function schedaProgetto(voce) {
    const p = voce.progetto;
    // each of your items once (a group substitute can repeat an item already listed)
    const visti = new Set();
    const usati = voce.usati.filter(u => !visti.has(u.usato) && visti.add(u.usato))
        .map(u => u.usato === u.richiesto ? n(u.usato) : `${n(u.richiesto)} → ${n(u.usato)}`).join(", ");
    const div = document.createElement('div');
    div.className = 'suggestion';
    div.innerHTML = `
        <div class="suggestion-head"><strong></strong><span class="suggestion-side"><span class="suggestion-diff"></span></span></div>
        <p class="suggestion-line"><b>${t('uses')}:</b> <span class="s-uses"></span></p>
        ${p.extra ? `<p class="suggestion-line"><b>${t('alsoNeeds')}:</b> <span class="s-extra"></span></p>` : ''}
        ${voce.mancanti.length ? `<p class="suggestion-line suggestion-missing"><b>${t('missing')}:</b> <span class="s-miss"></span></p>` : ''}
        <div class="suggestion-actions">
            <a class="suggestion-link" target="_blank" rel="noopener"></a>
            ${voce.mancanti.length ? '' : `<button class="choice-btn add"></button>`}
        </div>`;
    div.querySelector('strong').textContent = p.name;
    impostaTestaScheda(div, p);
    div.querySelector('.s-uses').textContent = usati;
    if (p.extra) div.querySelector('.s-extra').textContent = p.extra;
    if (voce.mancanti.length) div.querySelector('.s-miss').textContent = voce.mancanti.map(n).join(", ");
    const a = div.querySelector('.suggestion-link'); a.href = p.url; a.textContent = t('instructions');
    const btn = div.querySelector('.choice-btn');
    if (btn) { btn.textContent = t('build'); btn.onclick = () => selezionaProgettoDb(p.id); }
    return div;
}

function mostraProgettiSuggeriti() {
    chiudiModale('modal-setup');
    const eta = document.getElementById('eta-bambino').value;
    const utensili = Array.from(document.querySelectorAll('#checklist-setup input:checked')).map(i => i.value);
    const { perfetti, quasi } = valutaProgetti(eta, utensili, prodottiSelezionati);

    const box = document.getElementById('suggested-projects');
    box.innerHTML = "";
    const titolo = (chiave) => { const h = document.createElement('h3'); h.className = 'suggest-title'; h.textContent = t(chiave); box.appendChild(h); };
    if (perfetti.length) {
        titolo('matchTitle');
        // show the first ones, the rest behind a "show more" button (a common combination can match 100+ projects)
        const PRIMI = 10;
        perfetti.slice(0, PRIMI).forEach(v => box.appendChild(schedaProgetto(v)));
        let resto = perfetti.slice(PRIMI);
        if (resto.length) {
            const altri = document.createElement('button');
            altri.className = 'action-btn secondary show-more';
            const aggiorna = () => { altri.textContent = t('showMore').replace('{n}', resto.length); };
            aggiorna();
            altri.onclick = () => {
                resto.slice(0, PRIMI).forEach(v => box.insertBefore(schedaProgetto(v), altri));
                resto = resto.slice(PRIMI);
                if (resto.length) aggiorna(); else altri.remove();
            };
            box.appendChild(altri);
        }
    }
    else { const pz = document.createElement('p'); pz.textContent = t('noMatch'); box.appendChild(pz); }
    if (quasi.length) { titolo('nearTitle'); quasi.forEach(v => box.appendChild(schedaProgetto(v))); }

    document.getElementById('modal-progetti').style.display = 'block';
}

// Difficulty ("Difficulty ●●○") and the favourite heart, shared by every project card
function impostaTestaScheda(div, p) {
    const diff = div.querySelector('.suggestion-diff');
    diff.innerHTML = `<small></small> <span></span>`;
    diff.querySelector('small').textContent = t('difficulty');
    diff.querySelector('span').textContent = "●".repeat(p.difficulty) + "○".repeat(3 - p.difficulty);
    const cuore = document.createElement('button');
    cuore.className = 'fav-btn';
    cuore.dataset.fav = p.id;
    cuore.onclick = (e) => { e.stopPropagation(); cambiaPreferito(p.id); };
    div.querySelector('.suggestion-side').appendChild(cuore);
    aggiornaCuore(cuore);
}

/* 5c. FAVOURITES (saved in this browser) */
let preferiti = [];
try { preferiti = JSON.parse(localStorage.getItem('scart-preferiti')) || []; } catch (e) { preferiti = []; }

function aggiornaCuore(btn) {
    const on = preferiti.includes(btn.dataset.fav);
    btn.textContent = on ? '♥' : '♡';
    btn.classList.toggle('on', on);
    btn.title = t(on ? 'favRemove' : 'favAdd');
    btn.setAttribute('aria-label', btn.title);
    btn.setAttribute('aria-pressed', on);
}

function cambiaPreferito(id) {
    preferiti = preferiti.includes(id) ? preferiti.filter(x => x !== id) : [...preferiti, id];
    try { localStorage.setItem('scart-preferiti', JSON.stringify(preferiti)); } catch (e) {}
    document.querySelectorAll('.fav-btn').forEach(b => { if (b.dataset.fav === id) aggiornaCuore(b); });
    if (navigator.vibrate) navigator.vibrate(15);
}

function apriPreferiti() {
    const box = document.getElementById('preferiti-lista');
    box.innerHTML = "";
    const lista = preferiti.map(id => databaseProgetti.find(p => p.id === id)).filter(Boolean);
    if (!lista.length) { const pz = document.createElement('p'); pz.textContent = t('noFav'); box.appendChild(pz); }
    else {
        const leg = document.createElement('p'); leg.className = 'suggest-note'; leg.innerHTML = t('diffLegend'); box.appendChild(leg);
        // most recently saved first; a removed one stays visible (heart empty) until the list is reopened, so it can be put back
        lista.reverse().forEach(p => box.appendChild(schedaRicerca(p)));
    }
    document.getElementById('modal-preferiti').style.display = 'block';
}

/* 5d. SEARCH ALL PROJECTS (name + age, packaging and difficulty filters) */
function schedaRicerca(p) {
    const div = document.createElement('div');
    div.className = 'suggestion';
    div.innerHTML = `
        <div class="suggestion-head"><strong></strong><span class="suggestion-side"><span class="suggestion-diff"></span></span></div>
        <p class="suggestion-line"><b>${t('ages')}:</b> <span class="s-ages"></span></p>
        <p class="suggestion-line"><b>${t('packaging')}:</b> <span class="s-pack"></span></p>
        ${p.tools.length ? `<p class="suggestion-line"><b>${t('tools')}:</b> <span class="s-tools"></span></p>` : ''}
        ${p.extra ? `<p class="suggestion-line"><b>${t('alsoNeeds')}:</b> <span class="s-extra"></span></p>` : ''}
        <div class="suggestion-actions"><a class="suggestion-link" target="_blank" rel="noopener"></a></div>`;
    div.querySelector('strong').textContent = p.name;
    impostaTestaScheda(div, p);
    div.querySelector('.s-ages').textContent = p.ages.join(", ");
    div.querySelector('.s-pack').textContent = p.materials.map(n).join(", ");
    if (p.tools.length) div.querySelector('.s-tools').textContent = p.tools.map(n).join(", ");
    if (p.extra) div.querySelector('.s-extra').textContent = p.extra;
    const a = div.querySelector('.suggestion-link'); a.href = p.url; a.textContent = t('instructions');
    return div;
}

function riempiSelect(id, opzioni) {
    const sel = document.getElementById(id), prima = sel.value;
    sel.innerHTML = "";
    opzioni.forEach(([v, testo]) => { const o = document.createElement('option'); o.value = v; o.textContent = testo; sel.appendChild(o); });
    if (opzioni.some(([v]) => v === prima)) sel.value = prima;
}

function apriRicerca() {
    riempiSelect('cerca-eta', [["", t('allAges')], ["3-5", t('age35')], ["6-8", t('age68')], ["9+", t('age9')]]);
    // only the packaging types that appear in at least one project, alphabetical in the current language
    const usati = new Set(databaseProgetti.flatMap(p => p.materials));
    const tipi = [...usati].map(m => [m, n(m)]).sort((a, b) => a[1].localeCompare(b[1]));
    riempiSelect('cerca-materiale', [["", t('allPackaging')], ...tipi]);
    riempiSelect('cerca-difficolta', [["", t('allDifficulties')], ["1", t('diff1')], ["2", t('diff2')], ["3", t('diff3')]]);
    document.getElementById('modal-ricerca').style.display = 'block';
    cercaProgetti();
}

function cercaProgetti() {
    const q = document.getElementById('cerca-testo').value.trim().toLowerCase();
    const eta = document.getElementById('cerca-eta').value;
    const mat = document.getElementById('cerca-materiale').value;
    const diff = document.getElementById('cerca-difficolta').value;
    const lista = databaseProgetti.filter(p =>
        (!q || p.name.toLowerCase().includes(q)) && (!eta || p.ages.includes(eta)) &&
        (!mat || p.materials.includes(mat)) && (!diff || String(p.difficulty) === diff)
    ).sort((a, b) => a.name.localeCompare(b.name));

    document.getElementById('cerca-conteggio').textContent = lista.length === 1 ? t('foundOne') : t('found').replace('{n}', lista.length);
    const box = document.getElementById('cerca-risultati');
    box.innerHTML = "";
    if (!lista.length) { const pz = document.createElement('p'); pz.textContent = t('noResults'); box.appendChild(pz); return; }
    const PRIMI = 20;
    lista.slice(0, PRIMI).forEach(p => box.appendChild(schedaRicerca(p)));
    let resto = lista.slice(PRIMI);
    if (resto.length) {
        const altri = document.createElement('button');
        altri.className = 'action-btn secondary show-more';
        const aggiorna = () => { altri.textContent = t('showMore').replace('{n}', resto.length); };
        aggiorna();
        altri.onclick = () => {
            resto.slice(0, PRIMI).forEach(p => box.insertBefore(schedaRicerca(p), altri));
            resto = resto.slice(PRIMI);
            if (resto.length) aggiorna(); else altri.remove();
        };
        box.appendChild(altri);
    }
}

function selezionaProgettoDb(id) {
    const p = databaseProgetti.find(x => x.id === id);
    selezionaProgetto(p.name, p.id);
}

function selezionaProgetto(nome, progettoId) {
    const utensili = Array.from(document.querySelectorAll('#checklist-setup input:checked')).map(i => i.value);
    const nuovaCreazione = {
        titolo: nome,
        progettoId: progettoId || null,
        data: new Date(),
        conAnno: false,
        eta: document.getElementById('eta-bambino').value,
        materiali: [...prodottiSelezionati],
        utensili: utensili
    };

    mieCreazioni.push(nuovaCreazione);
    prodottiSelezionati = [];
    aggiornaUIProdotti();
    aggiornaListaCreazioniUI();

    chiudiModale('modal-progetti');
    document.querySelector('[data-target="creazioni"]').click();
}

/* 6. GESTIONE CREAZIONI E DETTAGLI */
function aggiornaListaCreazioniUI() {
    const container = document.getElementById('main-creation-list');
    container.innerHTML = "";

    // Mostriamo i progetti dal più recente al più vecchio
    [...mieCreazioni].reverse().forEach((c) => {
        // Troviamo l'indice originale nell'array mieCreazioni per il dettaglio
        const originalIndex = mieCreazioni.indexOf(c);
        const li = document.createElement('li');
        li.style.cursor = "pointer";
        li.innerHTML = `<span class="item-name">${n(c.titolo)}</span><span class="item-date">${formattaData(c)}</span>`;
        li.onclick = () => apriDettaglioModale(originalIndex);
        container.appendChild(li);
    });
}

function apriDettaglioModale(index) {
    creazCorrenteIndex = index;
    const c = mieCreazioni[index];
    document.getElementById('det-titolo').innerText = n(c.titolo);
    document.getElementById('det-data').innerText = t('projectOf') + formattaData(c);
    document.getElementById('det-prodotti').innerText = c.materiali.map(n).join(", ");
    document.getElementById('det-eta').value = c.eta;
    const prog = c.progettoId && databaseProgetti.find(p => p.id === c.progettoId);
    const link = document.getElementById('det-link');
    link.style.display = prog ? 'block' : 'none';
    if (prog) { link.href = prog.url; link.textContent = t('detInstructions'); }

    const utensiliList = ["Colla", "Forbici", "Scotch", "Pennarelli", "Filo", "Pinzatrice", "Tempere", "Martello e chiodo", "Elastici", "Colla a caldo", "Taglierino"];
    const utCont = document.getElementById('det-utensili');
    utCont.innerHTML = "";
    utensiliList.forEach(u => {
        const checked = c.utensili.includes(u) ? "checked" : "";
        utCont.innerHTML += `<label><input type="checkbox" value="${u}" ${checked}> ${n(u)}</label>`;
    });

    document.getElementById('modal-dettaglio').style.display = 'block';
}

function salvaModificheDettaglio() {
    const c = mieCreazioni[creazCorrenteIndex];
    c.eta = document.getElementById('det-eta').value;
    c.utensili = Array.from(document.querySelectorAll('#det-utensili input:checked')).map(i => i.value);
    alert(t('saved'));
    chiudiModale('modal-dettaglio');
}

// Funzione per le creazioni degli altri (riceve la chiave di traduzione: others1/2/3)
function apriInfoAltri(chiave) {
    document.getElementById('altri-titolo').innerText = t(chiave);
    document.getElementById('modal-altri').style.display = 'block';
}

/* 7. UTILITY */
function popolaDatabaseManuale() {
    const container = document.getElementById('database-manuale-ul');
    container.innerHTML = "";
    Object.keys(databaseCategorie).forEach(cat => {
        const li = document.createElement('li');
        li.className = "accordion-item";
        li.style.marginBottom = "10px";
        li.innerHTML = `
            <div class="accordion-header" onclick="this.parentElement.classList.toggle('open')" style="background:#eee; padding:10px; border-radius:10px; display:flex; justify-content:space-between; cursor:pointer;">
                <strong>${n(cat)}<span class="cat-count" data-cat="${cat}"></span></strong> <span>▼</span>
            </div>
            <div class="accordion-content" style="display:none; padding:10px; background:#f9f9f9;">
                ${databaseCategorie[cat].map(prod => `
                    <div class="prod-row" data-prod="${prod}">
                        <span style="font-size:0.9rem;">${n(prod)} <b class="prod-count"></b></span>
                        <button class="btn-add-small" onclick="aggiungiManualmente('${prod.replace(/'/g, "\\'")}')">${t('add')}</button>
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(li);
    });
    aggiornaEvidenziati();
}

function toggleAccordion(element) {
    element.parentElement.classList.toggle('open');
}

function chiudiModale(id) {
    document.getElementById(id).style.display = 'none';
    // product list opened from the setup ("+ Add packaging"): go back to the setup
    if (id === 'modal-manuale' && ritornoASetup) { ritornoASetup = false; apriSetupCostruzione(); }
}
function apriModaleManuale() { document.getElementById('modal-manuale').style.display = 'block'; }
function chiudiModaleManuale() { chiudiModale('modal-manuale'); }
function apriModaleLista() { document.getElementById('modal-lista').style.display = 'block'; }
function chiudiModaleLista() { document.getElementById('modal-lista').style.display = 'none'; }
function annullaScansione() { document.getElementById('scan-result').style.display = 'none'; }
