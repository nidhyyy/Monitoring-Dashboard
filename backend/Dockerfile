# Use lightweight Node
FROM node:18-alpine

WORKDIR /app

# Copy only package files first (cache optimization)
COPY package*.json ./

RUN npm install

# Copy rest of code
COPY . .

EXPOSE 5000

CMD ["node", "server.js"]