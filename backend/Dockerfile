# Utiliser une image Java 21 comme base
FROM openjdk:21-jdk-slim

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers Maven
COPY pom.xml .
COPY mvnw .
COPY mvnw.cmd .
COPY .mvn .mvn

# Donner les permissions d'exécution au wrapper Maven
RUN chmod +x ./mvnw

# Télécharger les dépendances (pour optimiser le cache Docker)
RUN ./mvnw dependency:go-offline -B

# Copier le code source
COPY src ./src

# Exécuter les tests et construire l'application
RUN ./mvnw clean test
RUN ./mvnw package -DskipTests

# Exposer le port 8080
EXPOSE 8080

# Définir la commande de démarrage
CMD ["java", "-jar", "target/timezone-0.0.1-SNAPSHOT.jar"]
