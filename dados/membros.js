/* CADASTRO CENTRAL DOS MEMBROS
   Edite nomes, categorias, contatos e caminhos das fotos somente aqui.
   Para adicionar fotos: coloque os arquivos em assets/fotos/membros/
   e inclua os caminhos no array "fotos" do membro.
*/
const membros = [
  {
    id: 1,
    nome: "Luana Martins e Rodrigo Martins",
    empresa: "Consórcio",
    categoria: "Consórcios e serviços financeiros",
    foto: "assets/fotos/membros/luana-Martins-e-Rodrigo-Martins.jpeg",
    fotos: [],
    logo: "",
    whatsapps: [
      { label: "WhatsApp — Luana", numero: "43991180818" },
      { label: "WhatsApp — Rodrigo", numero: "43991553007" }
    ],
    instagram: "https://www.instagram.com/luana.loriano?cplk=MTRob2hmNHplczIzeg%3D%3D&utm_source=qr",
    instagramEmpresa: "",
    facebook: ""
  },
  {
    id: 2,
    nome: "Lilian Araujo",
    empresa: "Massoterapia & Bem-estar",
    categoria: "Saúde e bem-estar",
    foto: "",
    fotos: [],
    logo: "",
    whatsapps: [
      { label: "WhatsApp", numero: "43999648180" }
    ],
    instagram: "https://www.instagram.com/lilianaraujo.massoterapia?mdxt=MXZhMDdmMW10dW1xZw==",
    instagramEmpresa: "",
    facebook: ""
  },
  {
    id: 3,
    nome: "Christiane Yumi Noguti",
    empresa: "Yumi Art",
    categoria: "Arte e artesanato",
    foto: "",
    fotos: [],
    logo: "",
    whatsapps: [
      { label: "WhatsApp", numero: "43984879223" }
    ],
    telefoneParaConferir: "(43) 9689-5708",
    instagram: "https://www.instagram.com/78yumi.art/",
    instagramEmpresa: "",
    facebook: "https://www.facebook.com/share/1DYsNFPPJX/"
  },
  {
    id: 4,
    nome: "Henrique Farias Silva",
    empresa: "Farias Lanches",
    categoria: "Alimentação",
    foto: "",
    fotos: [],
    logo: "",
    whatsapps: [
      { label: "WhatsApp", numero: "43988714565" }
    ],
    instagram: "https://www.instagram.com/fariaslannches?hvrq=MWxraTA4M256aDJxMA==",
    instagramEmpresa: "",
    instagramPublicacao: "https://www.instagram.com/p/DB7RFhPqi9T/?cnvx=MWkyN3NnaG5rdnhubQ==",
    facebook: ""
  }
];

const categorias = [
  "Todos",
  "Consórcios e serviços financeiros",
  "Saúde e bem-estar",
  "Arte e artesanato",
  "Alimentação"
];
