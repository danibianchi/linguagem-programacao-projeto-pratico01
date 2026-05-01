# 📚 Gerenciador de Biblioteca Pessoal

**Aluna:** Daniela Vanessa Bianchi  

**Disciplina:** Linguagem de Programação

**Professor:** Felipe Espírito Santo

**Fatec Indaiatuba**

***

## 📖 Descrição

Aplicação de console desenvolvida em **TypeScript** que gerencia uma biblioteca pessoal.  
Permite cadastrar livros, marcar leituras, buscar por título ou autor e gerar estatísticas da coleção.

***

## ▶️ Como executar

```bash
# 1. Instale as dependências
npm install

# 2. Execute o projeto
npm run dev
```

***

## 🗂️ Estrutura do projeto

```
biblioteca-pessoal/
├── src/
│   └── index.ts       # Todo o código do projeto
├── dist/              # Gerado automaticamente pelo TypeScript (não editar)
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

***

## 🧱 Modelo de dados — Arrays Paralelos

O projeto usa **arrays paralelos**: cada array representa uma "coluna" da biblioteca, e o **índice** identifica o livro. Ou seja, `titulos[0]`, `autores[0]`, `anos[0]` etc. sempre se referem ao mesmo livro.

```typescript
const titulos: string[]    = [];  // nome do livro
const autores: string[]    = [];  // nome do autor
const anos: number[]       = [];  // ano de publicação
const paginas: number[]    = [];  // número de páginas
const lido: boolean[]      = [];  // true = lido, false = pendente
const avaliacoes: number[] = [];  // 0 se não lido; 1 a 5 se lido
```

> ⚠️ **Regra de ouro:** todos os arrays devem sempre ter o mesmo tamanho. Adicionar ou remover um livro significa operar em **todos os arrays ao mesmo tempo**.

***

## 📘 Conceitos usados — guia de referência

### 🔹 Tipagem explícita (TypeScript)

Em TypeScript, toda variável, parâmetro e retorno de função deve ter um **tipo declarado**. Isso evita erros difíceis de encontrar.

```typescript
const nome: string = "Daniela";   // só aceita texto
const idade: number = 21;          // só aceita número
const ativo: boolean = true;       // só aceita true/false
const notas: number[] = [8, 9, 7]; // array de números
```

Se você tentar colocar um número onde esperava uma string, o TypeScript avisa **antes de rodar** o código.

***

### 🔹 `forEach` — percorrer um array

O `forEach` executa uma função para **cada item** do array.  
O segundo parâmetro (`i`) é o **índice** — a posição do item (começa em 0).

```typescript
const frutas = ["maçã", "banana", "uva"];

frutas.forEach((fruta, i) => {
  console.log(i + 1, fruta);
});
// Saída:
// 1 maçã
// 2 banana
// 3 uva
```

**No projeto:** usado em `exibirBiblioteca()` para imprimir cada livro com suas informações.

***

### 🔹 `filter` — filtrar elementos

O `filter` retorna um **novo array** contendo apenas os elementos onde a condição for `true`.

```typescript
const numeros = [1, 2, 3, 4, 5, 6];
const pares = numeros.filter(n => n % 2 === 0);
console.log(pares); // [2, 4, 6]
```

**No projeto:** usado para listar apenas os livros lidos, apenas os pendentes, apenas os livros de um autor, etc.

```typescript
// Filtra os títulos dos livros lidos
const lidos = titulos.filter((_, i) => lido[i] === true);
```

> 💡 O `_` é uma convenção que significa "não vou usar esse valor, só o índice `i`".

***

### 🔹 `map` — transformar elementos

O `map` retorna um **novo array** com cada elemento transformado pela função.

```typescript
const numeros = [1, 2, 3];
const dobros = numeros.map(n => n * 2);
console.log(dobros); // [2, 4, 6]
```

**No projeto:** usado para converter índices em títulos, ou para calcular as décadas dos livros.

```typescript
// Transforma cada ano na sua década
const decadas = anos.map(ano => Math.floor(ano / 10) * 10);
```

***

### 🔹 `filter` + `map` juntos

É muito comum encadear os dois: primeiro **filtra** os que interessam, depois **transforma** o resultado.

```typescript
// Lista os títulos dos livros de um autor específico
function listarPorAutor(autor: string): string[] {
  return titulos
    .filter((_, i) => autores[i] === autor) // filtra os índices onde o autor bate
    .map((titulo) => titulo);               // retorna o título de cada um
}
```

***

### 🔹 `reduce` — acumular um resultado

O `reduce` percorre o array e vai **acumulando** um resultado. É ideal para somar, encontrar o maior, contar, etc.

**Estrutura:**
```typescript
array.reduce((acumulador, elementoAtual) => {
  return novoAcumulador;
}, valorInicial);
```

**Exemplo — somar números:**
```typescript
const notas = [8, 9, 7, 10];
const soma = notas.reduce((acc, nota) => acc + nota, 0);
// Passo a passo: 0+8=8, 8+9=17, 17+7=24, 24+10=34
console.log(soma); // 34
```

**No projeto:** usado para somar páginas lidas e calcular médias.

```typescript
// Soma as páginas dos livros lidos
const totalPaginas = paginas
  .filter((_, i) => lido[i])
  .reduce((acc, pag) => acc + pag, 0);
