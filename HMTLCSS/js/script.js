const listarProdutos = document.getElementById('lista-produtos');

function puxarProdutosAPI() {
    fetch('https://fakestoreapi.com/products/category/electronics')
    .then(resposta => resposta.json())
    .then(dadosProdutos => {
        listarProdutos.innerHTML = '';

        dadosProdutos.forEach(produto => {
            const precoFormatado = produto.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

            const cardDoProduto = `
            <div class="col">
                <div class="card h-100 shadow-sm p-4 text-center border-0" style="background-color: #ffffff; border-radius: 8px;">
                    <div class="d-flex align-items-center justify-content-center" style="height: 150px; margin-bottom: 15px;">
                        <img src="${produto.image}" alt="${produto.title}" title="${produto.title}" style="max-height: 100%; max-width: 100%; object-fit: contain;">
                    </div>
                    
                    <div class="card-body p-0 d-flex flex-column justify-content-between">
                        <h3 class="card-title fs-5 fw-bold mb-2 text-dark" style="font-size: 1.1rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${produto.title}</h3>
                        <div>
                            <p class="card-text fw-bold fs-4 mb-3" style="color: #00adb5;">${precoFormatado}</p>
                            <button class="btn w-100 text-white" style="background-color: #1e1e24; border-radius: 5px; padding: 10px; font-weight: bold; border: none;">Comprar</button>
                        </div>
                    </div>
                </div>
            </div>
            `;

            listarProdutos.innerHTML += cardDoProduto;
        });
    })
    .catch(erro => {
        console.error('Erro ao buscar os produtos:', erro);
        listarProdutos.innerHTML = '<p class="text-center text-danger">Desculpe, não foi possível carregar os produtos no momento.</p>';
    });
}

document.addEventListener('DOMContentLoaded', puxarProdutosAPI);