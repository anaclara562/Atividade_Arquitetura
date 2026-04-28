const livroService = {
    listar: () => {
        return livroRepository.listar();
    },

    adicionar: (livro) => {
        if (!livro.titulo) {
            alert("O Título é obrigatório!");
            return;
        }
        return livroRepository.salvar(livro);
    },

    remover: (livro) => {
        livroRepository.remover(livro)
    }
};