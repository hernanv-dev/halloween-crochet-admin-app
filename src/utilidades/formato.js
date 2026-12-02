/* =====================================================
   CÓMO SE ESCRIBEN LOS NÚMEROS
   Pesos con puntos de miles y el signo menos de verdad (−),
   plurales («1 pedido», «3 pedidos»), decimales con coma y lo
   que se escribe en una casilla de pesos o de porcentaje.
   Hechos a mano y no con toLocaleString: así se ven igual en
   Android, en iPhone y en el navegador.
   Los usan el Balance y las Estadísticas.
   ===================================================== */

export const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

/* 45000 → "$45.000"; -16690 → "−$16.690" (con el signo menos de verdad, no un guion) */
export function pesos(valor) {
    const n = Math.round(Number(valor) || 0);
    return `${n < 0 ? "−" : ""}$${miles(Math.abs(n))}`;
}

/* Para lo que se resta: "−$16.690" (o "$0") */
export function menos(valor) {
    const n = Math.abs(Math.round(Number(valor) || 0));
    return n === 0 ? "$0" : `−$${miles(n)}`;
}

/* Para el eje de la gráfica: "$1,2 M", "$350 mil", "$800" */
export function pesosCortos(valor) {
    const n = Math.round(Number(valor) || 0);
    const signo = n < 0 ? "−" : "";
    const a = Math.abs(n);
    if (a >= 1000000) return `${signo}$${String(Math.round(a / 100000) / 10).replace(".", ",")} M`;
    if (a >= 1000)    return `${signo}$${Math.round(a / 1000)} mil`;
    return `${signo}$${a}`;
}

export const plural = (cantidad, uno, varios) => `${miles(cantidad)} ${Number(cantidad) === 1 ? uno : varios}`;

/* Lo que se escribe en una casilla de pesos: "45000", "45.000" o "$ 45.000" → 45000.
   null si está vacía; NaN si no sirve (los pesos no llevan centavos) */
export function leerPesos(texto) {
    const limpio = String(texto ?? "").trim().replace(/[.,]\d{2}$/, "").replace(/[\s$.,]/g, "");
    if (limpio === "") return null;
    return /^\d{1,9}$/.test(limpio) ? Number(limpio) : NaN;
}

/* Mientras se escribe, los pesos se ven con puntos de miles: "45000" → "45.000" */
export function pesosAlEscribir(texto) {
    const valor = leerPesos(texto);
    return valor === null || Number.isNaN(valor) ? texto : miles(valor);
}

/* 2.65 → "2,65"; 19 → "19"; 1234.5 → "1.234,5" (como mucho «decimales» decimales, sin ceros de más) */
export function decimal(valor, decimales = 1) {
    const n = Number(valor) || 0;
    const [entero, fraccion] = String(Math.abs(Math.round(n * 10 ** decimales) / 10 ** decimales)).split(".");
    return `${n < 0 ? "−" : ""}${miles(entero)}${fraccion ? `,${fraccion}` : ""}`;
}

/* Lo que se escribe con decimales: "2,65" o "2.65" → 2.65 (null si está vacío; NaN si no sirve) */
export function leerDecimal(texto, decimales = 3) {
    const limpio = String(texto ?? "").trim().replace(",", ".");
    if (limpio === "") return null;
    return new RegExp(`^\\d{1,3}(\\.\\d{1,${decimales}})?$`).test(limpio) ? Number(limpio) : NaN;
}

/* La línea que compara un número con el del periodo anterior: { texto, bueno } o null.
   bueno: true (verde), false (rojo) o null (gris, solo informa).
   formato: cómo se escribe el valor de antes (pesos, o miles para contar).
   alReves: en lo que cuesta, subir es lo malo */
export function comparacion(dato, { formato = pesos, alReves = false } = {}) {
    if (!dato || dato.anterior === null || dato.anterior === undefined) return null;
    if (dato.cambio === null) return { texto: `Antes: ${formato(dato.anterior)}`, bueno: null };
    if (dato.cambio === 0) return { texto: "= Igual que el periodo anterior", bueno: null };
    const sube = dato.cambio > 0;
    return { texto: `${sube ? "▲" : "▼"} ${miles(Math.abs(dato.cambio))} % · antes: ${formato(dato.anterior)}`, bueno: alReves ? !sube : sube };
}

/* «crop tops» → «Crop tops» */
export const mayuscula = (texto) => (texto ? texto.charAt(0).toUpperCase() + texto.slice(1) : "");
