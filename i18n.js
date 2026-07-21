// i18n.js - Centralized Internationalization Dictionary for Human Support Finder
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.HSF_I18N = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const translations = {
    en: {
      title: "Human Support Finder",
      subtitle: "Fastest path to support",
      statusDirect: "Direct contact found",
      statusPath: "Support path found",
      statusVerify: "Needs verification",
      statusNone: "No support path found",

      searchWarning: "Search results detected. Contacts found here may come from third-party pages. Open the official support page to verify them.",
      homepageNotice: "Open the official support page first.",

      emptyDirectTitle: "No direct support contact found on this page.",
      emptyDirectSub: "Try opening a Help, Support, Contact, Refund, Returns, Complaint, or Cancellation page.",

      secStatus: "Status",
      secBestNextStep: "Best Next Step",
      secDirectContacts: "Direct Contacts",
      secSupportLinks: "Useful Support Links",
      secHiddenFaq: "Hidden FAQ / Accordions",
      secActions: "Actions",
      secSupportProject: "Support the Project",

      btnOpenBestLink: "Open best link",
      btnUnfoldFaqs: "Unfold FAQs",
      btnHighlight: "Highlight contacts",
      btnCopySummary: "Copy support summary",
      btnSupportWork: "☕ Support my work",
      btnOptions: "⚙️ Options",
      btnScanNow: "⚡ Scan current page",
      btnDisableDomain: "Disable on this site",
      btnEnableDomain: "Enable on this site",

      supportNotice: "Support link is not configured yet. Set it in Options.",
      copied: "✅ Copied to clipboard!",

      confHigh: "High confidence",
      confMed: "Medium confidence",
      confLow: "Low confidence",

      badgeOfficial: "Official-looking",
      badgeSameDomain: "Same domain",
      badgeSearchResult: "Search result",
      badgeThirdParty: "Third-party",
      badgeVerify: "Needs verification",

      // Categories & Next Step Labels
      catSupportAssistant: "Support Assistant",
      catSignForSupport: "Sign in for Support",
      catContactUs: "Contact Us",
      catSubmitRequest: "Submit Request",
      catTalkAgent: "Talk to an Agent",
      catLiveChat: "Live Chat",
      catRefundPolicy: "Refund Policy",
      catReturns: "Returns",
      catComplaint: "Complaint / Claim",
      catCancel: "Cancel / Resiliate",
      catSupportHome: "Official Support Center",
      catFaq: "FAQ / Knowledge Base",

      pageSearchEngine: "Search Engine",
      pageHomepage: "Homepage / Store",
      pageSupportHelp: "Support / Help Center",
      pageFaq: "FAQ Page",
      pageRefundReturns: "Refund / Returns Page",
      pageContact: "Contact Page",
      pageLoginAccount: "Login / Account Page",
      pageArticleKb: "Knowledge Base Article",
      pageGeneral: "General Web Page"
    },
    fr: {
      title: "Human Support Finder",
      subtitle: "Le chemin le plus rapide vers l'aide",
      statusDirect: "Contact direct trouvé",
      statusPath: "Chemin d'assistance trouvé",
      statusVerify: "Vérification requise",
      statusNone: "Aucun chemin d'assistance",

      searchWarning: "Résultats de recherche détectés. Les contacts peuvent provenir de sites tiers. Ouvrez la page officielle pour vérifier.",
      homepageNotice: "Ouvrez d'abord la page d'assistance officielle.",

      emptyDirectTitle: "Aucun contact direct trouvé sur cette page.",
      emptyDirectSub: "Essayez d'ouvrir une page Aide, Support, Contact, Remboursement, Retour ou Annulation.",

      secStatus: "Statut",
      secBestNextStep: "Meilleure action recommandée",
      secDirectContacts: "Contacts directs",
      secSupportLinks: "Liens d'assistance utiles",
      secHiddenFaq: "FAQ / Accordéons masqués",
      secActions: "Actions",
      secSupportProject: "Soutenir le projet",

      btnOpenBestLink: "Ouvrir le meilleur lien",
      btnUnfoldFaqs: "Déplier les FAQ",
      btnHighlight: "Surligner les contacts",
      btnCopySummary: "Copier le résumé d'assistance",
      btnSupportWork: "☕ Soutenir mon travail",
      btnOptions: "⚙️ Options",
      btnScanNow: "⚡ Scanner la page actuelle",
      btnDisableDomain: "Désactiver sur ce site",
      btnEnableDomain: "Activer sur ce site",

      supportNotice: "Le lien de soutien n'est pas encore configuré. Définissez-le dans les Options.",
      copied: "✅ Copié dans le presse-papier !",

      confHigh: "Confiance élevée",
      confMed: "Confiance moyenne",
      confLow: "Confiance faible",

      badgeOfficial: "Officiel",
      badgeSameDomain: "Même domaine",
      badgeSearchResult: "Résultat de recherche",
      badgeThirdParty: "Domaine tiers",
      badgeVerify: "À vérifier",

      // Categories & Next Step Labels
      catSupportAssistant: "Assistant d'aide",
      catSignForSupport: "Se connecter pour l'aide",
      catContactUs: "Nous contacter",
      catSubmitRequest: "Envoyer une demande",
      catTalkAgent: "Parler à un conseiller",
      catLiveChat: "Chat en direct",
      catRefundPolicy: "Politique de remboursement",
      catReturns: "Retours d'article",
      catComplaint: "Réclamation / Litige",
      catCancel: "Annulation / Résiliation",
      catSupportHome: "Centre d'aide officiel",
      catFaq: "FAQ / Base de connaissances",

      pageSearchEngine: "Moteur de recherche",
      pageHomepage: "Page d'accueil / Boutique",
      pageSupportHelp: "Centre d'aide / Support",
      pageFaq: "Page FAQ",
      pageRefundReturns: "Page Remboursements / Retours",
      pageContact: "Page de contact",
      pageLoginAccount: "Page de connexion / Compte",
      pageArticleKb: "Article d'assistance",
      pageGeneral: "Page web générale"
    }
  };

  function getLang(langCode) {
    if (!langCode || langCode === 'auto') {
      const navLang = (typeof navigator !== 'undefined' && navigator.language) ? navigator.language.toLowerCase() : 'en';
      return navLang.startsWith('fr') ? 'fr' : 'en';
    }
    return langCode === 'fr' ? 'fr' : 'en';
  }

  function getText(key, langCode) {
    const lang = getLang(langCode);
    const dict = translations[lang] || translations.en;
    return dict[key] || translations.en[key] || key;
  }

  return {
    getLang,
    getText,
    translations
  };
}));
