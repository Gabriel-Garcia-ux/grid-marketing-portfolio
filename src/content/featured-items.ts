import { PortfolioItem } from "@/types";

// Destaques de "Minhas Edições" (os 4 favoritos). O modal usa esta lista para as setas ‹ ›.
export type FeaturedItem = {
  id: string;
  title: string;
  category: string;
  poster: string;
  video: string;
  item: PortfolioItem;
};

export const featuredItems: FeaturedItem[] = [
  {
    id: "01",
    title: "A REVOLUÇÃO DO NOMAD CHIP",
    category: "Edição com IA",
    poster: "/imagens moldura/Nova pasta/Nomad eCHIP.png",
    video: "https://youtube.com/shorts/U8dBsqud1uY?feature=share",
    item: {
      id: "E1",
      title: "A Revolução Invisível: Nomad Chip",
      client: "Grid Marketing",
      category: "Edição com IA",
      year: "2024",
      poster: "/imagens moldura/Nova pasta/Nomad eCHIP.png",
      video: "https://youtube.com/shorts/U8dBsqud1uY?feature=share",
      alt: "Moldura do vídeo Nomad eCHIP",
      aiTag: true,
    },
  },
  {
    id: "02",
    title: "O FUTURO NOS OLHOS: RAY-BAN META",
    category: "Edição com IA",
    poster: "/imagens moldura/Nova pasta/Rayban Meta.png",
    video: "https://youtube.com/shorts/ibrldvDBNyg?feature=share",
    item: {
      id: "E2",
      title: "O Futuro nos Olhos: Ray-Ban Meta",
      client: "Grid Marketing",
      category: "Edição com IA",
      year: "2024",
      poster: "/imagens moldura/Nova pasta/Rayban Meta.png",
      video: "https://youtube.com/shorts/ibrldvDBNyg?feature=share",
      alt: "Moldura do vídeo Rayban Meta",
      aiTag: true,
    },
  },
  {
    id: "03",
    title: "DO CAOS BRUTO À OBRA-PRIMA",
    category: "Arquitetura & Marmoraria",
    poster: "/imagens moldura/Nova pasta/do bruto ao projeto.png",
    video: "https://youtube.com/shorts/3Mzjrb7DbNE?feature=share",
    item: {
      id: "E3",
      title: "Do Caos Bruto à Obra-Prima",
      client: "Grid Marketing",
      category: "Arquitetura & Marmoraria",
      year: "2024",
      poster: "/imagens moldura/Nova pasta/do bruto ao projeto.png",
      video: "https://youtube.com/shorts/3Mzjrb7DbNE?feature=share",
      alt: "Moldura do vídeo Do Bruto ao Projeto",
    },
  },
  {
    id: "04",
    title: "O ANÚNCIO QUE ESCALA VENDAS",
    category: "Marketing Digital",
    poster: "/imagens moldura/novos videos/molduras/GRID ANUNCIO.png",
    video: "https://youtube.com/shorts/tkXd3vp7mwc?feature=share",
    item: {
      id: "E4",
      title: "O Anúncio Criado para Escalar Vendas",
      client: "Grid Marketing",
      category: "Marketing Digital",
      year: "2024",
      poster: "/imagens moldura/novos videos/molduras/GRID ANUNCIO.png",
      video: "https://youtube.com/shorts/tkXd3vp7mwc?feature=share",
      alt: "Moldura do vídeo Grid Anúncio",
    },
  },
];
