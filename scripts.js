
    document.getElementById("cep").addEventListener("blur", async () => {
    const cep = document.getElementById("cep").value;
    if (cep.length === 8) {
        try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
            document.getElementById("rua").value = data.logradouro;
            document.getElementById("bairro").value = data.bairro;
            document.getElementById("cidade").value = data.localidade;
            document.getElementById("estado").value = data.uf;
        }
        } catch (error) {
        console.error("Erro ao buscar CEP:", error);
        }
    }
    });


    document.getElementById("cadastroForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const dados = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        cep: document.getElementById("cep").value,
        rua: document.getElementById("rua").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
    };
    localStorage.setItem("cadastroUsuario", JSON.stringify(dados));
    alert("Dados salvos com sucesso!");
    });


    window.onload = () => {
    const dadosSalvos = localStorage.getItem("cadastroUsuario");
    if (dadosSalvos) {
        const dados = JSON.parse(dadosSalvos);
        document.getElementById("nome").value = dados.nome;
        document.getElementById("email").value = dados.email;
        document.getElementById("cep").value = dados.cep;
        document.getElementById("rua").value = dados.rua;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.cidade;
        document.getElementById("estado").value = dados.estado;
    }

        // Botão de limpar dados
        document.getElementById("limpar").addEventListener("click", () => {
        localStorage.removeItem("cadastroUsuario");
        document.getElementById("cadastroForm").reset();

        });

        };
