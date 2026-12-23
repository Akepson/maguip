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
- `photoLeft` et `photoRight` : les chemins ou URL des deux photos ;
- `photoLeftAlt` et `photoRightAlt` : une description utile des photos ;
- `audioUrl` : le chemin ou l'URL d'un fichier audio que tu peux partager.

Laisse les champs facultatifs vides tant que les bons éléments ne sont pas prêts. Le site conserve alors ses emplacements illustrés.

## Parcours

1. Saisir le code secret.
2. Découvrir l'écran des trois surprises.
3. Ouvrir les tulipes.
4. Écouter la chanson.
5. Lire la lettre.
6. Arriver à l'écran final, avec la possibilité de recommencer.

## Quelques règles pour la suite

- **Humanité avant les grandes formules :** privilégier des phrases qu'on pourrait vraiment dire à voix haute.
- **Pas de faux souvenirs :** les détails personnels doivent venir de toi. On pourra les intégrer quand tu me les donneras.
- **Fidélité à la vidéo :** conserver le parcours, l'ambiance rose et les principaux éléments visuels avant d'ajouter des idées qui changeraient le concept.
- **Simplicité :** pas de dépendance ni de framework ajouté sans raison.
- **Accessibilité :** garder une navigation utilisable au clavier, des libellés compréhensibles et des animations réduites quand l'appareil le demande.

## À savoir

Le code à quatre chiffres est une petite porte symbolique, pas une protection de sécurité : il est vérifiable côté navigateur. Ne l'utilise pas pour protéger des informations privées.

Cette version reproduit les écrans et interactions visibles dans la vidéo. Elle ne contient pas les photos, le code secret, ni le fichier audio originaux, car ces éléments ne sont pas fournis dans la vidéo.
