# NOBTK · نوبتك

**Ton tour, sans attendre.** Application de file d'attente pour les barbiers au Maroc : les clients prennent leur ticket depuis leur téléphone, suivent leur place en direct et sont prévenus avant leur tour. Le barbier appuie sur « Terminé » et le client suivant passe automatiquement.

## Les liens

| Page | Lien | Pour qui |
|---|---|---|
| Application client | https://mcloviinn777.github.io/nobtk/ | Les clients (lien du QR code en vitrine) |
| Tableau du barbier | https://mcloviinn777.github.io/nobtk/#barber | Le barbier (code du salon demandé) |
| Écran TV du salon | https://mcloviinn777.github.io/nobtk/#screen | La télé du salon |
| Démo (client + barbier) | https://mcloviinn777.github.io/nobtk/#demo | Présentations |
| Formulaire d'inscription | https://mcloviinn777.github.io/nobtk/inscription.html | Les barbiers qui veulent NOBTK |
| Tableau de bord admin | https://mcloviinn777.github.io/nobtk/admin.html | Toi (connexion email) |
| APK Android du barbier | https://github.com/mcloviinn777/nobtk/releases/latest | Le téléphone du barbier |

## Comment c'est construit

- `web/` : le site (HTML/JS, sans installation). Publié automatiquement sur GitHub Pages à chaque modification.
- `web/config.js` : connexion Firebase et salon par défaut (`shopId`). Aucun code ici : ce fichier est public.
- `web/secure.js` : création des codes salon. `web/vendor/` : bibliothèques hébergées sur le site (plus de CDN).
- `android/` : l'application Android du barbier, une fenêtre plein écran sur le tableau du barbier. L'APK est construit automatiquement par GitHub Actions et publié dans **Releases**.
- `firestore.rules` : les règles de sécurité de la base Firebase (copie de celles en ligne).

## Les données (Firebase Firestore)

- `owners/{uid}` : le compte propriétaire. À créer à la main dans Firebase, aucune page ne peut l'écrire.
- `members/{uid}` : le compte de chaque salon (créé par le tableau de bord admin).
- `shops/{shopId}` : carte publique et réglages du salon.
- `shops/{shopId}/tickets` : la file publique (numéros et heures seulement).
- `shops/{shopId}/private` : prénom, téléphone et photo de chaque ticket (salon et propriétaire seulement).
- `shops/{shopId}/clients` et `days` : absences et totaux du jour (salon et propriétaire seulement).
- `shops/{shopId}/turns` et `links` : anti-spam et lien iPhone.
- `shopProfiles`, `signups` : lisibles seulement par le propriétaire.

## Changer le code barbier ou ajouter un salon

Tableau de bord admin › Salons › Profil › « Nouveau code ». L'ancien code est coupé tout de suite sur tous les téléphones.

## Limites

- Le tableau du barbier doit être ouvert pour que les clients soient placés au fauteuil : un client ne peut plus se placer lui-même.
- Les alertes s'affichent quand le client a la page NOBTK ouverte (ou installée). Des notifications sur téléphone verrouillé demandent Firebase Cloud Messaging.
