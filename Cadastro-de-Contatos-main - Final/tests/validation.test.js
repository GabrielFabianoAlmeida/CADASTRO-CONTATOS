const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const CAMINHO_VALIDATION = path.join(__dirname, "..", "validation.js");

const contexto = {};
vm.createContext(contexto);
vm.runInContext(fs.readFileSync(CAMINHO_VALIDATION, "utf8"), contexto);

const {
  validarTelefone,
  validarEmail,
  validarNome,
  validarAnoNascimento,
  emailJaExiste,
} = contexto;

test("T01 - validarTelefone: vazio -> 'Informe o telefone.'", () => {
  assert.strictEqual(validarTelefone(""), "Informe o telefone.");
});

test("T02 - validarTelefone: '123' -> mensagem de 10 ou 11 dígitos", () => {
  assert.match(validarTelefone("123"), /10 ou 11 dígitos/);
});

test("T03 - validarTelefone: '0899999999' -> 'DDD inválido.'", () => {
  assert.strictEqual(validarTelefone("0899999999"), "DDD inválido.");
});

test("T04 - validarTelefone: '11888888888' -> mensagem sobre o dígito 9", () => {
  assert.match(validarTelefone("11888888888"), /9/);
});

test("T05 - validarTelefone: '(11) 99999-9999' -> texto vazio (válido)", () => {
  assert.strictEqual(validarTelefone("(11) 99999-9999"), "");
});

test("T06 - validarTelefone: '11999999999abc' -> mensagem de erro", () => {
  assert.notStrictEqual(validarTelefone("11999999999abc"), "");
});

test("T07 - validarEmail: 'ana@' -> mensagem de erro", () => {
  assert.notStrictEqual(validarEmail("ana@"), "");
});

test("T08 - validarNome: '---' -> mensagem de erro", () => {
  assert.notStrictEqual(validarNome("---"), "");
});

test("T09 - validarAnoNascimento: '1800' -> mensagem de erro", () => {
  assert.notStrictEqual(validarAnoNascimento("1800"), "");
});

const contatos = [
  { id: "a1", email: "ana@exemplo.com" },
  { id: "b2", email: "bia@exemplo.com" },
];

test("T10 - emailJaExiste: mesmo e-mail de outro contato ('ANA@exemplo.com') -> true", () => {
  assert.strictEqual(emailJaExiste("ANA@exemplo.com", contatos, "b2"), true);
});

test("T11 - emailJaExiste: mesmo e-mail no próprio contato em edição -> false", () => {
  assert.strictEqual(emailJaExiste("ana@exemplo.com", contatos, "a1"), false);
});







