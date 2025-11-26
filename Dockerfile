FROM node:latest 

WORKDIR /app

# Copia apenas os arquivos de dependência primeiro para aproveitar o cache do Docker
COPY package*.json ./

# Instala as dependências
RUN npm install

# Garante que o diretório 'certificates' exista antes de gerar os certificados
RUN mkdir -p certificates

# Gera os certificados SSL/TLS
RUN openssl req -x509 -newkey rsa:2048 -nodes -keyout certificates/server.key -out certificates/server.cert -days 365 -subj "/CN=localhost"

# Copia o restante da sua aplicação para o diretório de trabalho
COPY . .

# Expõe a aplicação na porta 443 (padrão para HTTPS)
EXPOSE 443

CMD ["npm", "start"]