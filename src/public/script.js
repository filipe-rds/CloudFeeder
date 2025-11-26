document.getElementById('callAPI').addEventListener('click', async (e) => {
    e.preventDefault();

    const button = e.target;
    const originalText = button.innerHTML;
    const originalClasses = button.className;

    try {
        // Desabilita o botão e mostra loading
        button.disabled = true;
        button.innerHTML = '<i class="bi bi-arrow-repeat loading-pulse me-2"></i>Atualizando...';
        button.classList.add('loading-pulse');

        // Faz a requisição para atualizar o RSS
        // Usa a URL atual da página para montar a requisição
        const baseUrl = `${window.location.protocol}//${window.location.host}`;
        const apiUrl = `${baseUrl}/api/extract`;

        const response = await fetch(apiUrl, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            }
        });

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const result = await response.json();
        console.log('RSS atualizado com sucesso:', result);

        // Mostra sucesso temporariamente
        button.innerHTML = '<i class="bi bi-check-circle me-2"></i>Atualizado!';
        button.classList.remove('loading-pulse');
        button.style.background = 'linear-gradient(45deg, #28a745, #20c997)';

        // Recarrega a página após um breve delay
        setTimeout(() => {
            location.reload();
        }, 1200);

    } catch (err) {
        console.error('Erro ao chamar a API:', err);

        let errorMessage = 'Erro! Tente novamente';

        // Personaliza a mensagem de erro
        if (err.message.includes('404')) {
            errorMessage = 'API não encontrada';
        } else if (err.message.includes('500')) {
            errorMessage = 'Erro no servidor';
        }

        // Mostra erro no botão
        button.innerHTML = `<i class="bi bi-exclamation-triangle me-2"></i>${errorMessage}`;
        button.classList.remove('loading-pulse');
        button.style.background = 'linear-gradient(45deg, #dc3545, #c82333)';

        // Restaura o botão após 3 segundos
        setTimeout(() => {
            button.disabled = false;
            button.innerHTML = originalText;
            button.className = originalClasses;
            button.style.background = '';
        }, 3000);
    }
});