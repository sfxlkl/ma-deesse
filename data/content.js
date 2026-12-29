/* ============================================
   CONTENT.JS — Configuration centrale
   10 surnoms uniques, jamais répétés
   ============================================ */

const CONTENT = {

    // ---------- MÉTADONNÉES ----------
    meta: {
        nickname: "Ma Déesse",
        slogan: "Chaque page, une nouvelle raison de t'aimer.",
        author: "Ton amoureux."
    },

    // ---------- PAGE D'ACCUEIL ----------
    home: {
        title: "MA DÉESSE",
        subtitle: "J'ai quelque chose à te montrer...",
        button: "OUVRIR TON CADEAU"
    },

    // ---------- 10 DÉCOUVERTES PROGRESSIVES ----------
       discoveries: [
        {
            step: "01",
            word: "UNIQUE",
            image: "images/qualities/unique.jpeg",
            alt: "Photo unique",
            compliment: "Il existe des personnes qu'on ne peut pas remplacer. Tu es l'une d'elles.",
            memo: "Ma perle rare, tu es unique. Pas « une parmi d'autres » — unique. Et mon cœur l'a compris avant même que je sache le dire. Love."
        },
        {
            step: "02",
            word: "TA PRÉSENCE",
            image: "images/qualities/presence.jpeg",
            alt: "Photo présence",
            compliment: "Ta présence possède cette capacité de rendre les moments ordinaires plus beaux.",
            memo: "Ma douce lumière, quand tu es là, tout devient plus doux. Même le silence. Surtout le silence. Love."
        },
        {
            step: "03",
            word: "TON SOURIRE",
            image: "images/qualities/sourire.jpeg",
            alt: "Photo sourire",
            compliment: "Ton sourire est l'une des plus belles choses qui me soient arrivées cette année.",
            memo: "Mon étoile préférée, ton sourire est mon endroit préféré au monde. Je pourrais le regarder sans fin et ne jamais m'en lasser. Love."
        },
        {
            step: "04",
            word: "TA BEAUTÉ",
            image: "images/qualities/beaute.jpeg",
            alt: "Photo beauté",
            compliment: "Tu es tellement marrante, tu es peut-être folle, mais moi, je t'aime comme tu es, car tu es la seule et unique dans mon cœur.",
            memo: "Ma reine silencieuse, tu es belle de cette beauté qui ne se maquille pas, qui ne se force pas. Celle qui vient de toi, entière. Love."
        },
        {
            step: "05",
            word: "TA DOUCEUR",
            image: "images/qualities/douceur.jpeg",
            alt: "Photo douceur",
            compliment: "Je veux que cet amour reste à jamais dans nos cœurs, inoubliable, peu importe ce qui pourrait arriver.",
            memo: "Mon refuge secret, ta douceur me désarme. Elle me rappelle qu'aimer, ce n'est pas se battre — c'est se laisser porter. Love."
        },
        {
            step: "06",
            word: "TA SINGULARITÉ",
            image: "images/qualities/singularite.jpeg",
            alt: "Photo singularité",
            compliment: "Je t'adore comme tu es, car de toute façon, à n'importe quel moment et à n'importe quelle heure, tu es magnifique.",
            memo: "Ma merveille interdite, tu ne ressembles à personne. Et c'est précisément pour ça que mon cœur t'a reconnue. Love."
        },
        {
            step: "07",
            word: "TON IMPORTANCE",
            image: "images/qualities/importance.jpeg",
            alt: "Photo importance",
            compliment: "Je ne suis peut-être pas capable de remplacer ton père et ton oncle, mais je ferai de mon mieux pour te rendre heureuse.",
            memo: "Mon trésor précieux, tu comptes pour moi. Plus que les mots ne savent le dire, plus que je n'oserai jamais l'avouer à voix haute. Love."
        },
        {
            step: "08",
            word: "TON REGARD",
            image: "images/qualities/regard.jpeg",
            alt: "Photo regard",
            compliment: "Tu es la lumière qui illumine mes journées. Chaque fois que je rentre et que je trouve un appel de toi, mon sourire revient.",
            memo: "Ma déesse éternelle, quand tu me regardes, le monde s'arrête — et il n'y a plus que nous. Love."
        },
        {
            step: "09",
            word: "TON ÉNERGIE",
            image: "images/qualities/energie.jpeg",
            alt: "Photo énergie",
            compliment: "Tu le sais déjà, c'est ma photo préférée. Donc, c'est simplement pour te dire que je t'aime.",
            memo: "Mon soleil personnel, ton énergie est une lumière. Elle éclaire mes jours, même les plus sombres. Love."
        },
        {
            step: "10",
            word: "TON CŒUR",
            image: "images/qualities/coeur.jpeg",
            alt: "Photo cœur",
            compliment: "Ton cœur est la plus belle chose que j'ai appris à connaître.",
            memo: "Ma destinée, ton cœur est ma plus belle découverte. Merci de m'avoir laissé y entrer. Love, pour toujours."
        }
    ],

      // ---------- GALERIE (9 photos + 5 vidéos) ----------
    memories: [
        { type: "image", src: "images/memories/photo-01.jpeg", alt: "Souvenir 1", caption: "Un instant précieux", date: "" },
        { type: "image", src: "images/memories/photo-02.jpeg", alt: "Souvenir 2", caption: "À jamais gravé", date: "" },
        { type: "video", src: "images/memories/video-01.mp4", caption: "Un moment en mouvement", date: "" },
        { type: "image", src: "images/memories/photo-03.jpeg", alt: "Souvenir 3", caption: "Un doux souvenir", date: "" },
        { type: "image", src: "images/memories/photo-04.jpeg", alt: "Souvenir 4", caption: "Rien qu'à nous", date: "" },
        { type: "video", src: "images/memories/video-02.mp4", caption: "Un souvenir vivant", date: "" },
        { type: "image", src: "images/memories/photo-05.jpeg", alt: "Souvenir 5", caption: "Ce moment-là", date: "" },
        { type: "image", src: "images/memories/photo-06.jpeg", alt: "Souvenir 6", caption: "Inoubliable", date: "" },
        { type: "video", src: "images/memories/video-03.mp4", caption: "À revoir sans fin", date: "" },
        { type: "image", src: "images/memories/photo-07.jpeg", alt: "Souvenir 7", caption: "Un éclat de bonheur", date: "" },
        { type: "image", src: "images/memories/photo-08.jpeg", alt: "Souvenir 8", caption: "Toujours dans mon cœur", date: "" },
        { type: "video", src: "images/memories/video-04.mp4", caption: "Un moment suspendu", date: "" },
        { type: "image", src: "images/memories/photo-09.jpeg", alt: "Souvenir 9", caption: "Un petit bonheur", date: "" },
        { type: "video", src: "images/memories/video-05.mp4", caption: "Pour toujours", date: "" }
    ],

    // ---------- LETTRE D'AMOUR ----------
    letter: {
        title: "MA CHÈRE DÉESSE,",
        date: "",
        paragraphs: [
            "Il y a des choses qu'on n'arrive pas à dire à voix haute, et qui méritent pourtant d'être écrites.",
            "Tu es entrée dans ma vie d'une façon que je n'aurais jamais pu imaginer. Depuis, chaque jour a une saveur différente, plus lumineuse, plus douce.",
            "Je ne sais pas ce que l'avenir nous réserve. Mais je sais une chose : je suis heureux de chaque instant passé à tes côtés, et j'espère qu'il y en aura beaucoup d'autres.",
            "Merci d'être toi. Merci pour ta douceur, ta force, ton sourire. Merci pour tout ce que tu apportes sans même t'en rendre compte.",
            "Si un jour tu doutes, relis ces mots. Et souviens-toi que tu comptes énormément pour moi."
        ],
        signature: "Ton amoureux Harlens."
    },

    // ---------- 5 MESSAGES SECRETS ----------
    secrets: [
        { id: 1, icon: "✉", title: "Une petite enveloppe", hint: "Clique pour ouvrir", message: "Tu es la première pensée de ma journée et la dernière avant de dormir. Et surtout mon plus grand Bonheur" },
        { id: 2, icon: "📷", title: "Une photographie", hint: "Retourne-la", message: "Chaque photo avec toi raconte une histoire que je veux garder pour toujours." },
        { id: 3, icon: "🔴", title: "Un sceau de cire", hint: "Brise-le", message: "Il y a des secrets qui ne se disent qu'avec le cœur. Celui-ci en fait partie." },
        { id: 4, icon: "🎴", title: "Une carte", hint: "Tire-la", message: "Si je devais recommencer, je choisirais encore toi. Sans hésiter." },
        { id: 5, icon: "📄", title: "Une page pliée", hint: "Déplie-la", message: "Tu es ma plus belle rencontre. Et je n'ai pas fini de te le dire." }
    ],

    // ---------- SURPRISE FINALE ----------
    surprise: {
        quotes: [
            "If I had to choose again, I would still choose you.",
            "No matter how many times life gives me the chance, my heart would still find its way to you."
        ],
        finalLine: "TU SERAS TOUJOURS MA DÉESSE.",
        finalSub: "FOREVER SPECIAL TO ME. ❤️"
    },

    // ---------- MUSIQUE ----------
    music: {
        src: "music/romantic-track.mp3",
        title: "Notre musique"
    }
};

window.CONTENT = CONTENT;