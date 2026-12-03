# 📚 IFocus – Gestion intelligente des études

## 2. Objectifs

L'application doit permettre à chaque étudiant de :

- Créer son compte personnel.
- Enregistrer ses matières et ses examens.
- Organiser son planning de révision.
- Gérer ses devoirs et ses tâches.
- Utiliser un minuteur Pomodoro.
- Suivre son temps de travail.
- Consulter ses statistiques et sa progression.

---

## 3. Fonctionnalités de l'application

### 3.1. Authentification et profil

Chaque étudiant possède son propre compte.

- [x] Inscription avec nom, e-mail et mot de passe.
- [x] Création de compte avec Firebase Authentication.
- [ ] Connexion.
- [ ] Déconnexion.
- [ ] Gestion du profil.
- [ ] Modification du profil.
- [ ] Mot de passe oublié.
- [ ] Protection des routes.
- [ ] Séparation des données entre utilisateurs.

### 3.2. Dashboard

Le Dashboard est la page principale après la connexion.

Il doit afficher :
- Message de bienvenue.
- Nombre de tâches à réaliser.
- Nombre de tâches terminées.
- Prochaines échéances.
- Temps d'étude de la journée.
- Progression générale.
- Accès rapide au Pomodoro.

**État :** À développer.

### 3.3. Gestion des matières

L'étudiant peut enregistrer les matières qu'il étudie.

- [ ] Ajouter une matière.
- [ ] Modifier une matière.
- [ ] Supprimer une matière.
- [ ] Consulter les tâches associées.
- [ ] Consulter le temps consacré à chaque matière.

Informations d'une matière :
- Nom.
- Description.
- Couleur.
- Date d'examen éventuelle.

**État :** À développer.

### 3.4. Gestion des tâches

L'étudiant peut gérer ses devoirs, exercices et activités scolaires.

- [ ] Ajouter une tâche.
- [ ] Modifier une tâche.
- [ ] Supprimer une tâche.
- [ ] Marquer une tâche comme terminée.
- [ ] Filtrer les tâches.
- [ ] Trier par date limite.
- [ ] Filtrer par priorité et par matière.

Informations d'une tâche :
- Titre.
- Description.
- Matière associée.
- Date limite.
- Priorité : faible, moyenne ou élevée.
- Statut : à faire, en cours ou terminée.

**État :** À développer.

### 3.5. Planning intelligent

Cette fonctionnalité permet de construire un planning de révision adapté à l'étudiant.

L'étudiant renseigne :
- Ses matières.
- Les dates de ses examens.
- Ses disponibilités.
- Le temps consacré aux révisions.

L'application propose ensuite un planning organisé.

- [ ] Enregistrer les disponibilités.
- [ ] Générer automatiquement un planning.
- [ ] Répartir les séances par matière.
- [ ] Prioriser les examens proches.
- [ ] Afficher les séances par jour.
- [ ] Modifier les séances.
- [ ] Marquer une séance comme terminée.

**État :** À développer.

### 3.6. Minuteur Pomodoro

Cette fonctionnalité aide l'étudiant à rester concentré.

Méthode proposée :
- 25 minutes de travail.
- 5 minutes de pause.
- Après 4 sessions, une pause longue de 15 à 30 minutes.

Fonctionnalités :
- [ ] Démarrer le minuteur.
- [ ] Mettre en pause.
- [ ] Reprendre.
- [ ] Réinitialiser.
- [ ] Sélectionner la matière étudiée.
- [ ] Enregistrer les sessions terminées.
- [ ] Consulter l'historique.
- [ ] Personnaliser les durées.

**État :** À développer.

### 3.7. Statistiques et progression

Cette partie permet à l'étudiant de visualiser ses efforts.

- [ ] Afficher le temps d'étude quotidien.
- [ ] Afficher le temps d'étude hebdomadaire.
- [ ] Afficher le nombre de tâches terminées.
- [ ] Calculer le taux de réalisation.
- [ ] Afficher le temps consacré par matière.
- [ ] Afficher l'évolution de la progression.

Graphiques possibles :
- Temps d'étude par jour.
- Répartition du temps par matière.
- Progression des objectifs.

**État :** À développer.

### 3.8. Notifications et rappels

- [ ] Rappeler les échéances des tâches.
- [ ] Signaler les prochaines séances.
- [ ] Rappeler les examens à venir.
- [ ] Signaler la fin d'une session Pomodoro.

**État :** À développer.

---

## 4. Parcours utilisateur

Le fonctionnement général attendu :

1. L'étudiant ouvre IFocus.
2. Il crée un compte ou se connecte.
3. Il accède au Dashboard.
4. Il ajoute ses matières.
5. Il enregistre ses examens et ses disponibilités.
6. Il crée ses tâches et ses devoirs.
7. Il génère son planning de révision.
8. Il réalise ses séances avec Pomodoro.
9. Il consulte ses statistiques et sa progression.

