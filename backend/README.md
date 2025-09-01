# Timezone Application

Une application Spring Boot pour la gestion des fuseaux horaires avec conversion de dates et heures.

## Fonctionnalités

- **API REST** pour la gestion des fuseaux horaires (CRUD)
- **Conversion de dates/heures** entre différents fuseaux horaires
- **Interface web** simple accessible à la racine
- **Base de données H2** en mémoire avec console d'administration
- **Validation** des données d'entrée

## Endpoints API

### Gestion des fuseaux horaires

- `GET /api/timezone` - Récupérer tous les fuseaux horaires
- `GET /api/timezone/{id}` - Récupérer un fuseau horaire par ID
- `POST /api/timezone` - Créer un nouveau fuseau horaire
- `PUT /api/timezone/{id}` - Mettre à jour un fuseau horaire
- `DELETE /api/timezone/{id}` - Supprimer un fuseau horaire

### Conversion

- `GET /api/timezone/convert?date_time=YYYY-MM-DDTHH:mm:ss&zone_code=Zone/Code` - Convertir une date/heure vers tous les fuseaux horaires enregistrés

### Interface web

- `GET /` - Page d'accueil de l'application

### Console H2

- `GET /h2-console` - Console d'administration de la base de données H2

## Prérequis

- **Java 24** ou version supérieure
- **Maven 3.6+** (ou utiliser le wrapper Maven inclus)
- **Docker** (optionnel, pour l'exécution en conteneur)

## Installation et lancement

### Option 1: Lancement sans Docker

#### 1. Cloner le projet

```bash
git clone <url-du-repository>
cd timezone
```

#### 2. Compiler et lancer l'application

```bash
# Avec Maven installé
mvn clean spring-boot:run

# Ou avec le wrapper Maven (recommandé)
./mvnw clean spring-boot:run     # Linux/Mac
mvnw.cmd clean spring-boot:run   # Windows
```

#### 3. Accéder à l'application

- **Application web**: http://localhost:8080
- **API REST**: http://localhost:8080/api/timezone
- **Console H2**: http://localhost:8080/h2-console
  - URL JDBC: `jdbc:h2:mem:timezonedb`
  - Utilisateur: `root`
  - Mot de passe: `root`

### Option 2: Lancement avec Docker

#### 1. Construire l'image Docker

```bash
docker build -t timezone-app .
```

#### 2. Lancer le conteneur

```bash
docker run -p 8080:8080 timezone-app
```

#### 3. Accéder à l'application

- **Application web**: http://localhost:8080
- **API REST**: http://localhost:8080/api/timezone
- **Console H2**: http://localhost:8080/h2-console

### Option 3: Lancement avec Docker Compose (optionnel)

Créer un fichier `docker-compose.yml` :

```yaml
version: "3.8"
services:
  timezone-app:
    build: .
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=docker
```

Puis lancer :

```bash
docker-compose up --build
```

## Exemples d'utilisation de l'API

### Créer un fuseau horaire

```bash
curl -X POST http://localhost:8080/api/timezone \
  -H "Content-Type: application/json" \
  -d '{
    "label": "Paris",
    "zone_code": "Europe/Paris"
  }'
```

### Récupérer tous les fuseaux horaires

```bash
curl http://localhost:8080/api/timezone
```

### Convertir une date/heure

```bash
curl "http://localhost:8080/api/timezone/convert?date_time=2024-01-15T14:30:00&zone_code=Europe/Paris"
```

## Configuration

La configuration de l'application se trouve dans `src/main/resources/application.properties` :

- **Port**: 8080 (par défaut)
- **Base de données**: H2 en mémoire
- **Profil de logs**: Affichage des requêtes SQL activé

## Structure du projet

```
src/
├── main/
│   ├── java/com/toadev/timezone/
│   │   ├── controllers/     # Contrôleurs REST
│   │   ├── dtos/           # Objets de transfert de données
│   │   ├── entities/       # Entités JPA
│   │   ├── exception/      # Gestion des exceptions
│   │   ├── mappers/        # Mappers MapStruct
│   │   ├── repositories/   # Repositories JPA
│   │   └── utils/          # Utilitaires
│   └── resources/
│       ├── application.properties
│       └── static/         # Ressources statiques
└── test/                   # Tests unitaires
```

## Technologies utilisées

- **Spring Boot 3.5.5** - Framework principal
- **Spring Data JPA** - Persistance des données
- **H2 Database** - Base de données en mémoire
- **MapStruct** - Mapping entre objets
- **Lombok** - Réduction du code boilerplate
- **Spring Boot Validation** - Validation des données
- **Maven** - Gestion des dépendances

## Développement

### Tests

````bash
# Exécuter tous les tests
./mvnw test

### Packaging

```bash
# Créer un JAR exécutable
./mvnw clean package

# Le JAR sera généré dans target/timezone-0.0.1-SNAPSHOT.jar
````
