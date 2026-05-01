const titulos: string[] = [];
const autores: string[] = [];
const anos: number[] = [];
const paginas: number[] = [];
const lido: boolean[] = [];
const avaliacoes: number[] = [];

titulos.push('O Hobbit', 'Clean Code', '1984', 'Dom Casmurro', 'O nome do vento');
autores.push('J.R.R. Tolkien', 'Robert C. Martin', 'George Orwell', 'Machado de Assis', 'Patrick Rothfuss');
anos.push(1937, 2008, 1949, 1899, 2007);
paginas.push(310, 464, 328, 256, 662);
lido.push(true, true, false, true, false);
avaliacoes.push(5, 4.5, 0, 4, 0);

function exibirBiblioteca(): void {
    console.log('Minha Biblioteca:');
    titulos.forEach((titulo, i) => {
        const numero = i + 1;
        const status = lido[i] ? `LIDO (${avaliacoes[i]}/5)` : 'PENDENTE';
        console.log(`${numero}. "${titulos[i]}" (${anos[i]}) - ${autores[i]} - ${paginas[i]} pag - ${status}`);
    });
}

exibirBiblioteca();

function adicionarLivro(titulo: string, autor: string, ano: number, numPaginas: number) : void {
    //valida antes de adicionar
    if (ano <= 0 || numPaginas <= 0) {
        console.log ('Ano e número de páginas devem ser maiores que zero. Livro não adicionado.');
        return;
    }
    
    titulos.push(titulo);
    autores.push(autor);
    anos.push(ano);
    paginas.push(numPaginas);
    lido.push(false);
    avaliacoes.push(0);
    console.log(`Livro "${titulo}" adicionado à biblioteca.`);
}

function removerLivro(indice: number) : void {
    if (indice < 0 || indice >= titulos.length) {
        console.log('Índice inválido. Nenhum livro removido.');
        return;
    }
    titulos.splice(indice, 1);
    autores.splice(indice, 1);
    anos.splice(indice, 1);
    paginas.splice(indice, 1);
    lido.splice(indice, 1);
    avaliacoes.splice(indice, 1);
}
    adicionarLivro('O Senhor dos Anéis', 'J.R.R. Tolkien', 1954, 1178);
    exibirBiblioteca();

    removerLivro(5);
    exibirBiblioteca();

    function buscarPorTitulo (termo: string): number [] {
        const resultados: number[] = [];
        titulos.forEach((titulo, i) => {
            if (titulo.toLowerCase(). includes(termo.toLowerCase())) { //toLowerCase serve pra busca não diferenciar maiúsculas de minúsculas
                resultados.push(i);
            }
        });
        return resultados;
    }

    function listarPorAutor(autor:string): string[] {
        return titulos
        .filter((_, i) => autores[i] === autor)
        .map((titulo, _) => titulo);
    }

    console.log('\n=== BUSCA POR TÍTULO ===');
    const indices = buscarPorTitulo('o');
    console.log('Livros com "o" no título:', indices.map(i => titulos[i]));

    console.log('\n=== LIVROS POR AUTOR ===');
    console.log('Tolkien:', listarPorAutor('J.R.R. Tolkien'));