```

***

### 🔹 `splice` — remover elemento de um array

O `splice(indice, quantidade)` remove elementos de um array **no lugar** (modifica o array original).

```typescript
const frutas = ["maçã", "banana", "uva"];
frutas.splice(1, 1); // remove 1 elemento no índice 1
console.log(frutas); // ["maçã", "uva"]
```

**No projeto:** usado em `removerLivro()` para remover o livro de **todos os arrays** ao mesmo tempo, mantendo a sincronia.

***

### 🔹 `push` — adicionar ao final

O `push` adiciona um ou mais elementos ao **final** do array.

```typescript
const lista: string[] = [];
lista.push("primeiro");
lista.push("segundo", "terceiro");
console.log(lista); // ["primeiro", "segundo", "terceiro"]
```

**No projeto:** usado em `adicionarLivro()` para inserir os dados do novo livro em cada array.

***

### 🔹 `includes` — verificar se contém

O `includes` retorna `true` se o elemento (ou substring) estiver presente.

```typescript
const texto = "O Senhor dos Anéis";
console.log(texto.includes("Anéis")); // true
console.log(texto.includes("Harry")); // false
```

**No projeto:** usado em `buscarPorTitulo()` para encontrar livros cujo título contém o termo buscado.

***

### 🔹 Template Literals

Permitem montar strings com variáveis de forma legível, usando **crases** (`` ` ``) e `${}`.

```typescript
const nome = "Daniela";
const nota = 9.5;
console.log(`Aluna: ${nome}, nota: ${nota}`); 
// Saída: Aluna: Daniela, nota: 9.5
```

**No projeto:** usado em praticamente todas as funções de exibição.

***

### 🔹 `toFixed(n)` — formatar decimais

Formata um número com `n` casas decimais, retornando uma **string**.

```typescript
const media = 4.3333333;
console.log(media.toFixed(2)); // "4.33"
```

**No projeto:** usado para exibir percentual e média com 2 casas decimais.

***

### 🔹 `Math.floor` — arredondar para baixo

Arredonda um número para o **inteiro inferior**.

```typescript
Math.floor(4.9);  // 4
Math.floor(19.1); // 19
```

**No projeto:** usado para calcular a década de um livro:
```typescript
const decada = Math.floor(1937 / 10) * 10; // 1930
```

***

## 🔧 Funções implementadas

### Cadastro e remoção

| Função | O que faz |
|--------|-----------|
| `adicionarLivro(titulo, autor, ano, numPaginas)` | Adiciona um livro novo em todos os arrays. Valida se ano e páginas são maiores que zero. Novo livro entra como não lido com avaliação 0. |
| `removerLivro(indice)` | Remove o livro na posição `indice` de todos os arrays com `splice`. Valida se o índice existe. |

### Consulta e exibição

| Função | O que faz |
|--------|-----------|
| `exibirBiblioteca()` | Imprime todos os livros com `forEach`, mostrando título, ano, autor, páginas e status. |
| `buscarPorTitulo(termo)` | Retorna os índices dos livros cujo título contém o termo (usa `includes` + `toLowerCase`). |
| `listarPorAutor(autor)` | Retorna os títulos dos livros de um autor com `filter` + `map`. |

### Status de leitura

| Função | O que faz |
|--------|-----------|
| `marcarComoLido(indice, avaliacao)` | Atualiza `lido[indice] = true` e `avaliacoes[indice] = avaliacao`. Valida avaliação entre 1 e 5. |
| `listarLidos()` | Retorna os títulos dos livros lidos com `filter`. |
| `listarPendentes()` | Retorna os títulos dos livros não lidos com `filter`. |

### Estatísticas

| Função | O que faz |
|--------|-----------|
| `totalLivros()` | Retorna `titulos.length`. |
| `totalLidos()` | Filtra os lidos e retorna o `.length`. |
| `percentualLidos()` | Calcula `(totalLidos / totalLivros) * 100`. |
| `mediaAvaliacoes()` | Filtra avaliações dos lidos, soma com `reduce` e divide pelo total de lidos. |
| `livroMaiorAvaliacao()` | Usa `reduce` para encontrar o índice da maior avaliação e retorna o título. |
| `totalPaginasLidas()` | Filtra páginas dos lidos e soma com `reduce`. |

### Classificação

| Função | O que faz |
|--------|-----------|
| `exibirPorDecada()` | Calcula a década de cada livro, remove duplicatas, ordena e agrupa os títulos por década. |

***

## 📤 Exemplo de saída

```
=== MINHA BIBLIOTECA ===
1. "O Hobbit" (1937) - J.R.R. Tolkien - 310 pag - LIDO (5/5)
2. "Clean Code" (2008) - Robert C. Martin - 464 pag - LIDO (4.5/5)
3. "1984" (1949) - George Orwell - 328 pag - PENDENTE
4. "Dom Casmurro" (1899) - Machado de Assis - 256 pag - LIDO (4/5)
5. "O nome do vento" (2007) - Patrick Rothfuss - 662 pag - PENDENTE

=== ESTATÍSTICAS ===
Total de livros: 5
Livros lidos: 3 (60.00%)
Média das avaliações: 4.67
Livro melhor avaliado: O Hobbit
Total de páginas lidas: 1030

=== POR DÉCADA ===
1890s: Dom Casmurro
1930s: O Hobbit
1940s: 1984
2000s: Clean Code, O nome do vento
```

***

## 🎓 Conceitos por aula

| Aula | Conceito | Onde aparece |
|------|----------|-------------|
| 01 | Git e GitHub | Commits por etapa, push para repositório remoto |
| 02 | Node.js e npm | `package.json`, script `npm run dev` |
| 03 | TypeScript | Tipagem explícita, `tsconfig.json`, `strict: true` |
| 04 | Controle de fluxo | `if/else` nas validações, `forEach` nos loops |
| 05 | Funções | Todas as funções tipadas e reutilizáveis |
| 06 | Arrays | `push`, `splice`, `filter`, `map`, `reduce`, `forEach` |