# TypeScript Intermediário: Biblioteca de Utilitários

## Sobre o Projeto

Este é o **projeto final do curso TypeScript Intermediário**, oferecido pela DestinoDev. É uma biblioteca completa de utilitários TypeScript que aplica conceitos avançados como generics, conditional types, mapped types, validação e padrões type-safe.

## Descrição

A **ts-utils** é uma biblioteca que encapsula padrões comuns de forma totalmente type-safe:

- 📦 **Utilitários de Coleções** — operações em arrays e objetos com inferência automática
- ✅ **Sistema de Validação** — composição de validadores com erros tipados
- ⏱️ **Controle Async** — retry, debounce, throttle com type-safety
- 🎯 **Eventos Type-Safe** — EventEmitter genérico com discriminação de tipos
- 🔄 **Generics Avançados** — funções reutilizáveis com qualquer tipo
- 🎭 **Conditional Types** — lógica no sistema de tipos

## Pré-requisitos

- **Node.js**: versão 16.x ou superior
- **npm**: versão 7.x ou superior
- Conhecimento de **TypeScript Básico** (tipos, interfaces, generics simples)

## Instalação

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd ts-intermediario-projeto-final
```

2. Instale as dependências:
```bash
npm install
```

## Como Usar

### Compilar e Executar

```bash
# Compilar TypeScript para JavaScript
npm run build

# Executar o projeto
npm start

# Ou em um só comando
npm run run
```

### Modo de Desenvolvimento

```bash
# Monitorar mudanças e recompilar automaticamente
npm run dev
```

## Estrutura do Projeto

```
ts-intermediario-projeto-final/
├── src/
│   ├── tipos.ts                    # Tipos compartilhados
│   ├── colecoes/
│   │   ├── arrays.ts              # Utilitários para arrays
│   │   └── objetos.ts             # Utilitários para objetos
│   ├── validacao/
│   │   └── validators.ts          # Sistema de validação
│   ├── async/
│   │   └── control.ts             # Controle assíncrono
│   ├── eventos/
│   │   └── EventEmitter.ts        # EventEmitter type-safe
│   └── index.ts                    # Demonstração e re-exports
├── dist/                           # Código compilado (gerado)
├── package.json                    # Configuração do projeto
├── tsconfig.json                   # Configuração do TypeScript
├── .gitignore                      # Arquivos ignorados
└── README.md                       # Este arquivo
```

### Módulos e Funções

#### colecoes/arrays.ts
- `agruparPor<T, K>()` — Agrupa array por chave
- `unicoPor<T, K>()` — Remove duplicatas
- `dividirEm<T>()` — Divide em chunks
- `achatar<T>()` — Achata arrays
- `interseccao<T>()` — Encontra interseção

#### colecoes/objetos.ts
- `filtrarPropriedades<T>()` — Filtra propriedades
- `mapearPropriedades<T, V>()` — Mapeia valores
- `todasValidas<T>()` — Valida todas as propriedades
- `mesclar<T>()` — Mescla objetos
- `selecionarChaves<T, K>()` — Seleciona chaves específicas

#### validacao/validators.ts
- `criar<T>()` — Compõe validadores
- `requerido()` — Campo obrigatório
- `minLength()`, `maxLength()` — Validação de comprimento
- `email()` — Validação de email
- `numero()`, `min()`, `max()` — Validação numérica
- `regex()` — Validação com padrão

#### async/control.ts
- `comRetry<T>()` — Retry com backoff exponencial
- `debounce<T>()` — Debounce de funções
- `throttle<T>()` — Throttle de funções
- `executarComLimite<T>()` — Limita concorrência

#### eventos/EventEmitter.ts
- `EventEmitter<T>` — Classe genérica para eventos
- `on<K>()` — Registra listener
- `once<K>()` — Listener única execução
- `emit<K>()` — Emite evento
- `off<K>()` — Remove listener

## Exemplo de Uso

### Coleções

```typescript
import { agruparPor, unicoPor } from "./colecoes/arrays";

interface Usuario {
  id: number;
  nome: string;
  cidade: string;
}

