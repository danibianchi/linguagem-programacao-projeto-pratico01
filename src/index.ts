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

    function marcarComoLido (indice: number, avaliacao: number): void {
        if (indice < 0 || indice >= titulos.length) {
            console.log('Índice inválido. Nenhum livro atualizado.');
            return;
        }

        if (avaliacao < 1 || avaliacao > 5) {
            console.log('Avaliação deve ser entre 1 e 5. Nenhum livro atualizado.');
            return;
        }   

        lido[indice] = true;
        avaliacoes[indice] = avaliacao;
        console.log(`Livro "${titulos[indice]}" marcado como lido com avaliação ${avaliacao}/5.`);
    }

    function listarLidos(): string[] {
        return titulos.filter((_, i) => lido[i]).map((titulo) => titulo);
}

    function listarPendentes(): string[] {
        return titulos.filter((_, i) => !lido[i]).map((titulo) => titulo);
}
    console.log('\n=== STATUS DE LEITURA ===');
    marcarComoLido(2, 4); // marca "1984" como lido com nota 4
    console.log('Lidos:', listarLidos());
    console.log('Pendentes:', listarPendentes());

    function totalLivros(): number {
        return titulos.length; // length retorna o número de elementos no array
    }

    function totalLidos(): number {
        return lido.filter(l => l === true).length; // filtra os livros lidos e conta quantos são   
    }

    function percentualLidos() : number {
        return (totalLidos() / totalLivros()) * 100; // calcula o percentual de livros lidos
    }

    function mediaAvaliacoes(): number {
        const somaAvaliacoes = avaliacoes
        .filter ((_, i) => lido[i]) // considera apenas livros lidos
        .reduce((acc, nota) => acc + nota, 0); // soma as avaliações dos livros lidos
        return somaAvaliacoes / totalLidos(); // calcula a média de avaliações dos livros lidos
    }

    function livroMaiorAvaliacao(): string {
        const indice = avaliacoes.reduce((melhorIdx, nota, i) => {
            return nota > avaliacoes[melhorIdx] ? i : melhorIdx; // encontra o índice do livro com a maior avaliação
        }, 0);
        return titulos[indice]; // retorna o título do livro com a maior avaliação
    }

    function totalPaginasLidas(): number {
        return paginas
        .filter((_, i) => lido[i]) // considera apenas livros lidos
        .reduce((acc, pag) => acc + pag, 0); // soma o número de páginas dos livros lidos
    }   

    console.log('\n=== ESTATÍSTICAS ===');
    console.log('Livros lidos:', totalLidos());
    console.log(`Percentual lidos: ${percentualLidos().toFixed(2)}%`);
    console.log(`Média das avaliações: ${mediaAvaliacoes().toFixed(2)}`);
    console.log('Livro melhor avaliado:', livroMaiorAvaliacao());
    console.log('Total de páginas lidas:', totalPaginasLidas());

    function exibirPorDecada(): void {
    console.log('\n=== POR DÉCADA ===');

    // pega todas as décadas sem repetição
    const decadas = anos
    .map(ano => Math.floor(ano / 10) * 10)
    .filter((decada, i, arr) => arr.indexOf(decada) === i) // remove duplicatas
    .sort((a, b) => a - b); // ordena do menor pro maior

    decadas.forEach(decada => {
    const livrosDaDecada = titulos
      .filter((_, i) => Math.floor(anos[i] / 10) * 10 === decada)
      .join(', ');
    console.log(`${decada}s: ${livrosDaDecada}`);
  });
}   

exibirPorDecada();