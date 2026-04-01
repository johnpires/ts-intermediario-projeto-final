import type { ResultadoTipado } from "../tipos";

type Validador<T> = (valor: T) => string | null;

export function criar<T>(...regras: Validador<T>[]) {
  return function validar(valor: T): ResultadoTipado<T, string[]> {
    const erros = regras
      .map(r => r(valor))
      .filter((e): e is string => e !== null);

    if (erros.length > 0) return { ok: false, erro: erros };
    return { ok: true, valor };
  };
}

// Validadores prontos
export const requerido = (msg = "Campo obrigatório"): Validador<string> =>
  v => v?.trim().length > 0 ? null : msg;

export const minLength = (min: number, msg?: string): Validador<string> =>
  v => v.length >= min ? null : msg ?? `Mínimo ${min} caracteres`;

export const maxLength = (max: number, msg?: string): Validador<string> =>
  v => v.length <= max ? null : msg ?? `Máximo ${max} caracteres`;

export const email = (msg = "Email inválido"): Validador<string> =>
  v => /^[^@]+@[^@]+\.[^@]+$/.test(v) ? null : msg;

export const numero = (msg = "Deve ser número"): Validador<unknown> =>
  v => typeof v === "number" && !isNaN(v) ? null : msg;

export const min = (minVal: number, msg?: string): Validador<number> =>
  v => v >= minVal ? null : msg ?? `Mínimo: ${minVal}`;

export const max = (maxVal: number, msg?: string): Validador<number> =>
  v => v <= maxVal ? null : msg ?? `Máximo: ${maxVal}`;

export const regex = (padrão: RegExp, msg = "Formato inválido"): Validador<string> =>
  v => padrão.test(v) ? null : msg;

// Exemplo de uso
const validarEmail = criar(requerido(), email());
const resultado = validarEmail("invalido");
if (!resultado.ok) {
  console.log(resultado.erro); // ["Email inválido"]
}
