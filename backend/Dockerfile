FROM node:20-alpine

# Установка OpenSSL
RUN apk add --no-cache openssl

WORKDIR /app

# Копируем package.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm install

# Копируем код
COPY . .

# Генерируем Prisma
RUN npx prisma generate

EXPOSE 3001

# Создаём таблицы и запускаем приложение
CMD ["sh", "-c", "npx prisma db push && npm run db:seed && node src/index.js"]
