let livros = [];

const livroRepository = {
    listar: () => livros,

    salvar: (livro) => {
        livros.push(livro);
        return livro;
    },

    remover: (livro) => {
        livros = livros.filter(l => l.titulo !== livro.titulo);
    }
};