const usuarios: Usuario[] = [
  { id: 1, nome: "Ana", cidade: "SP" },
  { id: 2, nome: "Bruno", cidade: "RJ" },
];

// Agrupar por cidade
const porCidade = agruparPor(usuarios, u => u.cidade);
// Tipo: Record<string, Usuario[]>

// Remover duplicatas
const unicos = unicoPor(usuarios, u => u.cidade);
// Tipo: Usuario[]
```

### Validação

```typescript
import { criar, requerido, email, minLength } from "./validacao/validators";

const validarEmail = criar(
  requerido("Email é obrigatório"),
  minLength(5, "Email muito curto"),
  email("Email inválido")
);

const resultado = validarEmail("usuario@example.com");

if (resultado.ok) {
  console.log("Email válido:", resultado.valor);
} else {
  console.log("Erros:", resultado.erro); // string[]
}
```

### Async Control

```typescript
import { debounce, throttle, comRetry } from "./async/control";

// Debounce
const salvarFormulario = debounce(async () => {
  console.log("Formulário salvo");
}, 500);

// Throttle
const handleScroll = throttle(() => {
  console.log("Scroll capturado");
}, 100);

// Retry
const dados = await comRetry(
  () => fetch("/api/dados").then(r => r.json()),
  3,      // maxTentativas
  1000    // delayBaseMs
);
```

### Eventos Type-Safe

```typescript
import { EventEmitter } from "./eventos/EventEmitter";

interface Eventos {
  "usuario:criado": { id: number; nome: string };
  "pedido:pago": { pedidoId: string; valor: number };
}

const bus = new EventEmitter<Eventos>();

// Type-safe: TypeScript sabe os parâmetros
bus.on("usuario:criado", ({ id, nome }) => {
  console.log(`Usuário ${nome} criado`);
});

// Type-safe: TypeScript valida os dados emitidos
bus.emit("usuario:criado", { id: 1, nome: "Maria" }); // ✅

// Erro de compilação:
// bus.emit("usuario:criado", { id: "x" }); // ❌ id deve ser number
```

## Objetivos de Aprendizado Alcançados

Ao completar este projeto, você aprendeu:

✅ **Generics Avançados** — funções reutilizáveis com constraints (\`<T extends ...\>`)
✅ **Conditional Types** — lógica no sistema de tipos (\`T extends U ? A : B\`)
✅ **Mapped Types** — transformar todas as propriedades (\`Record<K, T>\`)
✅ **Template Literal Types** — tipos baseados em strings
✅ **Discriminated Unions** — tipos discriminados com \`ok: true/false\`
✅ **Utility Types** — Pick, Omit, Partial, Record, ReturnType, Parameters
✅ **Type Guards** — funções que refinam tipos (\`is\` keyword)
✅ **Overloads** — múltiplas assinaturas para uma função
✅ **Decorators** — padrão decorator em classes (experimental)
✅ **Inferência de Tipos** — TypeScript deduz tipos complexos automaticamente

## Recursos Úteis

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/)
- [Type Challenges](https://github.com/type-challenges/type-challenges)
- [Generics - Deep Dive](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [Conditional Types](https://www.typescriptlang.org/docs/handbook/2/conditional-types.html)
- [Mapped Types](https://www.typescriptlang.org/docs/handbook/2/mapped-types.html)

## Próximos Passos

Após dominar este curso, explore:

- **TypeScript Avançado** — API Clients type-safe, Decorators, Advanced Patterns
- **Integrações Reais**:
  - Publicar no npm como biblioteca pública
  - Integrar em projetos React, Vue ou Angular
  - Usar em APIs com Express ou NestJS
  - Aplicar padrões em projetos de produção

## Publicando a Biblioteca (Opcional)

```bash
# Preparar para publicação
npm run build

# Login no npm
npm login

# Publicar (altere o nome em package.json primeiro)
npm publish
```

## Licença

MIT

## Autor

Criado como projeto educacional pela **DestinoDev** - Aprenda Desenvolvimento Web
