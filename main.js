async function buscar() {
    const username = document.getElementById('user').value.trim();
    const resultado = document.getElementById('resultado');

    if (!username) {
        alert('Digite o nome de usuário do GitHub');
        return;
    }

    const url = `https://api.github.com/users/${username}`;

    try {
        resultado.classList.remove("d-none");
        resultado.innerHTML = "<p>Carregando...</p>";

        const resposta = await fetch(url);
        if (!resposta.ok) throw new Error('Usuário não encontrado');

        const data = await resposta.json();

        resultado.innerHTML = `
            <div class="perfil">
                <img src="${data.avatar_url}" alt="Avatar de ${data.login}">
                <h2>${data.name || data.login}</h2>
                <p>${data.bio || "Sem biografia disponível"}</p>
                <p><strong>Repositórios:</strong> ${data.public_repos}</p>
                <p><strong>Seguidores:</strong> ${data.followers}</p>
                <p><strong>Seguindo:</strong> ${data.following}</p>
                <p><strong>Localização:</strong> ${data.location || "Não informada"}</p>
                <a href="${data.html_url}" target="_blank">Ver perfil no GitHub</a>
            </div>
        `;
    } catch (err) {
        resultado.innerHTML = `<p class="text-danger">${err.message}</p>`;
        resultado.classList.remove("d-none");
    }
}
