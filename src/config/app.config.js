import { defaultBrand } from "./brand.config";
import { projectData } from "./project.data";

export const appConfig = {
  name: projectData.project.displayName,
  description: projectData.seo.description,
  brand: defaultBrand,
  navigation: [
    { label: "Início", to: "#inicio" },
    { label: "Situações", to: "#situacoes" },
    { label: "Como ajudamos", to: "#servicos" },
    { label: "O escritório", to: "#escritorio" },
    { label: "Dúvidas", to: "#duvidas" },
  ],
};
