import app from './src/app.js';
import fs from 'fs'
import https from 'https'

const PORT = 443;

const options = {
  key: fs.readFileSync('./certificates/server.key'),
  cert: fs.readFileSync('./certificates/server.cert')
};


https.createServer(options, app).listen(PORT, () => {
  console.log(`Servidor rodando!`);
  console.log(`Teste a rota em: https://localhost/api/rss/parse?url=https://jovemnerd.com.br/feed-nerdcast/`);
}); 
