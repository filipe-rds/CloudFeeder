import Parser from 'rss-parser';


const parser = new Parser();

/**
* Função para processar um feed RSS e retornar os itens formatados
 * @param {string} rssUrl - URL do feed RSS
 * @returns {Promise<Array>} Array de itens do feed processados
 */
async function parseRSS(rssUrl) {
    try {
        if (!rssUrl) {
            throw new Error('URL do RSS não fornecida');
        }

        const feed = await parser.parseURL(rssUrl);

        if (!feed.items || feed.items.length === 0) {
            throw new Error('Nenhum item encontrado no feed RSS');
        }

        return feed.items.map(item => ({
            título: item.title || 'Sem título',
            link: item.link || '#',
            data: item.pubDate || new Date().toISOString(),
            resumo: item.contentSnippet || item.description || 'Sem resumo',
            categorias: item.categories || []
        }));
    } catch (error) {
        console.error('Erro ao processar RSS:', error.message);
        throw error;
    }
}

export default parseRSS