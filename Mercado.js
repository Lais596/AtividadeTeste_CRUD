document.addEventListener("DOMContentLoaded", loadUsers);
const recebe_id = document.querySelector('#oculto');

const Botao_Salvar = document.getElementById("botao_salv");
Botao_Salvar.addEventListener("click", async function (event) {

    // Impede que o formulário (caso esteja dentro de um) recarregue a página ao clicar no botão.
    event.preventDefault();
    const id = recebe_id.value;
    //Esses comandos capturam o conteúdo dos inputs do formulário (os dados do livro que o usuário quer cadastrar).
    const Nome = document.querySelector('#nome').value;
    const Descricao = document.querySelector('#descricao').value;
    const Preco = document.querySelector('#preco').value;
    const Quantidade = document.querySelector('#quantidade').value;
    const Categoria = document.querySelector('#categoria').value;

    //Se qualquer um dos campos estiver vazio, exibe um alerta e interrompe a execução.
    if (!Nome || !Descricao || !Preco || !Quantidade || !Categoria) {
        alert("Por favor, preencha todos os campos!");
        return;
    }
    if (id) {
        try {
            const response = await fetch(`http://192.168.1.115:3000/api/produtos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: Nome,
                    descricao: Descricao,
                    preco: Preco,
                    quantidade_estoque: Quantidade,
                    categoria: Categoria
                }),
            });
            //Exibe mensagem de sucesso e chama a função loadUsers() para atualizar a lista de produtos na tela.
            alert("Cadastrado com sucesso!")
            loadUsers();

            //Se houver erro ao tentar se comunicar com o servidor, ele avisa no console e exibe um alerta.
        } catch (error) {
            console.error("Erro:", error);
            alert("Erro na conexão. Tente novamente.");
        }
    }
    else {
        //Envia os dados do livro para a API usando o método POST.
        //Os dados são enviados em formato JSON.
        try {
            const response = await fetch('http://192.168.1.115:3000/api/produtos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nome: Nome,
                    descricao: Descricao,
                    preco: Preco,
                    quantidade_estoque: Quantidade,
                    categoria: Categoria
                }),
            });
            //Exibe mensagem de sucesso e chama a função loadUsers() para atualizar a lista de produtos na tela.
            alert("Cadastrado com sucesso!")
            loadUsers();

            //Se houver erro ao tentar se comunicar com o servidor, ele avisa no console e exibe um alerta.
        } catch (error) {
            console.error("Erro:", error);
            alert("Erro na conexão. Tente novamente.");
        }
    }

});

//para aparecer os produtos cadastrados
async function loadUsers() {
    const container = document.getElementById("vazio");
    container.innerHTML = "";
    //Converte a resposta JSON para um objeto JavaScript.
    try {
        const response = await fetch('http://192.168.1.115:3000/api/produtos');
        const produtos = await response.json();
        //Se não for uma lista válida ou estiver vazia, mostra uma mensagem dizendo que não há produtos cadastrados.
        if (!Array.isArray(produtos) || produtos.length === 0) {
            container.innerHTML = "<p style='colo dr:white;text-align:center;'>Nenhum livro cadastrado ainda.</p>";
            return;
        }

        produtos.forEach(produto => {
            const card = document.createElement("div");
            card.classList.add("produto-card");

            card.innerHTML = `
                 <h3>${produto.nome}</h3>
                <p><strong>Descrição:</strong> ${produto.descricao}</p>
                <p><strong>Preço:</strong> ${produto.preco}</p>
                <p><strong>Quantidade no estoque:</strong> ${produto.quantidade_estoque}</p>
                <p><strong>categoria:</strong> ${produto.categoria}</p>
                <button onclick="excluirproduto('${produto.id}')">Excluir</button>
                <button class="editar">Editar</button>
            `;
            container.appendChild(card);
            container.style.gap = '10px';
            card.querySelector('.editar').addEventListener('click', () => {
                recebe_id.value = produto.id;
                document.querySelector('#nome').value = produto.nome;
                document.querySelector('#descricao').value = produto.descricao;
                document.querySelector('#preco').value = produto.preco;
                document.querySelector('#quantidade').value = produto.quantidade_estoque;
                document.querySelector('#categoria').value = produto.categoria;
                window.scrollTo(0,0)
            })
        });
        //Se algo der errado ao buscar os produtos, mostra uma mensagem de erro.

    } catch (error) {
        console.error("Erro ao carregar produtos:", error);
        container.innerHTML = "<p>Erro ao carregar produtos.</p>";
    }
}
async function excluirproduto(id_produto) {
    await fetch(`http://192.168.1.115:3000/api/produtos/${id_produto}`, { method: 'DELETE' });
    loadUsers();
}