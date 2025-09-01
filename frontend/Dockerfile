# Utiliser l'image Node.js officielle comme base
FROM node:18-alpine AS base

# Installer les dépendances nécessaires
RUN apk add --no-cache libc6-compat

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de configuration des dépendances
COPY package.json package-lock.json* ./

# Étape de développement
FROM base AS deps
# Installer les dépendances
RUN npm ci --only=production

# Étape de build
FROM base AS builder
# Copier les fichiers de configuration des dépendances
COPY package.json package-lock.json* ./
# Installer toutes les dépendances (incluant devDependencies)
RUN npm ci

# Copier le code source
COPY . .

# Variable d'environnement pour l'API (peut être surchargée)
ENV API_URL=http://backend:8080

# Construire l'application
RUN npm run build

# Étape de production
FROM base AS runner
WORKDIR /app

# Créer un utilisateur non-root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copier les dépendances de production
COPY --from=deps /app/node_modules ./node_modules
# Copier les fichiers construits
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next

# Changer les permissions
RUN chown -R nextjs:nodejs /app
USER nextjs

# Exposer le port
EXPOSE 3000

# Variable d'environnement pour l'API
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Commande de démarrage
CMD ["npm", "start"]
