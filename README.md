# EDITH – Ton IA de révision

EDITH aide à réviser du CP aux études supérieures avec des exercices, des jeux éducatifs, des grosses évaluations et un coach. Elle est pensée pour les élèves dys : gros boutons, rien à faire glisser, lecture à voix haute, pas de chrono imposé.

**Un projet de Waël, avec l'aide de Claude.**
EDITH © 2026 Waël. Tous droits réservés : pas de copie ni de modification sans l'accord de l'auteur.

---

## Ce que contient ce dossier

| Fichier | À quoi il sert |
|---|---|
| `index.html` | L'application EDITH complète |
| `manifest.webmanifest` | La carte d'identité de l'appli (nom, icône, couleurs) pour l'installer sur un téléphone ou un ordinateur |
| `sw.js` | Permet à EDITH de s'ouvrir même sans Internet |
| `icons/` | Les icônes de l'application |

---

## 1. Mettre EDITH sur GitHub (environ 10 minutes)

> GitHub demande d'avoir au moins 13 ans : le compte doit être celui d'un parent.

1. Aller sur **github.com** et se connecter, ou créer un compte.
2. Cliquer sur **+** en haut à droite, puis sur **New repository**.
3. Nom du dépôt : `edith`. Choisir **Public**, puis cliquer sur **Create repository**.
4. Sur la page du dépôt, cliquer sur **uploading an existing file**.
5. Glisser **tout le contenu** de ce dossier : `index.html`, `manifest.webmanifest`, `sw.js`, `README.md` et le dossier `icons`. Le dossier `icons` doit garder son nom.
6. Cliquer sur **Commit changes**.

## 2. Mettre EDITH en ligne avec GitHub Pages

1. Dans le dépôt, ouvrir **Settings**, puis **Pages** (menu de gauche).
2. Dans **Source**, choisir **Deploy from a branch**.
3. Choisir la branche **main** et le dossier **/ (root)**, puis cliquer sur **Save**.
4. Attendre une à deux minutes, puis recharger la page. L'adresse d'EDITH s'affiche, du type :
   `https://votre-pseudo.github.io/edith/`

## 3. Installer EDITH comme une application

- **Android (Chrome)** : ouvrir l'adresse, toucher le menu ⋮, puis **Installer l'application** (ou **Ajouter à l'écran d'accueil**).
- **iPhone / iPad (Safari)** : ouvrir l'adresse, toucher **Partager**, puis **Sur l'écran d'accueil**.
- **Ordinateur (Chrome ou Edge)** : ouvrir l'adresse, puis cliquer sur l'icône **Installer** à droite de la barre d'adresse.

EDITH s'ouvre alors en plein écran, avec son icône, comme une vraie application, et elle fonctionne aussi hors connexion.

## 4. Mettre à jour EDITH

Pour installer une nouvelle version, il suffit de remplacer `index.html` dans le dépôt (**Add file**, puis **Upload files**, puis **Commit changes**). Les téléphones récupèrent la nouvelle version à la prochaine ouverture avec Internet.

Si une nouvelle version change aussi `sw.js`, la ligne `const CACHE = 'edith-v11-2'` doit changer de nom (par exemple `edith-v12`) pour que tout le monde reçoive bien la mise à jour.

---

## Différences avec la version Claude

Sur claude.ai, EDITH utilise l'IA de Claude. Sur GitHub, elle fonctionne toute seule, sans compte :

| Fonction | Sur claude.ai | Sur GitHub |
|---|---|---|
| Exercices, jeux, éval, badges, boutique, flamme, missions, analyse, mode focus | ✓ | ✓ |
| Exercices créés par l'IA sur n'importe quelle leçon | ✓ | Exercices d'exemple |
| Edi qui répond aux questions, bilan et analyse par l'IA, plan de la semaine par l'IA | ✓ | Version sans IA (plan automatique) |
| Scanner une leçon en photo | ✓ | ✗ |
| Lecture à voix haute | Voix d'EDITH | Voix de l'appareil |
| Rappel quotidien dans l'agenda | ✓ | ✓ |
| Sauvegarde des points | Sur le compte Claude | Dans le navigateur de l'appareil |
| Classe verrouillée pour l'année | Sur le compte | Dans le navigateur : elle peut sauter si on efface les données du navigateur |

Pour avoir l'IA sur GitHub aussi, il faudrait un petit serveur qui garde une clé d'API secrète. Une clé d'API ne doit jamais être mise directement dans `index.html`, car tout le monde pourrait la lire.

## Aller plus loin : le Play Store et l'App Store

Pour publier EDITH dans les magasins d'applications, le site **pwabuilder.com** transforme l'adresse GitHub Pages en application Android ou iPhone. Il faut ensuite un compte développeur Google Play ou Apple, qui est payant et réservé aux adultes.
