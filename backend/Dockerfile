FROM node:20-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends \
  python3 \
  python3-pip \
  default-jdk-headless \
  g++ \
  && ln -sf /usr/bin/python3 /usr/bin/python \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

EXPOSE 5000
CMD ["node", "server.js"]
