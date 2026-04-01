// Índice e demonstração da biblioteca

// ─── Coleções ────────────────────────────────────────────
import { agruparPor, unicoPor, dividirEm, interseccao } from "./colecoes/arrays";
import { filtrarPropriedades, mapearPropriedades } from "./colecoes/objetos";

interface Usuario {
  id: number;
  nome: string;
  cidade: string;
  idade: number;
}

const usuarios: Usuario[] = [
  { id: 1, nome: "Ana", cidade: "São Paulo", idade: 28 },
  { id: 2, nome: "Bruno", cidade: "Rio de Janeiro", idade: 32 },
  { id: 3, nome: "Carlos", cidade: "São Paulo", idade: 25 },
  { id: 4, nome: "Diana", cidade: "Belo Horizonte", idade: 30 },
];

console.log("📚 DEMONSTRAÇÃO DA BIBLIOTECA ts-utils\n");

// Agrupar por cidade
const porCidade = agruparPor(usuarios, u => u.cidade);
console.log("Usuários agrupados por cidade:");
console.log(porCidade);

// Remover duplicatas
const usuariosUnicos = unicoPor(usuarios, u => u.cidade);
console.log("\nUsuários únicos por cidade:", usuariosUnicos.length);

// Dividir em chunks
const chunks = dividirEm(usuarios, 2);
console.log("Dividido em chunks de 2:", chunks);

// ─── Validação ────────────────────────────────────────────
import { criar, requerido, email, minLength, numero } from "./validacao/validators";

const validarEmail = criar(requerido(), email());
const validarNumero = criar(numero());

const resultEmail = validarEmail("usuario@example.com");
const resultEmail2 = validarEmail("invalido");
const resultNum = validarNumero(42);

console.log("\n✅ Validação de Email (correto):", resultEmail);
console.log("❌ Validação de Email (inválido):", resultEmail2);
console.log("✅ Validação de Número:", resultNum);

// ─── Async Control ────────────────────────────────────────
import { debounce, throttle, comRetry } from "./async/control";

const handleResize = debounce(() => {
  console.log("Redimensionamento finalizado");
}, 300);

// Simular múltiplas chamadas
handleResize();
handleResize();
handleResize();

const handleScroll = throttle(() => {
  console.log("Scroll capturado");
}, 1000);

// Retry com simulação
async function apiCall(): Promise<string> {
  console.log("Tentando chamada API...");
  if (Math.random() > 0.5) {
    throw new Error("Falha temporária");
  }
  return "Sucesso!";
}

// ─── Eventos Type-Safe ────────────────────────────────────
import { EventEmitter } from "./eventos/EventEmitter";

interface EventosTeste {
  "usuario:registrado": { email: string; timestamp: number };
  "pedido:criado": { pedidoId: string; valor: number };
}

const bus = new EventEmitter<EventosTeste>();

bus.on("usuario:registrado", ({ email, timestamp }) => {
  console.log(`\n🎯 Novo usuário: ${email} em ${new Date(timestamp).toLocaleString()}`);
});

bus.on("pedido:criado", ({ pedidoId, valor }) => {
  console.log(`🎯 Novo pedido: ${pedidoId} - R$ ${valor}`);
});

// Emitir eventos
bus.emit("usuario:registrado", { email: "novo@example.com", timestamp: Date.now() });
bus.emit("pedido:criado", { pedidoId: "PED-001", valor: 299.90 });

console.log("\n✅ Demonstração concluída!");
