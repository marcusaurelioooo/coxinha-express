export type Categoria = {
  id: string;
  nome: string;
  descricao: string;
  emoji: string;
  imagem: string;
  /** CSS object-position pra controlar enquadramento por foto (ex: "center", "center bottom", "center 70%") */
  imagemPos: string;
  destaque?: boolean;
  itens: ItemMenu[];
};

export type ItemMenu = {
  nome: string;
  descricao: string;
  serve: string;
};

export const cardapio: Categoria[] = [
  {
    id: "cones",
    nome: "Cones",
    descricao: "Aquela porção pra você curtir sozinho ou dividir com alguém.",
    emoji: "🍦",
    imagem: "/produtos/IMG_1992.jpg",
    imagemPos: "center 75%",
    itens: [
      {
        nome: "Mini-churros 15 und",
        descricao:
          "Mini-churros crocantes, fritos na hora até alcançar a perfeição dourada. Recheios divinos pra escolher.",
        serve: "1 pessoa",
      },
      {
        nome: "Cone simples 15 und (1 sabor)",
        descricao:
          "Cone de mini salgados com 15 unidades do sabor que você escolher. Pra matar a vontade rapidinho.",
        serve: "1 pessoa",
      },
      {
        nome: "Cone mix 15 und (até 3 sabores)",
        descricao:
          "Cone de mini salgados com 15 unidades e variedade de até 3 sabores. Pra quem não consegue escolher só um.",
        serve: "1 pessoa",
      },
    ],
  },
  {
    id: "combos",
    nome: "Combos",
    descricao: "O cone + um refri geladinho. Combo perfeito.",
    emoji: "🥤",
    imagem: "/produtos/17de1b14-5381-48de-a69a-2681b37c0f61.jpg",
    imagemPos: "center",
    itens: [
      {
        nome: "Mini churros 15 und + refri lata",
        descricao: "Mini churros recheados + um refri lata pra acompanhar.",
        serve: "1 pessoa",
      },
      {
        nome: "Cone simples 15 und (1 sabor) + refri lata",
        descricao: "Cone de mini salgados de 1 sabor + refri lata.",
        serve: "1 pessoa",
      },
      {
        nome: "Cone mix 15 und (até 3 sabores) + refri lata",
        descricao: "Cone de mini salgados com até 3 sabores + refri lata.",
        serve: "1 pessoa",
      },
    ],
  },
  {
    id: "kits-festa",
    nome: "Kits Festa",
    descricao: "120 unidades de mini salgado + Tuchaua 2L. Pra reunir a galera.",
    emoji: "🎉",
    imagem: "/produtos/IMG_2011.jpg",
    imagemPos: "center 35%",
    destaque: true,
    itens: [
      {
        nome: "Kit festa - simples (1 sabor) + Tuchaua 2L",
        descricao:
          "120 unidades de mini salgados do sabor que você escolher + Tuchaua 2L. Serve até 4 pessoas.",
        serve: "4 pessoas",
      },
      {
        nome: "Kit festa - mix (até 6 sabores) + Tuchaua 2L",
        descricao:
          "120 unidades de mini salgados com variedade de até 6 sabores + Tuchaua 2L. Pra agradar todo mundo.",
        serve: "4 pessoas",
      },
    ],
  },
  {
    id: "combos-coca",
    nome: "Combos Coca-Cola",
    descricao: "Mesmo esquema dos kits festa, mas com Coca-Cola 2L.",
    emoji: "🥳",
    imagem: "/produtos/IMG_1999.jpg",
    imagemPos: "center 40%",
    itens: [
      {
        nome: "Kit festa - simples (1 sabor) + Coca-Cola 2L",
        descricao: "120 unidades de mini salgados (1 sabor) + Coca-Cola 2L.",
        serve: "4 pessoas",
      },
      {
        nome: "Kit festa - mix (até 6 sabores) + Coca-Cola 2L",
        descricao:
          "120 unidades de mini salgados com até 6 sabores + Coca-Cola 2L.",
        serve: "4 pessoas",
      },
    ],
  },
];
