import CadastroPage from "../pages/CadastroPage.js";

import {
    usuarioValido,
    usuarioSemEmail
} from "../data/UsuarioData.js";

const cadastroPage = new CadastroPage();

const validarCondicao = (condicao, mensagemDeErro) => {
    if (!condicao) {
        throw new Error(mensagemDeErro);
    }
};

async function executarTestesDeCadastro() {
    console.log("==============================================");
    console.log("INICIANDO TESTES DE CADASTRO");
    console.log("==============================================");

    console.log("\n🧪 Cadastro com sucesso");

    const respostaCadastro =
        await cadastroPage.cadastrar(usuarioValido);

    validarCondicao(
        respostaCadastro.status === 201,
        "Falha no teste de cadastro com sucesso."
    );

    console.log("   ✅ Cadastro realizado com sucesso.");

    console.log("\n🧪 Cadastro com campo obrigatório vazio");

    const respostaCadastroInvalido =
        await cadastroPage.cadastrar(usuarioSemEmail);

    validarCondicao(
        respostaCadastroInvalido.status === 400,
        "O status esperado para cadastro inválido era 400."
    );

    validarCondicao(
        respostaCadastroInvalido.mensagem ===
            "Todos os campos de cadastro são obrigatórios",
        "A mensagem de validação está incorreta."
    );

    console.log("   ✅ Campos obrigatórios validados.");
}

executarTestesDeCadastro().catch((erro) => {
    console.error(`\n❌ ${erro.message}`);
    process.exitCode = 1;
});