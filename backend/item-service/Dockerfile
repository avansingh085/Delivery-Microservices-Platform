FROM node:20-alpine

WORKDIR /app

COPY package*.json ./

# install only production deps
RUN npm install --omit=dev

COPY . .

EXPOSE 5002

CMD ["node", "server.js"]