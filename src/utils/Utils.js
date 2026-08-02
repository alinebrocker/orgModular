export const esperar = (milissegundos) => {
    return new Promise((resolve) => {
        setTimeout(resolve, milissegundos);
    });
};

export const exibirLog = (mensagem) => {
    console.log(`   ${mensagem}`);
};