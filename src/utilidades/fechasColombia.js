/* =====================================================
   FECHAS EN HORA DE COLOMBIA
   El servidor manda y recibe los días como "2026-11-25" y las
   fechas con hora como "2026-11-27T00:00", en hora de Colombia
   (UTC−5, sin horario de verano). Aquí se hacen las cuentas con
   esos textos a mano, sin depender de la zona horaria que tenga
   el celular: así dan lo mismo en Android, en iPhone y en el
   navegador.
   Las usan el calendario (CampoFechaHora), Cupones y promociones,
   el Balance y las Estadísticas.
   ===================================================== */
const DESFASE_COLOMBIA = 5 * 3600 * 1000;
const UN_DIA = 24 * 3600 * 1000;

const DIAS  = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
export const MESES_CORTOS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
export const MESES_LARGOS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio",
                             "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/* "2026-11-27T00:00" (hora de Colombia) → milisegundos. Se arma a mano y no con
   new Date("…-05:00"), para que dé lo mismo en cualquier celular */
export function msDeCampo(campo) {
    const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(String(campo || ""));
    if (!m) return NaN;
    return Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5])) + DESFASE_COLOMBIA;
}

/* Milisegundos o una fecha ISO → "2026-11-27T00:00" en hora de Colombia */
export function campoDeFecha(valor) {
    const ms = typeof valor === "number" ? valor : new Date(valor).getTime();
    if (!Number.isFinite(ms)) return "";
    return new Date(ms - DESFASE_COLOMBIA).toISOString().slice(0, 16);
}

/* "2026-11-25" (el día de hoy en Colombia) */
export const hoyEnColombia = (ahora = Date.now()) => campoDeFecha(ahora).slice(0, 10);

/* "2026-11-25" → "2026-11-26" */
export function otroDia(dia, cuantos) {
    const [a, m, d] = dia.split("-").map(Number);
    return new Date(Date.UTC(a, m - 1, d) + cuantos * UN_DIA).toISOString().slice(0, 10);
}

/* "13:05" → "1:05 p. m." */
export function textoHora(hhmm) {
    const [horas, minutos] = String(hhmm).split(":").map(Number);
    const hora12 = horas % 12 === 0 ? 12 : horas % 12;
    return `${hora12}:${String(minutos).padStart(2, "0")} ${horas < 12 ? "a. m." : "p. m."}`;
}

/* "2026-11-25" → "mié 25 nov" (con el año, si no es este) */
export function textoDelDia(dia, ahora = Date.now()) {
    if (!dia) return "";
    const [a, m, d] = dia.split("-").map(Number);
    const semana = DIAS[new Date(Date.UTC(a, m - 1, d)).getUTCDay()];
    const anio = a !== Number(hoyEnColombia(ahora).slice(0, 4)) ? ` ${a}` : "";
    return `${semana} ${d} ${MESES_CORTOS[m - 1]}${anio}`;
}

/* "2026-11-27T00:00" → "vie 27 nov, 12:00 a. m." (con el año, si no es este) */
export function textoFecha(campo, ahora = Date.now()) {
    if (!campo) return "";
    const [dia, hhmm] = campo.split("T");
    return `${textoDelDia(dia, ahora)}, ${textoHora(hhmm)}`;
}

/* Una fecha ISO → "3 nov" (con el año, si no es este) */
export function diaCorto(valor, ahora = Date.now()) {
    const campo = campoDeFecha(valor);
    if (!campo) return "";
    const [a, m, d] = campo.slice(0, 10).split("-").map(Number);
    return `${d} ${MESES_CORTOS[m - 1]}${a !== Number(hoyEnColombia(ahora).slice(0, 4)) ? ` ${a}` : ""}`;
}

/* Las horas de una promoción se mueven de media en media hora ("23:59" + → "00:00",
   "23:59" − → "23:30"). Da la vuelta a la medianoche: el día se escoge aparte */
export function moverHora(hhmm, direccion) {
    const [h, m] = String(hhmm).split(":").map(Number);
    const total = h * 60 + m;
    const nuevo = direccion > 0 ? Math.floor(total / 30) * 30 + 30 : Math.ceil(total / 30) * 30 - 30;
    const vuelta = ((nuevo % 1440) + 1440) % 1440;
    return `${String(Math.floor(vuelta / 60)).padStart(2, "0")}:${String(vuelta % 60).padStart(2, "0")}`;
}

/* Las semanas de un mes para el calendario (la semana empieza el lunes):
   [[null, null, "2026-11-01"…], …] — null es una casilla vacía */
export function semanasDelMes(anio, mes) {
    const primero = (new Date(Date.UTC(anio, mes - 1, 1)).getUTCDay() + 6) % 7;     // 0 = lunes
    const cuantos = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
    const casillas = Array(primero).fill(null);
    for (let d = 1; d <= cuantos; d++) casillas.push(`${anio}-${String(mes).padStart(2, "0")}-${String(d).padStart(2, "0")}`);
    while (casillas.length % 7) casillas.push(null);
    const semanas = [];
    for (let i = 0; i < casillas.length; i += 7) semanas.push(casillas.slice(i, i + 7));
    return semanas;
}

/* ---------- Días y meses escritos "2026-10-05" y "2026-10" ---------- */

/* "2026-10-05" → "5 oct 2026" */
export function fechaCorta(dia) {
    const [a, m, d] = String(dia || "").split("-").map(Number);
    return a && m && d ? `${d} ${MESES_CORTOS[m - 1]} ${a}` : "";
}

/* "2026-10-05" → "5 de octubre" */
export function diaEnPalabras(dia) {
    const [a, m, d] = String(dia || "").split("-").map(Number);
    return a && m && d ? `${d} de ${MESES_LARGOS[m - 1]}` : "";
}

/* "2026-10" → "octubre de 2026" */
export function textoMes(mes) {
    const [a, m] = String(mes || "").split("-").map(Number);
    return a && m ? `${MESES_LARGOS[m - 1]} de ${a}` : "";
}

/* "2026-10" → "2026-11" (n meses después; n puede ser negativo) */
export function sumarMeses(mes, n) {
    const [a, m] = mes.split("-").map(Number);
    const total = a * 12 + (m - 1) + n;
    return `${Math.floor(total / 12)}-${String((total % 12) + 1).padStart(2, "0")}`;
}

/* "2026-02" → "2026-02-28" */
export function ultimoDia(mes) {
    const [a, m] = mes.split("-").map(Number);
    return `${mes}-${String(new Date(Date.UTC(a, m, 0)).getUTCDate()).padStart(2, "0")}`;
}
