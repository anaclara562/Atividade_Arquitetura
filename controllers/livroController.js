const livroController = {
    listarLivros: () => {
        const livros = livroService.listar();
        const lista = document.getElementById("listaLivros");

        lista.innerHTML = " ";

        livros.forEach(livro => {
            const item = document.createElement("li");
            item.textContent = `${livro.titulo} - ${livro.autor}`;

            const btn = document.createElement("button");
            btn.textContent = "Remover";
            btn.onclick = () => {
                livroController.removerLivro(livro);
                livroController.listarLivros();
            }
            btn.classList.add("btn-remover");

            item.appendChild(btn);
            lista.appendChild(item);
        });
    },

    adicionarLivro: () => {
        const titulo = prompt("Título do Livro:");
        const autor = prompt("Autor do Livro:");

        livroService.adicionar({titulo, autor});
    },

    removerLivro: (livro) => {
        livroService.remover(livro);
        livroController.listarLivros();
    }
};

