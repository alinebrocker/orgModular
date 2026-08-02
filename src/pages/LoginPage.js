import { BASE_URL } from "../config/Config.js";
import { esperar, exibirLog } from "../utils/Utils.js";
import UsuarioService from "../services/UsuarioService.js";

export default class LoginPage {

    constructor() {
        this.urlLogin = `${BASE_URL}/login`;

        this.elementos = {
            campoEmail: "#email",
            campoSenha: "#senha",
            botaoEntrar: "#btn-entrar"
        };
    }

    async logar(email, senha) {
        exibirLog(`Carregando tela de login: ${this.urlLogin}`);
        await esperar(100);

        exibirLog(`Preenchendo e-mail no elemento ${this.elementos.campoEmail}`);
        exibirLog(`Preenchendo senha no elemento ${this.elementos.campoSenha}`);
        exibirLog(`Clicando no elemento ${this.elementos.botaoEntrar}`);

        return UsuarioService.autenticar(email, senha);
    }
}