import "dotenv/config";
import express from "express"
import cors from "cors";
import cookieParser from "cookie-parser";

// ====
const app = express()
app.use(express.json()) 
app.use(express.urlencoded({ extended: true})) 
app.use(cookieParser());
app.use(cors()); 
app.use("/upload", express.static("upload"));
// ====

// Importando as minhas rotas
import cadastrarUser from "./routes/cadastrar.routes";
import Login from "./routes/login.routes";
import carregarNome from "./routes/carregarNome.routes";
import postagem from "./routes/postagem.routes";
import pesquisarUsuario from "./routes/pesquisa.routes";
import biografia from "./routes/biografia.routes";
import fotoDePerfil from "./routes/fotoPerfil.routes";
import deletarPostagem from "./routes/excluirPostagem.routes";
import minhasPostagemCarregar from "./routes/carregarMinhaPostagem.routes";
import carregarPostagensGerais from "./routes/carregarPostagensGeral.routes";
import mostrarMeuPerfil from "./routes/perfilDoUsuario.routes";
import curtir from "./routes/curtirPostagens.routes";
import seguirUsuario from "./routes/seguirUsuario.routes";
import listaDeSeguidores from "./routes/listagemDePessoasSeguidores.routes";
import listagemDeSeguindos from "./routes/listaDeSeguindo.routes";
import comentar from "./routes/comentarioDaPostagem.routes";
import editarPostagem from "./routes/editarPostagem.routes";
import refresh from "./routes/refreshToken.routes";
import Logout from "./routes/logout.routes";
 
// conectando as rotas no servidor
app.use(cadastrarUser);
app.use(Login);
app.use(carregarNome);
app.use(postagem);
app.use(pesquisarUsuario);
app.use(biografia);
app.use(fotoDePerfil);
app.use(deletarPostagem);
app.use(minhasPostagemCarregar);
app.use(carregarPostagensGerais);
app.use(mostrarMeuPerfil);
app.use(curtir);
app.use(seguirUsuario);
app.use(listaDeSeguidores);
app.use(listagemDeSeguindos);
app.use(comentar);
app.use(editarPostagem);
app.use(refresh);
app.use(Logout);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
});