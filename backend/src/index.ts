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
import carregarMinhaBiografia from "./routes/carregarMinhaBiografia.routes";
import fotoDePerfil from "./routes/fotoPerfil.routes";
import carregarFotoDePerfil from "./routes/carregarFotoDePerfil.routes";
import deletarPostagem from "./routes/excluirPostagem.routes";
import minhasPostagemCarregar from "./routes/carregarMinhaPostagem.routes";
import carregarPostagensGerais from "./routes/carregarPostagensGeral.routes";
import mostrarMeuPerfil from "./routes/perfilDoUsuario.routes";
import curtir from "./routes/curtirPostagens.routes";

 
// conectando as rotas no servidor
app.use(cadastrarUser);
app.use(Login);
app.use(carregarNome);
app.use(postagem);
app.use(pesquisarUsuario);
app.use(biografia);
app.use(carregarMinhaBiografia);
app.use(fotoDePerfil);
app.use(carregarFotoDePerfil);
app.use(deletarPostagem);
app.use(minhasPostagemCarregar);
app.use(carregarPostagensGerais);
app.use(mostrarMeuPerfil);
app.use(curtir);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
});