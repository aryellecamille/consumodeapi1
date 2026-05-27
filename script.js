const botao = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");

botao.addEventListener("click", buscarUsuarios);

async function buscarUsuarios() {
    resultado.innerHTML = "";

    try {
        const resposta = await fetch(
            "https://jsonplaceholder.typicode.com/users",
            {
                method: "GET"
            }
        );

        if (!resposta.ok) {
            throw new Error("API não está respondendo");
        }

        const usuarios = await resposta.json();

        usuarios.forEach(usuario => {
            const card = document.createElement("div");
            card.classList.add("card-usuario");

            const nome = document.createElement("h3");
            nome.textContent = usuario.name;

            const email = document.createElement("p");
            email.textContent = `E-mail: ${usuario.email}`;

            card.appendChild(nome);
            card.appendChild(email);

            resultado.appendChild(card);
        });

    } catch (erro) {
        const mensagemErro = document.createElement("div");
        mensagemErro.classList.add("erro");
        mensagemErro.textContent =
            "Erro ao buscar os dados. API não está respondendo.";

        resultado.appendChild(mensagemErro);

        console.error("Erro:", erro);
    }
}