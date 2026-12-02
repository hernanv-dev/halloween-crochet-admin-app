/* =====================================================
   BOTÓN DE LA APP
   Un solo botón para toda la app, con tres estilos:
   - "principal": celeste con letra blanca (el de la marca);
   - "secundario": blanco con letra azul;
   - "peligro": blanco con letra roja (cerrar sesión, borrar…).
   Mientras «cargando» es true muestra la ruedita y no se puede tocar.
   tamano="pequeno": más bajito, para botones dentro de una tarjeta.
   ===================================================== */
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORES } from "../constantes/colores";

const VARIANTES = {
    principal:  { fondo: COLORES.celeste, letra: COLORES.blanco, borde: COLORES.celeste },
    secundario: { fondo: COLORES.tarjeta, letra: COLORES.azul,   borde: COLORES.borde },
    peligro:    { fondo: COLORES.tarjeta, letra: COLORES.rojo,   borde: COLORES.borde },
};

export function Boton({ texto, onPress, variante = "principal", icono, cargando = false, deshabilitado = false, tamano = "normal" }) {
    const colores  = VARIANTES[variante];
    const apagado  = cargando || deshabilitado;
    const pequeno  = tamano === "pequeno";

    return (
        <Pressable
            onPress={onPress}
            disabled={apagado}
            accessibilityRole="button"
            accessibilityState={{ disabled: apagado, busy: cargando }}
            style={({ pressed }) => [
                estilos.boton,
                pequeno && estilos.botonPequeno,
                { backgroundColor: colores.fondo, borderColor: colores.borde },
                pressed && estilos.presionado,
                deshabilitado && estilos.deshabilitado,
            ]}
        >
            {cargando ? (
                <ActivityIndicator color={colores.letra} />
            ) : (
                <View style={estilos.contenido}>
                    {icono && <Ionicons name={icono} size={20} color={colores.letra} />}
                    <Text style={[estilos.texto, pequeno && estilos.textoPequeno, { color: colores.letra }]}>{texto}</Text>
                </View>
            )}
        </Pressable>
    );
}

const estilos = StyleSheet.create({
    boton: {
        minHeight: 52,
        borderWidth: 1,
        paddingHorizontal: 24,
        alignItems: "center",
        justifyContent: "center",
    },
    botonPequeno: {
        minHeight: 38,
        paddingHorizontal: 16,
    },
    contenido: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    texto: {
        fontSize: 16,
        fontWeight: "700",
    },
    textoPequeno: {
        fontSize: 14,
    },
    presionado: {
        opacity: 0.75,
    },
    deshabilitado: {
        opacity: 0.45,
    },
});
