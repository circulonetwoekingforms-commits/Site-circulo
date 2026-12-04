/* LINKS DOS FORMULÁRIOS — altere somente os links abaixo. */
const FORM_LINKS = {
  presence: "https://docs.google.com/forms/d/e/1FAIpQLSeKfKKrPm0pP1Xy9jpXeLqyatEB8iB0fBHLeVANsnkvJIdUZA/viewform?usp=header",
  indication: "https://docs.google.com/forms/d/e/1FAIpQLSeRPvwnFiYxJT4EiuylPJi793aaTz131hFdmR5qzJdMQpa4mw/viewform?usp=header",
  newMember: "https://docs.google.com/forms/d/e/1FAIpQLScXbFG9IeRTg5yyTkdIMkWAs0hAQBGNmGT_BlB87mRCcW3D-A/viewform?usp=header"
};

function abrirFormulario(tipo) {
  const link = FORM_LINKS[tipo];
  if (!link) {
    alert("O link deste formulário ainda não foi configurado.");
    return;
  }
  window.open(link, "_blank", "noopener,noreferrer");
}
