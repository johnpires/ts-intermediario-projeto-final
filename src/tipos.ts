export type Predicado<T> = (item: T) => boolean;
export type Transformador<T, R> = (item: T) => R;
export type Comparador<T> = (a: T, b: T) => number;

export interface Resultado<T, E = Error> {
  ok: boolean;
  valor?: T;
  erro?: E;
}

export type ResultadoOk<T> = { ok: true; valor: T };
export type ResultadoErro<E> = { ok: false; erro: E };
export type ResultadoTipado<T, E = Error> = ResultadoOk<T> | ResultadoErro<E>;
