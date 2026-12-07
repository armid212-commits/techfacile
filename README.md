# TechFacile — site statique prêt pour Google AdSense

Site en HTML/CSS/JS pur, responsive, sans dépendances ni installation.
Niche : **tech & astuces pratiques** (bon compromis trafic × RPM).

```
techfacile/
├── index.html
├── articles.html
├── a-propos.html
├── contact.html
├── confidentialite.html
├── mentions-legales.html
├── articles/            (10 guides originaux)
├── css/style.css
├── js/main.js
├── robots.txt
├── sitemap.a-configurer.xml   (à renommer une fois l'URL définitive connue)
├── CNAME.desactive            (à renommer en CNAME quand tu auras le domaine)
└── README.md
```

---

## 1. Personnaliser avant publication (important)

1. **`contact.html`** — ✅ configuré avec `armid212@gmail.com` et le nom Bougrour Khalid.
2. **`mentions-legales.html`** — ✅ nom, e-mail, adresse (Hay Sahra, El Ouatia, Tan-Tan, Maroc) et pays renseignés. Reste à indiquer le nom de l'hébergeur.
3. ✅ **Mode gratuit activé** : aucune balise canonical ne pointe vers un domaine non acheté. Le sitemap et le CNAME sont désactivés tant que tu n'as pas d'URL définitive.
4. **`confidentialite.html`** — adapte le texte si tu ajoutes un outil d'analyse d'audience (ex. Google Analytics).
5. **Domaine plus tard** : quand tu auras ton URL définitive, dis-moi, je rétablis les canonical, le `CNAME` et le `sitemap.xml`. AdSense accepte les sous-domaines GitHub Pages.

---

## 2. Mettre le site en ligne (gratuitement)

### Option A — GitHub Pages (recommandé)
1. Crée un compte GitHub et un dépôt public nommé `techfacile`.
2. Glisse tous les fichiers du dossier `techfacile` dans le dépôt (y compris `CNAME.desactive` et `sitemap.a-configurer.xml` : GitHub les ignorera).
3. Dans le dépôt : **Settings → Pages → Source : Deploy from a branch → main / root → Save**.
4. Ton site est disponible sur `https://TON-PSEUDO.github.io/techfacile/` — **c'est cette adresse que tu submit à AdSense**.
5. Plus tard, si tu achètes un domaine : renomme `CNAME.desactive` en `CNAME`, renomme le sitemap, rétablis la ligne Sitemap dans `robots.txt`, puis configure les DNS chez ton registrar :
   - `A` @ → `185.199.108.153`
   - `A` @ → `185.199.109.153`
   - `A` @ → `185.199.110.153`
   - `A` @ → `185.199.111.153`
   - `CNAME` www → `TON-PSEUDO.github.io`
6. Dans GitHub : **Settings → Pages → Custom domain** → ton domaine → coche **Enforce HTTPS**.
7. Préviens-moi : je rétablis les balises canonical et les URLs du sitemap.

### Option B — Netlify
1. Crée un compte sur Netlify.
2. Glisse le dossier `techfacile` entier sur la zone « Drop your folder here ».
3. Site en ligne immédiatement. Ajoute ton domaine dans **Domain settings**.

### Option C — Hébergeur classique
Envoie le contenu du dossier par FTP dans la racine publique (`public_html`, `www`, etc.).

---

## 3. Demander AdSense

1. Va sur https://www.google.com/adsense/ et connecte-toi avec un compte Google.
2. Saisis l'URL `https://TON-PSEUDO.github.io/techfacile/` et ton e-mail de contact (`armid212@gmail.com`). Les sous-domaines GitHub Pages sont acceptés.
3. Accepte les conditions et soumets la demande.
4. Google examine le site : contenu original, pages légales, navigation claire, absence de contenu interdit.
5. ✅ **10 articles de qualité sont déjà fournis**, soit le seuil recommandé pour postuler. Ajoute-en progressivement dans le même style après la mise en ligne.
6. Un refus est fréquent au premier essai : corrige les points signalés, ajoute du contenu, puis retente après quelques semaines.

---

## 4. Activer les publicités une fois accepté

Le site contient des emplacements réservés (`<div class="ad-slot">`) et des commentaires `<!-- PUBLICITÉ -->`.

1. Copie le script AdSense fourni par Google et colle-le dans le `<head>` de **toutes** les pages.
2. Ajoute la classe `ads-live` au `<body>` de chaque page :
   ```html
   <body class="ads-live">
   ```
3. Remplace chaque bloc `<!-- PUBLICITÉ : espace réservé... -->` par le code fourni par Google, par exemple :
   ```html
   <ins class="adsbygoogle"
        style="display:block"
        data-ad-client="ca-pub-XXXXXXXXXXXX"
        data-ad-slot="XXXXXXXXXX"
        data-ad-format="auto"
        data-full-width-responsive="true"></ins>
   <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
   ```
4. Tu peux aussi activer les **annonces automatiques** dans l'interface AdSense : dans ce cas, un seul script suffit et tu peux laisser les emplacements vides.

> Les blocs restent invisibles tant que `ads-live` n'est pas ajouté : tu peux donc publier le site avant acceptation sans afficher de faux espaces publicitaires.

---

## 5. Conseils pour être accepté et progresser

- **Contenu original** : n'importe pas des articles d'ailleurs et ne génère pas du texte automatique sans relecture humaine.
- **Régularité** : un à deux articles par semaine suffisent au début.
- **SEO** : cible une recherche précise par article, utilise le mot-clé dans le titre, le `<title>` et la `<meta description>`.
- **CTR** : place une annonce après l'introduction et une autre avant la FAQ, sans bloquer la lecture.
- **Mobile** : plus de la moitié du trafic vient du téléphone — le site est déjà responsive.
- **RPM** : la niche tech/finance paie mieux que le divertissement. Reste sur des sujets utiles.
- **Patience** : AdSense commence à générer des revenus stables après plusieurs mois de trafic régulier.

---

## 6. Vérification rapide

Ouvre `index.html` dans un navigateur et clique sur tous les liens. Aucun ne doit mener à une page 404.
Tu peux aussi lancer un petit serveur local :

```powershell
python -m http.server 8000
```

Puis ouvre `http://localhost:8000`.
