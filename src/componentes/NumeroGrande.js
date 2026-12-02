/* =====================================================
   UN NÚMERO GRANDE (Balance y Estadísticas)
   El valor, lo que es («Ganancia», «Ventas»…) y la línea que lo
   compara con el periodo anterior (utilidades/formato.js →
   comparacion): en verde si mejoró, en rojo si empeoró y en gris
   si solo informa. Van de a dos por fila; el principal (la
   ganancia, las ventas) va a lo ancho, de primera. Con «ancho»
   también ocupa toda la fila, pero sin resaltarse (para los que
   traen un valor largo, como «28,4 días hábiles»).
   Un valor negativo (una pérdida) sale en rojo.
   ===================================================== */
import { StyleSheet, Text, View } from "react-native";
import { COLORES } from "../constantes/colores";

export function NumeroGrande({ valor, texto, comparacion, negativo = false, principal = false, ancho = false }) {
    const tono = !comparacion || comparacion.bueno === null ? COLORES.textoSuave : comparacion.bueno ? COLORES.verde : COLORES.rojo;
    return (
        <View style={[estilos.cuadro, ancho && estilos.ancho, principal && estilos.principal]} accessibilityLabel={`${texto}: ${valor}`}>
            <Text style={[estilos.valor, principal && estilos.valorPrincipal, negativo && { color: COLORES.rojo }]}>{valor}</Text>
            <Text style={estilos.texto}>{texto}</Text>
            {comparacion ? <Text style={[estilos.comparacion, { color: tono }]}>{comparacion.texto}</Text> : null}
        </View>
    );
}

const estilos = StyleSheet.create({
    cuadro: {
        flexGrow: 1,
        flexBasis: "45%",
        backgroundColor: COLORES.tarjeta,
        borderWidth: 1,
        borderColor: COLORES.borde,
        padding: 12,
    },
    ancho: {
        flexBasis: "100%",
    },
    principal: {
        flexBasis: "100%",
        borderLeftWidth: 4,
        borderLeftColor: COLORES.azul,
    },
    valor: {
        fontSize: 19,
        fontWeight: "800",
        color: COLORES.azul,
    },
    valorPrincipal: {
        fontSize: 26,
    },
    texto: {
        marginTop: 2,
        fontSize: 13,
        color: COLORES.texto,
    },
    comparacion: {
        marginTop: 6,
        fontSize: 12,
        fontWeight: "700",
    },
});
