/* LISTA DE MEMBROS — lista vertical original, com busca e filtros. */
(() => {
  const lista = document.getElementById("listaMembros");
  const filtros = document.getElementById("filtros");
  const busca = document.getElementById("busca");
  if (!lista || !filtros || !busca) return;

  let categoriaSelecionada = "Todos";

  function renderizarFiltros() {
    filtros.innerHTML = "";
    categorias.forEach(categoria => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "chip" + (categoria === categoriaSelecionada ? " active" : "");
      botao.textContent = categoria;
      botao.addEventListener("click", () => {
        categoriaSelecionada = categoria;
        renderizarFiltros();
        renderizarMembros();
      });
      filtros.appendChild(botao);
    });
  }

  function renderizarMembros() {
    const termo = busca.value.toLocaleLowerCase("pt-BR").trim();
    const encontrados = membros.filter(m => {
      const texto = `${m.nome} ${m.empresa} ${m.categoria}`.toLocaleLowerCase("pt-BR");
      return texto.includes(termo) &&
        (categoriaSelecionada === "Todos" || m.categoria === categoriaSelecionada);
    });

    lista.innerHTML = "";
    if (!encontrados.length) {
      lista.innerHTML = '<p class="empty-state">Nenhum membro encontrado.</p>';
      return;
    }

    encontrados.forEach(m => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "member";
      item.addEventListener("click", () => {
        window.location.href = `../perfil-membro/index.html?id=${m.id}`;
      });

      const foto = document.createElement("img");
      const fotoPath = (m.fotos && m.fotos.length ? m.fotos[0] : m.foto) || "";
      if (fotoPath) {
        foto.src = `../../${fotoPath}`;
        foto.alt = `Foto de ${m.nome}`;
      } else {
        foto.src = "../../assets/icons/menbros.png";
        foto.alt = "Foto ainda não cadastrada";
        foto.classList.add("member-photo-placeholder");
      }

      const texto = document.createElement("div");
      const empresa = document.createElement("b");
      empresa.textContent = m.empresa;
      const nome = document.createElement("div");
      nome.className = "name";
      nome.textContent = m.nome;
      const categoria = document.createElement("small");
      categoria.textContent = m.categoria;
      texto.append(empresa, nome, categoria);

      const seta = document.createElement("span");
      seta.className = "arrow";
      seta.textContent = "›";
      item.append(foto, texto, seta);
      lista.appendChild(item);
    });
  }

  busca.addEventListener("input", renderizarMembros);
  renderizarFiltros();
  renderizarMembros();
})();
