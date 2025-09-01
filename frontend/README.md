# Timezone Frontend

Une application web moderne pour gérer et visualiser les fuseaux horaires, construite avec Next.js 15, React 19, TypeScript et Tailwind CSS.

## 🚀 Fonctionnalités

- **Gestion des fuseaux horaires** : Ajouter, modifier et supprimer des fuseaux horaires
- **Affichage en temps réel** : Heure locale pour chaque fuseau horaire
- **Convertisseur d'heures** : Conversion entre différents fuseaux horaires
- **Interface moderne** : Design responsive avec Tailwind CSS et shadcn/ui
- **Gestion d'état** : Zustand pour la gestion des popups et de l'état global

## 🛠️ Technologies utilisées

- **Frontend** : Next.js 15, React 19, TypeScript
- **Styling** : Tailwind CSS 4, shadcn/ui
- **Gestion d'état** : Zustand
- **Requêtes HTTP** : Axios
- **Icônes** : Lucide React
- **Conteneurisation** : Docker

## 📋 Prérequis

### Pour le développement local

- Node.js 18+
- npm ou yarn
- Git

### Pour Docker

- Docker
- Docker Compose

## 🚀 Installation et lancement

### Option 1 : Développement local (Debian/Linux)

#### 1. Installation des dépendances système

```bash
# Mettre à jour le système
sudo apt update && sudo apt upgrade -y

# Installer Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Vérifier l'installation
node --version
npm --version

# Installer Git si nécessaire
sudo apt install git -y
```

#### 2. Cloner et configurer le projet

```bash
# Cloner le repository
git clone <votre-repo-url>
cd timezone-frontend

# Installer les dépendances
npm install

# Créer le fichier d'environnement (optionnel)
cp .env.example .env.local
# Éditer .env.local pour configurer l'URL de l'API
```

#### 3. Lancer l'application

```bash
# Mode développement
npm run dev

# Ou mode production
npm run build
npm start
```

L'application sera accessible sur `http://localhost:3000`

### Option 2 : Avec Docker

#### 1. Installation de Docker (Debian/Linux)

```bash
# Mettre à jour le système
sudo apt update

# Installer les prérequis
sudo apt install apt-transport-https ca-certificates curl gnupg lsb-release -y

# Ajouter la clé GPG officielle de Docker
curl -fsSL https://download.docker.com/linux/debian/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

# Ajouter le repository Docker
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/debian $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null

# Installer Docker
sudo apt update
sudo apt install docker-ce docker-ce-cli containerd.io -y

# Installer Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Ajouter l'utilisateur au groupe docker
sudo usermod -aG docker $USER

# Redémarrer la session ou exécuter
newgrp docker
```

#### 2. Lancer avec Docker Compose

```bash
# Cloner le repository
git clone <votre-repo-url>
cd timezone-frontend

# Lancer l'application
docker-compose up -d

# Vérifier que le conteneur fonctionne
docker-compose ps
```

#### 3. Lancer avec Docker directement

```bash
# Construire l'image
docker build -t timezone-frontend .

# Lancer le conteneur
docker run -d -p 3000:3000 --name timezone-app timezone-frontend
```

L'application sera accessible sur `http://localhost:3000`

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env.local` à la racine du projet :

```env
# URL de l'API backend
API_URL=http://localhost:8080

# Port de l'application (optionnel)
PORT=3000
```

### Configuration de l'API

L'application est configurée pour communiquer avec une API backend. Assurez-vous que votre API backend :

- Écoute sur le port 8080 (ou modifiez `API_URL` dans `.env.local`)
- Expose les endpoints suivants :
  - `GET /api/timezone` - Liste des fuseaux horaires
  - `GET /api/timezone/:id` - Détails d'un fuseau horaire
  - `POST /api/timezone` - Créer un fuseau horaire
  - `PUT /api/timezone/:id` - Modifier un fuseau horaire
  - `DELETE /api/timezone/:id` - Supprimer un fuseau horaire

## 📁 Structure du projet

```
timezone-frontend/
├── src/
│   ├── app/                 # Pages et layout Next.js
│   │   ├── store.ts         # Store Zustand
│   │   └── page.tsx         # Page principale
│   ├── components/          # Composants React
│   │   ├── ui/             # Composants UI (shadcn/ui)
│   │   └── use/            # Composants réutilisables
│   └── lib/                # Utilitaires
├── public/                 # Assets statiques
├── Dockerfile             # Configuration Docker
├── docker-compose.yml     # Configuration Docker Compose
└── package.json           # Dépendances et scripts
```

## 🛠️ Scripts disponibles

```bash
# Développement
npm run dev          # Lance le serveur de développement

# Production
npm run build        # Construit l'application
npm start           # Lance l'application en production

# Qualité du code
npm run lint        # Vérifie le code avec ESLint
```

## 🐳 Commandes Docker utiles

```bash
# Voir les logs
docker-compose logs -f

# Arrêter l'application
docker-compose down

# Reconstruire l'image
docker-compose build --no-cache

# Accéder au conteneur
docker exec -it timezone-frontend sh
```

## 🔍 Dépannage

### Problèmes courants

1. **Port déjà utilisé** : Changez le port dans `docker-compose.yml` ou arrêtez le service qui utilise le port 3000
2. **Erreur de connexion à l'API** : Vérifiez que l'API backend est en cours d'exécution et accessible
3. **Problèmes de permissions Docker** : Assurez-vous que votre utilisateur est dans le groupe docker

### Logs et débogage

```bash
# Voir les logs de l'application
docker-compose logs timezone-frontend

# Voir les logs en temps réel
docker-compose logs -f timezone-frontend

# Vérifier l'état des conteneurs
docker-compose ps
```

## 📝 Contribution

1. Fork le projet
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/AmazingFeature`)
3. Committez vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 🤝 Support

Pour toute question ou problème, veuillez ouvrir une issue sur GitHub.
