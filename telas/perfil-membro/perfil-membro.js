/* PERFIL DO MEMBRO — dados vêm de dados/membros.js. */
(() => {
  const area = document.getElementById("perfil");
  if (!area) return;

  const id = Number(new URLSearchParams(location.search).get("id"));
  const membro = membros.find(item => item.id === id);
  if (!membro) {
    area.innerHTML = "<p>Membro não encontrado. Confira dados/membros.js.</p>";
    return;
  }

  area.innerHTML = "";
  const galeria = (membro.fotos && membro.fotos.length ? membro.fotos : (membro.foto ? [membro.foto] : []));
  const gallery = document.createElement("div");
  gallery.className = "profile-gallery";

  if (galeria.length) {
    const image = document.createElement("img");
    image.className = "profile-photo";
    image.src = `../../${galeria[0]}`;
    image.alt = `Foto de ${membro.nome}`;
    gallery.appendChild(image);

    if (galeria.length > 1) {
      let atual = 0;
      const controls = document.createElement("div");
      controls.className = "gallery-controls";
      const prev = document.createElement("button");
      prev.type = "button"; prev.textContent = "‹"; prev.setAttribute("aria-label","Foto anterior");
      const count = document.createElement("span");
      count.className = "gallery-count";
      const next = document.createElement("button");
      next.type = "button"; next.textContent = "›"; next.setAttribute("aria-label","Próxima foto");
      function show(index) {
        atual = (index + galeria.length) % galeria.length;
        image.src = `../../${galeria[atual]}`;
        count.textContent = `${atual + 1} / ${galeria.length}`;
      }
      prev.addEventListener("click", () => show(atual - 1));
      next.addEventListener("click", () => show(atual + 1));
      show(0);
      controls.append(prev, count, next);
      gallery.appendChild(controls);
    }
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "profile-photo profile-photo-placeholder";
    placeholder.innerHTML = "<span>＋</span><strong>Fotos em breve</strong><small>Adicione os caminhos das imagens em dados/membros.js</small>";
    gallery.appendChild(placeholder);
  }

  const nome = document.createElement("h1");
  nome.className = "profile-name";
  nome.textContent = membro.nome;
  const categoria = document.createElement("span");
  categoria.className = "profile-category";
  categoria.textContent = membro.categoria || "Membro";
  const divider = document.createElement("div");
  divider.className = "profile-divider";
  gallery.append(nome, categoria, divider);
  area.appendChild(gallery);

  if (membro.logo) {
    const logo = document.createElement("img");
    logo.className = "profile-logo";
    logo.src = `../../${membro.logo}`;
    logo.alt = `Logo de ${membro.empresa}`;
    area.appendChild(logo);
  }

  const empresa = document.createElement("h2");
  empresa.className = "profile-company";
  empresa.textContent = membro.empresa || "";
  area.appendChild(empresa);

  const contatos = document.createElement("div");
  contatos.className = "profile-contacts";

  function addContact(label, href, icon, kind, enabled = true) {
    const item = document.createElement(enabled ? "a" : "div");
    item.className = `profile-contact ${kind}${enabled ? "" : " disabled"}`;
    if (enabled) {
      item.href = href;
      item.target = "_blank";
      item.rel = "noopener noreferrer";
    } else {
      item.setAttribute("aria-disabled", "true");
    }
    const img = document.createElement("img");
    img.src = `../../assets/icons/${icon}`;
    img.alt = "";
    const text = document.createElement("span");
    text.textContent = label;
    const arrow = document.createElement("span");
    arrow.className = "contact-arrow";
    arrow.textContent = enabled ? "↗" : "—";
    item.append(img, text, arrow);
    contatos.appendChild(item);
  }

  (membro.whatsapps || []).forEach(contact => {
    const digits = String(contact.numero || "").replace(/\D/g, "");
    const phone = digits.startsWith("55") ? digits : `55${digits}`;
    const valid = digits.length === 10 || digits.length === 11 || digits.length === 12 || digits.length === 13;
    addContact(contact.label || "WhatsApp", `https://wa.me/${phone}`, "whatsapp.svg", "whatsapp", valid);
  });

  if (membro.telefoneParaConferir) {
    addContact(`Telefone para confirmar: ${membro.telefoneParaConferir}`, "", "whatsapp.svg", "whatsapp", false);
  }
  if (membro.instagram) addContact("Instagram", membro.instagram, "instagram.png", "instagram");
  if (membro.instagramEmpresa) addContact("Instagram da empresa", membro.instagramEmpresa, "instagram.png", "instagram");
  if (membro.instagramPublicacao) addContact("Publicação no Instagram", membro.instagramPublicacao, "instagram.png", "instagram");
  if (membro.facebook) addContact("Facebook", membro.facebook, "facebook.svg", "facebook");

  area.appendChild(contatos);
  const note = document.createElement("p");
  note.className = "profile-footnote";
  note.textContent = "Os contatos são informados pelo próprio membro.";
  area.appendChild(note);
})();
