let usuarioCadastrado = null;

class UsuarioService {

    cadastrar(usuario) {
        if (!usuario.nome || !usuario.email || !usuario.senha) {
            return {
                status: 400,
                mensagem: "Todos os campos de cadastro são obrigatórios"
            };
        }

        usuarioCadastrado = { ...usuario };

        return {
            status: 201,
            id: 999
        };
    }

    autenticar(email, senha) {
        const credenciaisDoUsuarioCadastrado =
            usuarioCadastrado &&
            email === usuarioCadastrado.email &&
            senha === usuarioCadastrado.senha;

        if (credenciaisDoUsuarioCadastrado) {
            return {
                status: 200,
                token: "token_seguro_123"
            };
        }

        const credenciaisDoUsuarioPadrao =
            email === "usuario.padrao@sistema.com" &&
            senha === "SenhaSegura123!";

        if (credenciaisDoUsuarioPadrao) {
            return {
                status: 200,
                token: "token_padrao_abc"
            };
        }

        return {
            status: 401,
            erro: "Credenciais inválidas"
        };
    }
}

export default new UsuarioService();