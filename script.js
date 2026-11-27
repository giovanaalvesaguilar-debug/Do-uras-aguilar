
// MOSTRAR PRODUTOS
function desenharProdutos() {
    if (!listaProdutos) return;

    const termo = campoBusca
        ? campoBusca.value.trim().toLowerCase()
        : "";

    const filtrados = produtos.filter(produto => {
        const passaCategoria =
            !categoriaAtiva || produto.categoria === categoriaAtiva;

        const passaBusca =
            produto.nome.toLowerCase().includes(termo) ||
            produto.descricao.toLowerCase().includes(termo);

        return passaCategoria && passaBusca;
    });

    if (filtroAtivoTexto) {
        filtroAtivoTexto.textContent =
            categoriaAtiva || termo
                ? `Filtro: ${categoriaAtiva || termo}`
                : "Todos os produtos";
    }

    listaProdutos.innerHTML = "";

    if (filtrados.length === 0) {
        if (msgVazia) msgVazia.classList.remove("d-none");
        return;
    }

    if (msgVazia) msgVazia.classList.add("d-none");

    const categorias = ["docinhos", "bolos", "cupcakes", "kits"];

    categorias.forEach(categoria => {
        const produtosCategoria = filtrados.filter(
            produto => produto.categoria === categoria
        );

        if (produtosCategoria.length === 0) return;

        const grupo = document.createElement("div");
        grupo.className = `grupo-produtos grupo-${categoria}`;

        grupo.innerHTML = `<h2>${categoria.charAt(0).toUpperCase() + categoria.slice(1)}</h2>`;

        const grade = document.createElement("div");
        grade.className = "grade-produtos";

        produtosCategoria.forEach(produto => {
            const semEstoque = produto.estoque <= 0;

            const card = document.createElement("div");
            card.className = "produto-coluna";

            card.innerHTML = `
            <button
    class="btn-add"
    onclick="adicionarItem(${produto.id})"
    ${semEstoque ? "disabled" : ""}
>
    Adicionar ao carrinho
</button>
                <article class="item-cardapio">
                    <img
                        src="${produto.imagem}"
                        alt="${produto.nome}"
                        class="item-cardapio-img"
                        onerror="this.style.display='none'"
                    >

                    <div class="item-cardapio-corpo">
                        <h3>${produto.nome}</h3>
                        <p>${produto.descricao}</p>
                        <p>${semEstoque ? "Produto esgotado" : produto.estoque + " disponíveis"}</p>
                        <strong>${formatarPreco(produto.preco)}</strong>

                        <button
                            class="btn-add"
                            onclick="adicionarItem(${produto.id})"
                            ${semEstoque ? "disabled" : ""}
                        >
                            ${semEstoque ? "Esgotado" : "Adicionar"}
                        </button>
                    </div>
                </article>
            `;

            grade.appendChild(card);
        });

        grupo.appendChild(grade);
        listaProdutos.appendChild(grupo);
    });
}


// LISTA DE PRODUTOS DO CARRINHO
let carrinho = [];

// ADICIONAR PRODUTO
function adicionarItem(id) {
    const produto = produtos.find(p => p.id == id);

    if (!produto) return;

    const itemExistente = carrinho.find(item => item.id == id);

    if (itemExistente) {
        itemExistente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    desenharCarrinho();
}

// MOSTRAR CARRINHO
function desenharCarrinho() {
    const itensCarrinho = document.getElementById("itensCarrinho");
    const valorTotal = document.getElementById("valorTotal");

    if (!itensCarrinho || !valorTotal) return;

    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
        valorTotal.textContent = "R$ 0,00";
        return;
    }

    let total = 0;

    carrinho.forEach(item => {
        const subtotal = Number(item.preco) * item.quantidade;
        total += subtotal;

        itensCarrinho.innerHTML += `
            <div class="item-carrinho">
                <h3>${item.nome}</h3>
                <p>Preço: ${formatarPreco(item.preco)}</p>

                <button onclick="alterarQuantidade(${item.id}, -1)">-</button>

                <span>${item.quantidade}</span>

                <button onclick="alterarQuantidade(${item.id}, 1)">+</button>

                <p>Subtotal: ${formatarPreco(subtotal)}</p>

                <button onclick="removerItem(${item.id})">
                    Remover
                </button>
            </div>
            <hr>
        `;
    });

    valorTotal.textContent = formatarPreco(total);
}

// ALTERAR QUANTIDADE
function alterarQuantidade(id, valor) {
    const item = carrinho.find(p => p.id == id);

    if (!item) return;

    const produtoOriginal = produtos.find(p => p.id == id);

    if (valor > 0 && item.quantidade >= produtoOriginal.estoque) {
        alert("Quantidade máxima disponível em estoque.");
        return;
    }

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerItem(id);
        return;
    }

    desenharCarrinho();
}

// REMOVER PRODUTO
function removerItem(id) {
    carrinho = carrinho.filter(item => item.id != id);
    desenharCarrinho();
}

// FINALIZAR PEDIDO
document.getElementById("btnFinalizar")?.addEventListener("click", function() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    alert("Carrinho pronto! Agora podemos conectar a finalização ao banco de dados.");
});
