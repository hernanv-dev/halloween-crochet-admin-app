/* =====================================================
   GRÁFICA DE COLUMNAS (hecha a mano con Views)
   La app no usa librerías de gráficas: las columnas son Views
   con su alto calculado. Hacia arriba lo positivo y hacia abajo
   lo negativo (en rojo). A la izquierda, las líneas de guía con
   su valor; debajo, las etiquetas (no en todas las columnas si
   son muchas, para que no se monten). Tocar una columna la escoge
   (la pantalla muestra su detalle).
   puntos: [{ clave, detalle }] · valores: un número por punto
   etiquetas(punto, i): [arriba, abajo] o null (sin etiqueta)
   textoEje(valor) y textoValor(valor): cómo se escriben los números
   soloEnteros: el eje cuenta de a uno (pedidos, visitas)
   La usan el Balance (mes a mes) y las Estadísticas.
   ===================================================== */
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORES } from "../constantes/colores";
import { escalaDeLaGrafica } from "../utilidades/graficas";

const ALTO = 200;          // el alto de la zona de las columnas
const ANCHO_EJE = 58;      // donde van los valores de las líneas de guía
const ARRIBA = 8;          // el espacio de arriba (para que el valor más alto no se corte)

export function GraficaDeColumnas({ puntos, valores, nombreMedida, etiquetas, textoEje, textoValor, escogido, alEscoger, soloEnteros = false }) {
    const escala = escalaDeLaGrafica(valores, soloEnteros);
    if (!escala) return null;
    const y = (valor) => ((escala.tope - valor) / escala.rango) * ALTO;     // de arriba hacia abajo

    return (
        <View style={estilos.grafica} accessibilityLabel={`${nombreMedida}: gráfica de columnas`}>
            {/* Las líneas de guía con su valor a la izquierda */}
            {escala.guias.map((valor) => (
                <View key={valor} style={[estilos.guia, { top: y(valor) }]} pointerEvents="none">
                    <Text style={estilos.eje} numberOfLines={1}>{textoEje(valor)}</Text>
                    <View style={[estilos.linea, valor === 0 && estilos.lineaBase]} />
                </View>
            ))}
            {/* Una columna por punto */}
            <View style={estilos.columnas}>
                {puntos.map((p, i) => {
                    const valor = valores[i];
                    const arriba = Math.min(y(valor), y(0));
                    const alto = Math.max(valor === 0 ? 0 : 2, Math.abs(y(valor) - y(0)));
                    return (
                        <Pressable key={p.clave} style={estilos.columna} onPress={() => alEscoger(i)}
                            accessibilityRole="button" aria-selected={i === escogido}
                            accessibilityLabel={`${p.detalle}: ${nombreMedida.toLowerCase()} ${textoValor(valor)}`}>
                            <View style={estilos.zona}>
                                {valor !== 0 ? (
                                    <View style={[estilos.barra, { top: arriba, height: alto },
                                        valor < 0 && { backgroundColor: COLORES.rojo },
                                        i === escogido && (valor < 0 ? estilos.barraNegativaEscogida : estilos.barraEscogida)]} />
                                ) : null}
                            </View>
                        </Pressable>
                    );
                })}
            </View>
            {/* Las etiquetas, en su propia fila: cada una centrada bajo su columna (con muchas
                columnas, solo va cada tantas y puede ser más ancha que la columna) */}
            <View style={estilos.etiquetas} pointerEvents="none">
                {puntos.map((p, i) => {
                    const lineas = etiquetas(p, i);
                    if (!lineas) return null;
                    return (
                        <View key={p.clave} style={[estilos.etiqueta, { left: `${((i + 0.5) / puntos.length) * 100}%` }]}>
                            <Text style={[estilos.primera, i === escogido && estilos.escogida]} numberOfLines={1}>{lineas[0]}</Text>
                            {lineas[1] ? <Text style={estilos.segunda} numberOfLines={1}>{lineas[1]}</Text> : null}
                        </View>
                    );
                })}
            </View>
        </View>
    );
}

const estilos = StyleSheet.create({
    grafica: {
        position: "relative",
        paddingLeft: ANCHO_EJE,
        paddingTop: ARRIBA,
    },
    /* 14 de alto y subida 7: la línea queda justo en su valor */
    guia: {
        position: "absolute",
        left: 0,
        right: 0,
        marginTop: ARRIBA - 7,
        height: 14,
        flexDirection: "row",
        alignItems: "center",
    },
    eje: {
        width: ANCHO_EJE - 6,
        fontSize: 10,
        textAlign: "right",
        color: COLORES.textoSuave,
        marginRight: 6,
    },
    linea: {
        flex: 1,
        height: 1,
        backgroundColor: COLORES.borde,
    },
    lineaBase: {
        backgroundColor: COLORES.textoSuave,
    },
    columnas: {
        flexDirection: "row",
    },
    columna: {
        flex: 1,
        alignItems: "center",
    },
    /* Lo ancho de la columna (sin esto mediría 0 y la barra no se vería) */
    zona: {
        height: ALTO,
        alignSelf: "stretch",
    },
    barra: {
        position: "absolute",
        left: "20%",
        right: "20%",
        backgroundColor: COLORES.celeste,
    },
    barraEscogida: {
        backgroundColor: COLORES.azul,
    },
    barraNegativaEscogida: {
        backgroundColor: "#8e1b1b",
    },
    etiquetas: {
        position: "relative",
        height: 34,
    },
    /* 44 de ancho, corrida 22 a la izquierda: queda centrada bajo su columna */
    etiqueta: {
        position: "absolute",
        top: 6,
        width: 44,
        marginLeft: -22,
        alignItems: "center",
    },
    primera: {
        fontSize: 11,
        color: COLORES.textoSuave,
    },
    escogida: {
        fontWeight: "800",
        color: COLORES.azul,
    },
    segunda: {
        fontSize: 10,
        color: COLORES.textoSuave,
    },
});
