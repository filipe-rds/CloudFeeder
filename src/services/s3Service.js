import { S3Client, GetObjectCommand, PutObjectCommand, HeadObjectCommand } from "@aws-sdk/client-s3";
import dotenv from 'dotenv'

dotenv.config()

const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        sessionToken: process.env.AWS_SESSION_TOKEN,
    }
})

async function streamToString(stream) {
  const chunks = [];
  for await (const chunk of stream) {
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf-8');
}

export async function awsGetObject() {
  try {
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_NAME,
      Key: 'feed.json'
    });

    const response = await s3.send(command);
    const bodyString = await streamToString(response.Body);

    const data = JSON.parse(bodyString);

    console.log('Conteúdo JSON capturado', typeof(data));
    return data;
  } catch (err) {
    console.error('Erro ao obter o objeto:', err);
  }

}

export async function awsPutObject(json){

  const command = new PutObjectCommand({
    Body: JSON.stringify(json),
    Bucket: process.env.AWS_S3_NAME,
    Key: 'feed.json',
    ContentType: "application/json"

  });

  try {
    const response = await s3.send(command);
    console.log('Upload feito com sucesso!', response);
  } catch (err) {
    console.error('Erro ao fazer upload:', err);
  }
}

export async function awsCheckObject() {
    try {
        const command = new HeadObjectCommand({
            Bucket: process.env.AWS_S3_NAME,
            Key: "feed.json"
        });

        await s3.send(command);
        console.log('Objeto existe!');
        return true;
    } catch (err) {
        if (err.name === 'NotFound') {
            console.log('Objeto não encontrado.');
            return false;
        }
        console.error('Erro ao verificar objeto:', err);
    }
  }
