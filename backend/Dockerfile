# Build + runtime simple
FROM node:20-alpine
WORKDIR /app

# Copiar package y lock para usar cache
COPY package*.json ./
RUN npm ci --only=production

# Copiar código
COPY . .

ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "server.js"]
