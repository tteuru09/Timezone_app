# Application Timezone

Une application de gestion des fuseaux horaires avec un backend Spring Boot et un frontend Next.js.

## 🚀 Lancement avec Docker Compose (Recommandé)

La façon la plus simple de lancer l'application complète :

```bash
docker-compose up --build
```

L'application sera accessible sur :

- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8080

Pour arrêter l'application :

```bash
docker-compose down
```

## 🔧 Lancement Séparé

Si vous préférez lancer les services individuellement :

### Backend (Spring Boot)

#### Prérequis

- Java 21 ou supérieur
- Maven

#### Commandes

```bash
cd backend

# Lancer en mode développement
./mvnw spring-boot:run

# Ou construire et lancer le JAR
./mvnw clean package
java -jar target/timezone-0.0.1-SNAPSHOT.jar
```

Le backend sera accessible sur http://localhost:8080

#### Tests

```bash
cd backend
./mvnw test
```

### Frontend (Next.js)

#### Prérequis

- Node.js 18 ou supérieur
- npm

#### Commandes

```bash
cd frontend

# Installer les dépendances
npm install

# Lancer en mode développement
npm run dev

# Ou construire et lancer en production
npm run build
npm start
```

Le frontend sera accessible sur http://localhost:3000

#### Tests

```bash
cd frontend
npm test
```

## 📝 Configuration

### Variables d'environnement

#### Frontend

- `API_URL` : URL du backend (par défaut : http://localhost:8080)

#### Backend

Les configurations sont dans `backend/src/main/resources/application.properties`

## 🐳 Docker uniquement

### Backend seul

```bash
cd backend
docker build -t timezone-backend .
docker run -p 8080:8080 timezone-backend
```

### Frontend seul

```bash
cd frontend
docker build -t timezone-frontend .
docker run -p 3000:3000 timezone-frontend
```

## 📚 API Documentation

Une fois le backend lancé, l'API est accessible sur http://localhost:8080

## 🎯 Accès rapide

- **Application complète** : `docker-compose up --build`
- **Frontend seulement** : `cd frontend && npm run dev`
- **Backend seulement** : `cd backend && ./mvnw spring-boot:run`