---

## 5. Pages de l'application

| Page | Rôle |
|---|---|
| Login | Connexion |
| Register | Création de compte |
| Dashboard | Vue générale de l'activité |
| Matières | Gestion des matières |
| Tâches | Gestion des devoirs et activités |
| Planning | Organisation des révisions |
| Pomodoro | Minuteur de concentration |
| Statistiques | Suivi de la progression |
| Profil | Informations et paramètres |

---

## 6. Technologies utilisées

| Technologie | Utilisation |
|---|---|
| Ionic Vue | Interface mobile |
| Vue.js 3 | Framework frontend |
| TypeScript | Typage du code |
| Vite | Serveur de développement |
| Capacitor 8 | Fonctionnalités natives mobiles |
| Firebase Authentication | Gestion des utilisateurs |
| Cloud Firestore | Base de données |

**Remarque :** Le projet utilise Firebase comme backend. Le dossier `api/` est conservé dans la structure du projet, mais il n'est pas encore utilisé pour les fonctionnalités actuelles.

---

## 7. Structure du projet

```text
app-mobile/
│
├── api/
│
├── app/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── router/
│   │   ├── services/
│   │   │   └── firebase.ts
│   │   ├── theme/
│   │   └── views/
│   │       ├── auth/
│   │       │   ├── LoginPage.vue
│   │       │   └── RegisterPage.vue
│   │       └── ...
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── .nvmrc
```

---

## 8. Installation du projet

### Prérequis

- Node.js 24.23.0
- npm
- Git
- Un compte Firebase

### Récupérer le projet

```bash
git clone URL_DU_DEPOT
cd app-mobile
```

### Installer les dépendances

```bash
cd app
npm install
```

### Lancer l'application

```bash
npm run dev
```

---

## 9. Configuration Firebase

Le projet utilise le projet Firebase :

`ifocus-c3ad3`

Services utilisés :
- Firebase Authentication.
- Cloud Firestore.

Le fichier de configuration se trouve dans :

`app/src/services/firebase.ts`

Chaque développeur doit disposer de la configuration Firebase du projet.

Les règles Firestore doivent garantir que chaque utilisateur accède uniquement à ses propres données.

Ne jamais partager de fichiers de compte de service ou de clés privées.

---

## 10. Organisation du travail avec Git

La branche principale de développement est `dev`.

Avant de commencer :

```bash
git switch dev
git pull origin dev
```

Créer une branche pour chaque nouvelle fonctionnalité :

```bash
git switch -c nom-de-la-fonctionnalite
```

Après les modifications :

```bash
git add .
git commit -m "feat: description de la fonctionnalite"
git push origin nom-de-la-fonctionnalite
```

Les fonctionnalités terminées seront ensuite fusionnées dans `dev`.

---

## 11. État global du projet

### Déjà réalisé

- [x] Initialisation du projet Ionic Vue.
- [x] Configuration de TypeScript.
- [x] Installation de Capacitor.
- [x] Configuration Firebase.
- [x] Configuration de Firebase Authentication.
- [x] Création de la page de connexion (interface).
- [x] Création de la page d'inscription.
- [x] Validation des champs d'inscription.
- [x] Création réelle des comptes Firebase.
- [x] Enregistrement du nom dans le profil Firebase.

### En cours

- [ ] Finalisation du design des pages d'authentification.

### À réaliser

- [ ] Fonctionnement complet de la connexion.
- [ ] Déconnexion.
- [ ] Redirection après authentification.
- [ ] Protection des routes.
- [ ] Gestion du profil.
- [ ] Gestion des matières.
- [ ] Gestion des tâches.
- [ ] Planning intelligent.
- [ ] Minuteur Pomodoro.
- [ ] Statistiques.
- [ ] Notifications.
- [ ] Tests et corrections.
- [ ] Préparation de la version mobile finale.

---

## 12. Priorités de développement

Ordre conseillé pour avancer :

1. Terminer l'authentification.
2. Mettre en place la navigation et la protection des pages.
3. Développer le Dashboard.
4. Développer la gestion des matières.
5. Développer la gestion des tâches.
6. Développer le planning intelligent.
7. Développer le Pomodoro.
8. Développer les statistiques.
9. Ajouter les notifications.
10. Effectuer les tests et finaliser l'application.

---

## 13. Vision finale

IFocus doit devenir un véritable assistant personnel pour les études.

L'étudiant doit pouvoir retrouver dans une seule application tout ce dont il a besoin pour organiser son travail, planifier ses révisions, rester concentré et mesurer ses progrès.

**L'objectif final : étudier plus efficacement grâce à une meilleure organisation.**