/* Perfis exclusivos da diretoria.
   Preencha whatsapp e instagram com os contatos oficiais. */
const diretoriaPerfis = [
  {
    id: 1,
    nome: "Vanessa Gabriela",
    cargo: "Diretoria",
    empresa: "Ótica Ampla Visão",
    foto: "../../assets/fotos/vanessa.jpeg",
    logo: "../../assets/logos/vanessa-logo.jpg",
    whatsapp: "https://wa.me/554384256728",
    instagram: "https://www.instagram.com/otica_ampla_visao?igsh=MW5iamIwNmliNW5peg==",
  },
  {
    id: 2,
    nome: "Elaine Maia",
    cargo: "Diretoria",
    empresa: "Kumon 5 conjuntos",
    foto: "../../assets/fotos/Elaine.png",
    logo: "../../assets/logos/Elaine-logo.jpg",
    whatsapp: "https://wa.me/554399467539",
    instagram: "https://www.instagram.com/kumon5conjuntos/"
  },
  {
    id: 3,
    nome: "Andreia Rodrigues",
    cargo: "Diretoria",
    empresa: "",
    foto: "../../assets/fotos/andreia.PNG",
    logo: "",
    whatsapp: "",
    instagram: ""
  }
];

(function () {
  const area = document.getElementById("perfil");
  if (!area) return;
  const id = Number(new URLSearchParams(location.search).get("id"));
  const pessoa = diretoriaPerfis.find(item => item.id === id);

  if (!pessoa) {
    area.innerHTML = "<p>Diretor(a) não encontrado(a). Confira o cadastro em perfil-diretoria.js.</p>";
    return;
  }

  area.innerHTML = "";
  const foto = document.createElement("img");
  foto.className = "profile-photo";
  foto.src = pessoa.foto;
  foto.alt = "Foto de " + pessoa.nome;

  const nome = document.createElement("h1");
  nome.className = "profile-name";
  nome.textContent = pessoa.nome;

  const cargo = document.createElement("span");
  cargo.className = "profile-category";
  cargo.textContent = pessoa.cargo;

  const divider = document.createElement("div");
  divider.className = "profile-divider";
  area.append(foto, nome, cargo, divider);

  if (pessoa.logo) {
    const logo = document.createElement("img");
    logo.className = "profile-logo";
    logo.src = pessoa.logo;
    logo.alt = "Logo de " + pessoa.empresa;
    area.appendChild(logo);
  }

  if (pessoa.empresa) {
    const empresa = document.createElement("h2");
    empresa.className = "profile-company";
    empresa.textContent = pessoa.empresa;
    area.appendChild(empresa);
  }

  const contatos = document.createElement("div");
  contatos.className = "profile-contacts";

  function addContact(label, href, icon, kind, enabled) {
    const a = document.createElement(enabled ? "a" : "div");
    a.className = "profile-contact " + kind + (enabled ? "" : " disabled");
    if (enabled) {
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    } else {
      a.setAttribute("aria-disabled", "true");
    }
    const img = document.createElement("img");
    img.src = icon;
    img.alt = "";
    const span = document.createElement("span");
    span.textContent = enabled ? label : label + " — contato não cadastrado";
    const arrow = document.createElement("span");
    arrow.className = "contact-arrow";
    arrow.textContent = enabled ? "↗" : "—";
    a.append(img, span, arrow);
    contatos.appendChild(a);
  }

  const phone = String(pessoa.whatsapp || "").replace(/\D/g, "");
  const validPhone = phone.length >= 12 && phone.length <= 13;
  addContact("WhatsApp", validPhone ? "https://wa.me/" + phone : "", "../../assets/icons/whatsapp.svg", "whatsapp", validPhone);

  const instagram = pessoa.instagram || "";
  const validInstagram = instagram.startsWith("https://www.instagram.com/") && !instagram.includes("/USUARIO");
  addContact("Instagram", instagram, "../../assets/icons/instagram.png", "instagram", validInstagram);

  area.appendChild(contatos);
  const note = document.createElement("p");
  note.className = "profile-footnote";
  note.textContent = "Perfil da diretoria do Círculo Networking.";
  area.appendChild(note);
})();
