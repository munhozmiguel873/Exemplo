let nome = " Miguel Munhoz ";
console.log("Nome Original: " + nome);

const formatarNomeParaExibiçao = (nomeSujo) => {
    console.log("Nome sujo: " + nomeSujo);
    const nomeLimpo = nomeSujo.trim().toLowerCase();
    console.log("Nome Limpo: " + nomeLimpo);
    const partes = nomeLimpo.split(" ");
    console.log("Partes: " + partes);

    // Pega o primeiro e o último nome com elegância
    const primeiroNome = partes[0];
    console.log("Primeiro Nome: " + primeiroNome);
    const ultimoNome = partes[partes.length - 1];
    console.log("Último Nome: " + ultimoNome);
    return `${primeiroNome} ${ultimoNome}`.toUpperCase();
    console.Log("Nome Formatado: " + nomeFormatado);
};

const nomeFormatado = formatarNomeParaExibiçao(nome);
console.log("Nome Formatado: " + nomeFormatado);


//A Batalha dos Arredondamentos: Em sistemas de vendas, arredondar errado pode gerar prejuízo ou reclamações legais.
let preco = 10.51;
console.log(Math.floor(preco)); // 10 (Chão: Arredonda sempre para baixo)
console.log(Math.ceil(preco)); // 11 (Teto: Arredonda sempre para cima)
console.log(Math.round(preco)); // 11 (Padrão: .5 pra cima, .4 pra baixo)
console.log(Math.trunc(preco)); // 10 (Decepa as casas decimais sem arredondar)

//Criando e Extraindo Dados
const agora = new Date(); // Data e hora exata do sistema
console.log(agora.getFullYear()); // 2024
console.log(agora.getMonth()); // 2 (Se for Março, retorna 2!)
console.log(agora.getDate()); // 15 (Dia do mês)
console.log(agora.getDay()); // 5 (Dia da semana: 0=Dom, 1=Seg...)

//Formatando para o Usuário (Clean Code)
const dataEvento = new Date("2024-12-25T10:00:00");
// Formato Brasileiro: 25/12/2024
console.log(dataEvento.toLocaleDateString('pt-BR'));
// Formato Completo: sexta-feira, 25 de dezembro de 2024
console.log(dataEvento.toLocaleDateString('pt-BR', { dateStyle: "full" }));

//Atividade Prática: O Desafio "FinTech Prime"
//Limpeza: Trate o nome do cliente para que fique apenas o primeiro e o último nome em formato "Título" (Ex: José Silva).
const formatarNomeCliente = (nomeSujo) => {
    const nomeLimpo = nomeSujo.trim().tolowerCase();
    const partes = nomeLimpo.Split(" ");
    const primeiroNome = partes[0];
    const ultimoNome = partes[partes.legth - 1];
    return `${primeiroNome} ${ultimoNome}`.toUpperCase();
}

//Conversão: Converta a string valorTransacao em um número real (float), trocando a vírgula porponto.
const formatarvalor = (valorSujo) => {
    const valorLimpo = valorSujo.replace(",", ".");
    console.log("Valor Limpo: " + valorLimpo);
    return parseflaat(valorLimpo);
}

//Segurança: Crie um "Token de Segurança" que seja: ID- + um número aleatório de 1000 a 9999 + - + os dois últimos dígitos do ano atual.
const gerarTokenSeguranca = () => {
    const anoAtual = new Date ().getfullYear ();
    const numeroAleatorio = Math.floor(Math.random() * 9000) + 1000; // Gera um número entre 1000 e 9999
    const token = `ID-${numeroAleatorio}-${anoAtual.toString().slice(-2)}`;
    return token;
}

//Lógica de Juros: Se a data atual for maior que a dataVencimento , aplique uma multa de 10% (use Math.ceil para arredondar o valor final para o próximo inteiro).
const calcularvalorFinal = (valor, dataVencimento) => {
    const hoje = new Date();
    const vencimento = new Date(dataVencimento);
    if (hoje > vencimento) {
        const valorComJuros = Math.ceil(valor) * 1.10; // Aplica 10% de multa e arredonda para cima
        return valorComJuros;
    }
}

//Clean Code: Organize tudo em funções pequenas e com nomes claros.
const processarTransaçao = (nomeCliente , valorTransaçao, dataVencimento) => {
    const nomeFormatado = formatarNomeCliente(nomeCliente);
    const valorFormatado = formatarValor(valorTransaçao);
    const tokenSeguranca = gerarTokenSeguranca();
    const valorFinal = calcularValorFinal(valorFormatado, dataVencimento);
}