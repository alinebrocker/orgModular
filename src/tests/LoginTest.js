import LoginPage from "../pages/LoginPage.js";

import {
    usuarioPadrao,
    usuarioInvalido
} from "../data/UsuarioData.js";

const loginPage = new LoginPage();

const validarCondicao = (condicao, mensagemDeErro) => {
    if (!condicao) {
        throw new Error(mensagemDeErro);
    }
};

async function executarTestesDeLogin() {
    console.log("\n==============================================");
    console.log("INICIANDO TESTES DE LOGIN");
    console.log("==============================================");

    console.log("\n🧪 Login com usuário padrão");

    const respostaLogin =
        await loginPage.logar(
            usuarioPadrao.email,
            usuarioPadrao.senha
        );

    validarCondicao(
        respostaLogin.status === 200,
        "Falha no login com usuário padrão."
    );

    validarCondicao(
        Boolean(respostaLogin.token),
        "O token não foi retornado."
    );

    console.log("   ✅ Login realizado com sucesso.");

    console.log("\n🧪 Login com credenciais inválidas");

    const respostaLoginInvalido =
        await loginPage.logar(
            usuarioInvalido.email,
            usuarioInvalido.senha
        );

    validarCondicao(
        respostaLoginInvalido.status === 401,
        "O status esperado para login inválido era 401."
    );

    validarCondicao(
        respostaLoginInvalido.erro === "Credenciais inválidas",
        "A mensagem de credenciais inválidas está incorreta."
    );

    console.log("   ✅ Credenciais inválidas validadas.");
}

executarTestesDeLogin().catch((erro) => {
    console.error(`\n❌ ${erro.message}`);
    process.exitCode = 1;
});