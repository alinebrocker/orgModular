import { BASE_URL } from "../config/Config.js";
import { esperar, exibirLog } from "../utils/Utils.js";
import UsuarioService from "../services/UsuarioService.js";

export default class CadastroPage {

    constructor() {
        this.urlCadastro = `${BASE_URL}/cadastro`;

        this.elementos = {
            campoNome: "#nome",
            campoEmail: "#email",
            campoSenha: "#senha",
            botaoCadastrar: "#btn-cadastrar"
        };
    }

    async cadastrar(usuario) {
        exibirLog(`Carregando tela de cadastro: ${this.urlCadastro}`);
        await esperar(100);

        exibirLog(`Preenchendo nome no elemento ${this.elementos.campoNome}`);
        exibirLog(`Preenchendo e-mail no elemento ${this.elementos.campoEmail}`);
        exibirLog(`Preenchendo senha no elemento ${this.elementos.campoSenha}`);
        exibirLog(`Clicando no elemento ${this.elementos.botaoCadastrar}`);

        return UsuarioService.cadastrar(usuario);
    }
}