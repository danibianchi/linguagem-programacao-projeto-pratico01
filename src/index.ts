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
