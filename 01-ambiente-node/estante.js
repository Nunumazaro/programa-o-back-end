// ===== LIVRO 1 =====
const livro1 = {
titulo: "Clean Code",
autor: "Robert C. Martin",
preco: 89.9,
estoque: 12,
};
// ===== LIVRO 2 — TROQUE os quatro valores abaixo =====
const livro2 = {
titulo: "Estilhaça-me",
autor: "Tahereh Mafi",
preco: 46.45,
estoque: 26,
};

const livro3 = {
titulo: "Apostando no amor",
autor: "Lynn Painter",
preco: 47.39,
estoque: 23,
};

// Esta linha entrega os dois livros para os outros arquivos usarem
module.exports = { livro1, livro2, livro3 };
