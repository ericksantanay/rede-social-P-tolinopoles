// buscando o formulario
const formulario = document.querySelector('#formulario-cadastro') as HTMLFormElement;

// #############################
// MENSAGENS PARA O USUARIO
// #############################
const mensagemPreencherOsCampos = document.querySelector('#mensagem-preencha-os-campos')  as HTMLElement;

const mensagemContaCriada = document.getElementById('mensagem-conta-criada') as HTMLElement;

const mensagemMenorDeIdade = document.getElementById('mensagem-menor-de-idade') as HTMLElement;

const mensagemUsuarioEmUso = document.getElementById('mensagem-usuario-esta-em-uso') as HTMLElement;

const mensagemDeErroNoServidor = document.getElementById('mensagem-erro-no-servidor') as HTMLElement;


// condição se o formulario existe
if (formulario) {

    // formulario
    formulario.addEventListener('submit', async function(interromperForm) {
    
        interromperForm.preventDefault()


        const nomeUsuario = document.getElementById('nome');
        const emailUsuario = document.getElementById("email");
        const senhaUsuario = document.getElementById('senha');
        const dataUsuario = document.getElementById('nascimento');

        // Verificando se não esta vindo nulo
        if (nomeUsuario instanceof HTMLInputElement &&
            senhaUsuario instanceof HTMLInputElement &&
            dataUsuario instanceof HTMLInputElement && 
            emailUsuario instanceof HTMLInputElement
        ){
            
                // Value dos inputs 
                let nomeUser = nomeUsuario.value.trim();
                const email = emailUsuario.value.trim();
                let senhaUser = senhaUsuario.value.trim();
                let dataUser = Number(dataUsuario.value); 

                // Depois fazer a verificação para nao permitir que nem uma string seja cadastrada

                // Verificando se o usuario nao esta mandando o input vazio
                if (!nomeUser || !senhaUser || !email || isNaN(dataUser)) {
                    
                    // Aqui esta mostrando a mensagem 
                    let mensagem0 = setTimeout(() => {
                        mensagemPreencherOsCampos.style.display = 'block'
                    }, 10);

                    // aqui esta escondendo a mensagem depois de 4 segundos
                    setTimeout(() => {
                        clearTimeout(mensagem0);
                        mensagemPreencherOsCampos.style.display = 'none'
                    }, 4000)

                    return

                };

                // 
                let dataUserComprimento = String(dataUser)

                // Verificando o comprimento do value que esta vindo do input DateUser
                if (dataUserComprimento.length !== 4) {
                    return alert('Digite a data corretamente');
                };

                // Verificando a Idade do usuarios
                let data =  new Date()

                // Ano atual
                let dataAtual = data.getFullYear();

                // Data atual menos o ano que o usuário colocou
                let idade = (dataAtual - dataUser);

                if (idade < 18) {
                    let mensagem1 = setTimeout(() => {
                        mensagemMenorDeIdade.style.display = 'block'
                    }, 10)

                    // removendo card
                    setTimeout(() => {
                        clearTimeout(mensagem1)
                        mensagemMenorDeIdade.style.display = 'none'
                    }, 4000)

                    return
                };

                try {
                    
                    // Url da API
                    const API_URL = "https://rede-social-p-tolinopoles.onrender.com";

                    const res = await fetch(`${API_URL}/cadastrarUsuarios`, {
                        method: "POST", 
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            nome:  nomeUser,
                            email: email,
                            senha: senhaUser,
                            anoNascimento: dataUser
                        })
                    });

                    if (res.status === 500) {
                        throw new Error("Erro ao carregar os anúncios");
                    };

                    const dadosDeCadastro = await res.json();
                    
                    console.log(dadosDeCadastro);

                    if (dadosDeCadastro.mensagem === "Email já cadastrado") {
                        
                        let mensagemUserExistente = setTimeout(() => {
                            mensagemUsuarioEmUso.style.display = "block";
                        }, 10);
                        
                        setTimeout(() => {
                            clearTimeout(mensagemUserExistente);

                            mensagemUsuarioEmUso.style.display = "none";
                        }, 4000);


                        return
                    }

                    if (dadosDeCadastro.mensagem === "Email ou senha invalidos") {
                        return alert("Email ou senha invalidos");
                    };

                    if (dadosDeCadastro.mensagem === "Nome invalido") {
                        return alert("Nome invalido");
                    };

                    if (dadosDeCadastro.mensagem === "Ano de nascimento invalido") {
                        return alert("Ano de nascimento invalido");
                    };

                    if (dadosDeCadastro.mensagem === "Voce precisa ter 18 anos para continuar") {
                       
                        let mensagemMenorIdade = setTimeout(() => {
                            mensagemMenorDeIdade.style.display = "block"
                        }, 10);
                        
                        setTimeout(() => {
                            clearTimeout(mensagemMenorIdade);
                            mensagemMenorDeIdade.style.display = 'none'
                        }, 4000);

                        return;
                    };

                } catch (error) {

                    let mensagem4 = setTimeout(() => {
                        mensagemDeErroNoServidor.style.display = 'block'
                    }, 10)
                
                    
                    setTimeout(() => {
                        clearTimeout(mensagem4)
                        mensagemDeErroNoServidor.style.display = 'none'
                    }, 4000)

                    return;
                    
                };

        } 

    }); 

}
