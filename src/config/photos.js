// Fotos opcionais. Os arquivos são gerados em src/assets/fotos/ por scripts/preparar-fotos.py.
// Quando um arquivo não existe, a seção usa a composição com o brasão da marca.
const files = import.meta.glob("../assets/fotos/*.webp", { eager: true, import: "default" });

const slots = {
  hero: { width: 1280, height: 853, alt: "Advogado carimbando uma certidão de divórcio sobre a mesa, com duas alianças ao lado" },
  situacoes: { width: 592, height: 444, alt: "Mãos entrelaçadas de um casal diante de um documento com duas alianças e uma caneta" },
  servicos: { width: 1200, height: 675, alt: "Martelo de juiz entre recortes de papel de duas casas, família e carros, representando partilha de bens e guarda dos filhos" },
  escritorio: { width: 726, height: 545, alt: "Martelo de juiz e alianças sobre um contrato de casamento" },
  duvidas: { width: 960, height: 720, alt: "Pessoa segurando uma aliança e uma caneta diante de um documento de divórcio" },
};

export function photo(name) {
  const src = files[`../assets/fotos/${name}.webp`];
  return src ? { src, ...slots[name] } : null;
}
