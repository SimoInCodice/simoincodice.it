import 'https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.3.1/dist/cookieconsent.umd.js';

CookieConsent.run({
    guiOptions: {
        consentModal: {
            layout: "box",
            position: "bottom left",
            equalWeightButtons: true,
            flipButtons: false
        },
        preferencesModal: {
            layout: "box",
            position: "right",
            equalWeightButtons: true,
            flipButtons: false
        }
    },
    categories: {
        necessary: {
            readOnly: true
        },
        functionality: {},
        analytics: {}
    },
    language: {
        default: "it",
        autoDetect: "document",
        translations: {
            en: {
                consentModal: {
                    title: "Hello traveller, it's cookie time!",
                    description: "We use cookies to make this website work, to understand how it is used and to show you relevant ads.",
                    acceptAllBtn: "Accept all",
                    acceptNecessaryBtn: "Reject all",
                    showPreferencesBtn: "Manage preferences",
                    footer: "<a href=\"#link\">Privacy Policy</a>\n<a href=\"#link\">Terms and conditions</a>"
                },
                preferencesModal: {
                    title: "Consent Preferences Center",
                    acceptAllBtn: "Accept all",
                    acceptNecessaryBtn: "Reject all",
                    savePreferencesBtn: "Save preferences",
                    closeIconLabel: "Close modal",
                    serviceCounterLabel: "Service|Services",
                    sections: [
                        {
                            title: "Cookie Usage",
                            description: "We use cookies to make this website work and to improve your experience. You can choose which categories to allow below and change your choice at any time. For more details, read our <a href=\"#link\" class=\"cc__link\">Privacy Policy</a>."
                        },
                        {
                            title: "Strictly Necessary Cookies <span class=\"pm__badge\">Always Enabled</span>",
                            description: "These cookies are essential for the website to work properly, for example to keep you signed in or to remember your cookie preferences. They cannot be disabled.",
                            linkedCategory: "necessary"
                        },
                        {
                            title: "Functionality Cookies",
                            description: "These cookies remember your choices, such as your language or region, to give you a more personal experience. Disabling them may break some features.",
                            linkedCategory: "functionality"
                        },
                        {
                            title: "Analytics Cookies",
                            description: "These cookies collect anonymous information about how visitors use the website, such as the pages visited and the time spent on them, so we can improve it.",
                            linkedCategory: "analytics"
                        },
                        {
                            title: "More information",
                            description: "If you have any questions about our cookie policy or your choices, please <a class=\"cc__link\" href=\"#yourdomain.com\">contact us</a>."
                        }
                    ]
                }
            },
            it: {
                consentModal: {
                    title: "Ciao viaggiatore, è tempo di biscotti!",
                    description: "Utilizziamo i cookie per far funzionare questo sito, capire come viene utilizzato e mostrarti annunci pertinenti.",
                    acceptAllBtn: "Accetta tutto",
                    acceptNecessaryBtn: "Rifiuta tutto",
                    showPreferencesBtn: "Gestisci preferenze",
                    footer: "<a href=\"#link\">Informativa sulla privacy</a>\n<a href=\"#link\">Termini e condizioni</a>"
                },
                preferencesModal: {
                    title: "Centro preferenze per il consenso",
                    acceptAllBtn: "Accetta tutto",
                    acceptNecessaryBtn: "Rifiuta tutto",
                    savePreferencesBtn: "Salva le preferenze",
                    closeIconLabel: "Chiudi la finestra",
                    serviceCounterLabel: "Servizi",
                    sections: [
                        {
                            title: "Utilizzo dei Cookie",
                            description: "Utilizziamo i cookie per far funzionare questo sito e migliorare la tua esperienza. Qui sotto puoi scegliere quali categorie consentire e modificare la tua scelta in qualsiasi momento. Per maggiori dettagli, leggi la nostra <a href=\"#link\" class=\"cc__link\">Informativa sulla privacy</a>."
                        },
                        {
                            title: "Cookie Strettamente Necessari <span class=\"pm__badge\">Sempre Attivati</span>",
                            description: "Questi cookie sono indispensabili per il corretto funzionamento del sito, ad esempio per mantenere l'accesso o ricordare le tue preferenze sui cookie. Non possono essere disattivati.",
                            linkedCategory: "necessary"
                        },
                        {
                            title: "Cookie di Funzionalità",
                            description: "Questi cookie ricordano le tue scelte, come la lingua o la regione, per offrirti un'esperienza più personalizzata. Disattivandoli, alcune funzionalità potrebbero non essere disponibili.",
                            linkedCategory: "functionality"
                        },
                        {
                            title: "Cookie Analitici",
                            description: "Questi cookie raccolgono informazioni anonime su come i visitatori utilizzano il sito, come le pagine visitate e il tempo trascorso su di esse, per aiutarci a migliorarlo.",
                            linkedCategory: "analytics"
                        },
                        {
                            title: "Ulteriori informazioni",
                            description: "Per qualsiasi domanda sulla nostra politica sui cookie o sulle tue scelte, <a class=\"cc__link\" href=\"#yourdomain.com\">contattaci</a>."
                        }
                    ]
                }
            }
        }
    }
});