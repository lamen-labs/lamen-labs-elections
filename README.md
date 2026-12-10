# Élection du bureau de Lámɛn Labs

Ouvrir `index.html` directement dans un navigateur. La section **Postes et candidats** permet de sélectionner un membre, d’ouvrir sa fiche et d’ajouter sa candidature. Le bulletin et les résultats s’actualisent au-dessous, dans la section **Vote**. L’aperçu démarre avec les candidatures indiquées dans `initialCandidates` dans [profiles.js](profiles.js). Les données de test restent dans l’onglet. La liste d’aperçu ne constitue pas la liste officielle des électeurs.

La date `closesAt` dans [profiles.js](profiles.js) détermine le compte à rebours et l’heure de clôture affichée à Paris. La page ferme ses formulaires selon l’horloge de l’appareil.

## Scrutin avec des comptes GitHub

Le membre vérifie son bulletin sur le site, puis le confirme sur GitHub avec son propre compte. Le texte déposé sur GitHub est chiffré. L’automatisation contrôle le compte, la date de dépôt et les postes pour lesquels le membre a déjà voté. Une fois le traitement terminé, **Actualiser** charge le nouveau décompte et verrouille le nom confirmé dans cet onglet. Les choix restent chiffrés dans le journal, même si le scrutin publie les totaux et les noms des votants par poste.

Le premier bulletin accepté associe le compte GitHub au nom choisi. Un compte ne peut ensuite voter que sous ce nom, et un autre compte ne peut pas le reprendre. GitHub authentifie le compte. Le choix du nom parmi les membres de [profiles.js](profiles.js) repose sur la confiance. Le secret `ELECTION_PRIVATE_KEY` contient la clé RSA privée au format PEM. Sa clé publique SPKI encodée en base64 va dans `github.publicKey`. L’automatisation publie le journal chiffré et les résultats dans la branche `registre-scrutin`. La date du dépôt sur GitHub fait foi pour la clôture.

Activer `ELECTION_ENABLED` dans les variables Actions et lancer **Décompte du scrutin** une première fois pour vérifier le registre. Une fois le registre disponible, `github.enabled` ouvre le mode GitHub sur le site.

## Ancien registre Google facultatif

1. Créer un Google Sheet privé et ouvrir **Extensions → Apps Script**. Y coller le contenu de [Code.gs](apps-script/Code.gs), puis exécuter `setupElection` depuis l’éditeur pour créer les onglets.
2. Dans **Membres**, ajouter uniquement les membres autorisés. Utiliser un identifiant stable par personne, par exemple `frejus-laleye`. Pour afficher une fiche existante, reprendre la clé correspondante dans [profiles.js](profiles.js). Les autres fiches peuvent y être ajoutées avec leur portrait dans `assets/portraits/`. Le nom affiché vient du registre officiel.
3. Ajouter les candidatures initiales confirmées dans **Candidatures**, avec le poste et l’identifiant du membre. Les clés de poste sont `president`, `vice`, `secretariat`, `tresorerie`, `science`, `technique` et `communication`.
4. Déployer le script en **application Web**, exécutée en tant que propriétaire et accessible aux membres via le site. Avec le parcours sans connexion retenu pour le scrutin, le point d’accès Web doit accepter les requêtes anonymes. Le registre Sheets lui-même reste privé.
5. Inscrire l’URL de déploiement qui se termine par `/exec` dans `endpoint` dans [profiles.js](profiles.js). Publier la racine du dépôt avec GitHub Pages, puis vérifier depuis l’URL publiée qu’une candidature et un bulletin de test peuvent être envoyés et relus avant d’ouvrir le scrutin réel.

## Conduire le scrutin

Dans **Paramètres**, laisser `phase` à `ouvert` pendant les candidatures et le vote, puis passer à `termine` pour bloquer les deux opérations et laisser les résultats visibles. Retirer les données de test avant l’ouverture et utiliser un registre distinct pour chaque scrutin.

Une suggestion confirmée s’ajoute au poste sans possibilité de suppression depuis le site. Le registre bloque les doublons à ce même poste. Le menu **Voter en tant que** repose sur la confiance. Le navigateur conserve le nom choisi après le premier vote de la session. Le registre conserve un bulletin par membre et accepte une seule voix par poste, en faveur d’un candidat inscrit à ce poste. Un poste sans candidature s’ouvre au vote dès le premier ajout. Les membres qui ont déjà voté peuvent alors compléter leur bulletin pour ce poste.

Le site affiche les totaux et les noms des votants à côté de chaque poste. Seuls les organisateurs ayant accès au Google Sheet peuvent consulter les bulletins individuels.

Les portraits d’Ange Mikaël Mousse et de Vincent Zossou proviennent de leurs pages de présentation. [Site personnel d’Ange Mikaël Mousse](https://sites.google.com/view/amousse/bio) · [Séminaire AFRICAI de Vincent Zossou](https://africai.org/2025/08/16/africai-journal-club-august-26-2025/)
