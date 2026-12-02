/* =====================================================
   LAS CUENTAS DE LAS GRÁFICAS DE COLUMNAS
   Hasta dónde llega el eje y dónde van las líneas de guía, con
   números «redondos» (0, 250, 500, 750, 1.000…), y cada cuántas
   columnas se escribe su etiqueta para que no se monten.
   Las usa GraficaDeColumnas (Balance y Estadísticas).
   ===================================================== */

/* Un paso «redondo» para las líneas de guía: 1, 2, 2,5 o 5 por una potencia de 10.
   soloEnteros: para contar pedidos o visitas (no hay medio pedido) */
export function pasoRedondo(maximo, soloEnteros = false) {
    if (!(maximo > 0)) return 1;
    const bruto = maximo / 4;
    const potencia = Math.pow(10, Math.floor(Math.log10(bruto)));
    const base = bruto / potencia;
    const paso = (base <= 1 ? 1 : base <= 2 ? 2 : base <= 2.5 ? 2.5 : base <= 5 ? 5 : 10) * potencia;
    return soloEnteros ? Math.max(1, Math.ceil(paso)) : paso;
}

/* La escala: hasta dónde llega arriba (tope) y abajo (piso, si hay valores negativos, como un
   mes con pérdida) y las líneas de guía de abajo hacia arriba. null si todo está en 0 */
export function escalaDeLaGrafica(valores, soloEnteros = false) {
    const maximo = Math.max(0, ...valores);
    const minimo = Math.min(0, ...valores);
    if (maximo === 0 && minimo === 0) return null;
    const paso = pasoRedondo(Math.max(maximo, -minimo), soloEnteros);
    const tope = Math.ceil(maximo / paso) * paso;
    const piso = Math.floor(minimo / paso) * paso;
    const guias = [];
    for (let v = piso; v <= tope + paso / 2; v += paso) guias.push(v);
    return { tope, piso, rango: (tope - piso) || 1, guias };
}

/* Cada cuántas columnas va una etiqueta: en el celular caben unas 8 sin montarse */
export const cadaCuantasEtiquetas = (columnas, caben = 8) => Math.max(1, Math.ceil(columnas / caben));
