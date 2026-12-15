/*
  Liste des applications affichées sur la page d'accueil BVM Pay (index.html).

  Pour ajouter une application : copiez le bloc de BCL Downloader, collez-le
  après lui (séparé par une virgule) et changez les valeurs. Rien d'autre à
  modifier dans index.html.

  Champs :
    id          identifiant court, sans espace
    icon        un emoji (ou un caractère) pour l'icône
    name        nom de l'application (identique dans toutes les langues)
    platform    ex. "Android 7.0+"
    version     version de secours, affichée si la version automatique échoue
    versionUrl  (facultatif) fichier version.json avec "versionName"
    releasesApi (facultatif) API GitHub "releases/latest", essayée si versionUrl échoue
    page        page de détails de l'application
    download    lien du bouton "Télécharger" (une ancre de la page ou un lien)
    text        textes en fr / ht / en : desc (description) et tag (prix)

  Aucune clé, aucun token, aucun mot de passe dans ce fichier : il est public.
*/
window.BVM_APPS = [
  {
    id: "bcl",
    icon: "⬇",
    name: "BCL Downloader",
    platform: "Android 7.0+",
    version: "1.8",
    versionUrl: "https://raw.githubusercontent.com/HeliBerlynot/BCL-Downloader-releases/main/version.json",
    releasesApi: "https://api.github.com/repos/HeliBerlynot/BCL-Downloader-releases/releases/latest",
    page: "bcl.html",
    download: "#download",
    text: {
      fr: { desc: "Enregistrez vos vidéos en MP4 et votre musique en MP3 ou M4A, avec des sous-titres traduits automatiquement.", tag: "Gratuit + Premium" },
      ht: { desc: "Anrejistre videyo w yo an MP4 ak mizik ou an MP3 oswa M4A, ak soutit tradui otomatikman.", tag: "Gratis + Premium" },
      en: { desc: "Save your videos as MP4 and your music as MP3 or M4A, with automatically translated subtitles.", tag: "Free + Premium" }
    }
  }
];
