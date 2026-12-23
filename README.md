# Une petite surprise — Maguip ♡

Ce dépôt contient une première reproduction de l'expérience visible dans la vidéo de référence : un code à quatre chiffres, puis trois petites surprises (des tulipes, une chanson et une lettre), avant un écran final.

L'idée n'est pas de remplir la page de grandes déclarations toutes faites. Les phrases doivent sonner comme si elles venaient vraiment de la personne qui offre le cadeau. On garde donc des mots simples, chaleureux et naturels, et on n'invente pas de souvenirs à la place du couple.

## Lancer le site

Aucune installation n'est nécessaire pour cette première version : ouvre simplement `index.html` dans un navigateur récent. Le fichier charge `styles.css` et `app.js`.

## Personnaliser le contenu

Dans `app.js`, vers le début du fichier, repère `APP_CONFIG` :

- `secretCode` : le code à quatre chiffres ;
- `recipientName` : le prénom ou le petit surnom de la personne ;
- `senderName` : le prénom ou le surnom de la personne qui offre le cadeau ;
- `sharedMemory` : un souvenir réel à glisser dans la lettre ;
- `photoLeft`, `photoRight` et `photoMemory` : les chemins des trois photos dans `assets/` ;
- `photoLeftAlt` et `photoRightAlt` : une description utile des deux photos affichées dans les cadres ;
- `spotifyTrackId` et `spotifyUrl` : l'identifiant et le lien du morceau Spotify. La page playlist utilise le lecteur officiel Spotify.

Laisse les champs facultatifs vides tant que les bons éléments ne sont pas prêts. Le site conserve alors ses emplacements illustrés.

## Parcours

1. Enter the four-digit secret code.
2. Reach the “You unlocked it” screen with four wrapped gifts.
3. Pick a gift and open the animated box.
4. Discover the tulips.
5. Listen to the song through the Spotify player.
6. Read “A Letter From My Heart”.
7. Fill in the wishes for the relationship and the birthday wishlist.
8. Reach the final screen, with the option to start again.

## Quelques règles pour la suite

- **Humanité avant les grandes formules :** privilégier des phrases qu'on pourrait vraiment dire à voix haute.
- **Pas de faux souvenirs :** les détails personnels doivent venir de toi. On pourra les intégrer quand tu me les donneras.
- **Fidélité à la vidéo :** conserver le parcours, l'ambiance rose et les principaux éléments visuels avant d'ajouter des idées qui changeraient le concept.
- **Simplicité :** pas de dépendance ni de framework ajouté sans raison.
- **Accessibilité :** garder une navigation utilisable au clavier, des libellés compréhensibles et des animations réduites quand l'appareil le demande.

## À savoir

Le code à quatre chiffres est une petite porte symbolique, pas une protection de sécurité : il est vérifiable côté navigateur. Ne l'utilise pas pour protéger des informations privées.

Cette version reprend les écrans et interactions visibles dans la vidéo. Les photos personnelles fournies par Lou sont maintenant rangées dans `assets/`. Le morceau est intégré avec le lecteur Spotify officiel ; il nécessite une connexion et peut être ouvert dans Spotify.


## Decisions confirmed

These are the current product decisions and should guide future changes:

- **Interface language:** English. Keep every visible interface label, hint, button, status and navigation item in English.
- **Art direction:** faithful to the supplied video reference. Preserve the soft pink palette, romantic scrapbook feeling, handwritten-style headings, heart-shaped photo frames, bouquet, vinyl record and letter presentation.
- **Scope:** reproduce the reference first. Do not introduce a new visual concept, extra sections, unrelated effects or unnecessary dependencies.
- **Writing:** natural, warm and specific. Avoid generic AI-sounding declarations, exaggerated claims and invented relationship details. Personal facts must come from the project owner.
- **Implementation:** maintain a lightweight HTML/CSS/JavaScript project. Prefer small, understandable changes and check the existing flow before changing it.

## Reference-first visual checklist

When refining the screens, compare them against the video and keep the same sequence:

1. Four-digit passcode screen.
2. Unlock confirmation with three gift choices.
3. Tulips / flower reveal.
4. Playlist with a vinyl record.
5. Personal letter.
6. Final “Always & forever” screen.

A change is only considered an improvement when it makes the recreation more faithful, more usable or more personal without changing the reference's character.


## Personalisation actuelle

Les informations fournies pour la surprise sont déjà enregistrées dans `app.js` :

- Recipient: **My Shadow**
- Signature: **Lou**
- Secret code: **0508**
- Spotify track: [Open in Spotify](https://open.spotify.com/track/6QKpHmO41jkd9pTp0FfmHs)

Les trois images partagées ont été ajoutées dans `assets/` et sont utilisées dans les cadres photo et la page des tulipes. Le champ `sharedMemory` reste vide pour le moment : il sera rempli uniquement avec un souvenir réel choisi par Lou.

## Public repository notice

This repository is public by choice. The three photos and all source files are therefore publicly accessible. The four-digit code is stored in client-side JavaScript and is only a playful entrance to the surprise, not a security feature. Do not store private messages, sensitive documents, or anything that should remain confidential here.


## Publish a live preview with GitHub Pages

This project is a plain static website, so it can be published directly from the repository root.

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **main** and folder **/(root)**, then click **Save**.
4. After GitHub finishes publishing, open: https://akepson.github.io/maguip/

The repository already includes `.nojekyll`; no build step or package installation is needed. The site and its photos will be public.


## Four gifts and the opening sequence

The unlocked screen now shows four wrapped boxes. Selecting a box opens a short gift-opening screen with an animated lid before revealing its content:

- Flowers: the tulip bouquet and the shared photo.
- Music: the selected Spotify track.
- Letter: **A Letter From My Heart**, following the visual structure and wording from the supplied video reference.
- Wishes: two questions for My Shadow — wishes for the relationship and a birthday wishlist — plus an optional note.

The wishes form is intentionally client-side only. It does not send answers to a server or write them into this public repository. My Shadow can use the native share sheet where supported, copy the text, or download a plain-text note to send to Lou.

Because the repository is public, personal answers should never be pasted into source files or committed to GitHub.
