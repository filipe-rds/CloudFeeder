import { awsGetObject, awsPutObject, awsCheckObject } from "./s3Service.js"
import parseRSS from "./rssService.js"

export async function load() {
    return await awsGetObject();
}

export async function update(url) {
    const itens = await parseRSS(url);
    await awsPutObject(itens)
    return await load();
}

export async function check() {
    return await awsCheckObject();
}

