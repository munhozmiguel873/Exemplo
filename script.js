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


const valorTransaçaoOriginal = "1234,56";
const nomeClienteOriginal = " Miguel Munhoz ";
const dataVencimentoOriginal = "2024-01-01"; // Data passada para testar a multa

//Atividade Prática: O Desafio "FinTech Prime"
// 1. Limpeza do Nome (Formato Título)
const formatarNomeCliente = (nomeSujo) => {
    const partes = nomeSujo.trim().toLowerCase().split(" ");
    const primeiro = partes[0].charAt(0).toUpperCase() + partes[0].slice(1);
    const ultimo = partes[partes.length - 1].charAt(0).toUpperCase() + partes[partes.length - 1].slice(1);
    return `${primeiro} ${ultimo}`;
};

// 2. Conversão de Valor
const formatarValor = (valorSujo) => {
    // Substitui ponto por nada (milhar) e vírgula por ponto (decimal)
    const valorLimpo = valorSujo.replace(".", "").replace(",", ".");
    return parseFloat(valorLimpo);
};

// 3. Token de Segurança
const gerarTokenSeguranca = () => {
    const anoAtual = new Date().getFullYear();
    const numeroAleatorio = Math.floor(Math.random() * 9000) + 1000;
    return `ID-${numeroAleatorio}-${anoAtual.toString().slice(-2)}`;
};

// 4. Lógica de Juros
const calcularValorFinal = (valor, dataVencimento) => {
    const hoje = new Date();
    const vencimento = new Date(dataVencimento);
    
    if (hoje > vencimento) {
        // Aplica 10% e usa Math.ceil para arredondar para o próximo inteiro
        return Math.ceil(valor * 1.10);
    }
    return valor;
};

// 5. Função Principal (Clean Code)
const processarTransaçao = (nome, valorStr, vencimentoStr) => {
    const cliente = formatarNomeCliente(nome);
    const valorNumerico = formatarValor(valorStr);
    const token = gerarTokenSeguranca();
    const valorFinal = calcularValorFinal(valorNumerico, vencimentoStr);

    console.log("--- EXTRATO FINTECH PRIME ---");
    console.log(`Cliente: ${cliente}`);
    console.log(`Token: ${token}`);
    console.log(`Valor Original: R$ ${valorNumerico}`);
    console.log(`Valor com Multa (se houver): R$ ${valorFinal}`);
    console.log("------------------------------");
};

processarTransaçao(nomeClienteOriginal, valorTransaçaoOriginal, dataVencimentoOriginal);