/* =====================================================
   MENÚ DE MÓDULOS («Todo el panel», al final de Hoy)
   Los cuadros de «Por atender» solo llevan a lo que tiene algo
   pendiente; desde aquí se llega a cualquier módulo de la app.
   Cuando entre un módulo nuevo, se agrega a MODULOS (y su
   pantalla a app/_layout.js).
   ===================================================== */
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORES } from "../constantes/colores";

export const MODULOS = [
    { nombre: "Pedidos",               icono: "receipt-outline",     ruta: "/pedidos" },
    { nombre: "Transferencias",        icono: "card-outline",        ruta: "/transferencias" },
    { nombre: "Clientas",              icono: "people-outline",      ruta: "/clientes" },
    { nombre: "Productos",             icono: "shirt-outline",       ruta: "/productos" },
    { nombre: "Imágenes",              icono: "images-outline",      ruta: "/imagenes" },
    { nombre: "Inventario",            icono: "cube-outline",        ruta: "/inventario" },
    { nombre: "Capacidad de tejido",   icono: "hourglass-outline",   ruta: "/capacidad" },
    { nombre: "Cupones y promociones", icono: "pricetag-outline",    ruta: "/promociones" },
    { nombre: "Balance",               icono: "wallet-outline",      ruta: "/balance" },
    { nombre: "Estadísticas",          icono: "stats-chart-outline", ruta: "/estadisticas" },
    { nombre: "Origen de las ventas",  icono: "navigate-outline",    ruta: "/origen" },
    { nombre: "Reseñas",               icono: "star-outline",        ruta: "/resenas" },
    { nombre: "Mensajes",              icono: "mail-outline",        ruta: "/mensajes" },
    { nombre: "Compras sin terminar",  icono: "cart-outline",        ruta: "/compras-sin-terminar" },
];

export function MenuDeModulos({ alAbrir }) {
    return (
        <View style={estilos.cuadricula}>
            {MODULOS.map((m) => (
                <Pressable key={m.ruta} onPress={() => alAbrir(m.ruta)} accessibilityRole="button" accessibilityLabel={`Abrir ${m.nombre}`}
                    style={({ pressed }) => [estilos.modulo, pressed && { opacity: 0.6 }]}>
                    <Ionicons name={m.icono} size={22} color={COLORES.azul} />
                    <Text style={estilos.nombre}>{m.nombre}</Text>
                </Pressable>
            ))}
        </View>
    );
}

const estilos = StyleSheet.create({
    cuadricula: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        rowGap: 10,
    },
    modulo: {
        width: "48.5%",
        minHeight: 56,
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        backgroundColor: COLORES.tarjeta,
        borderWidth: 1,
        borderColor: COLORES.borde,
        paddingHorizontal: 12,
        paddingVertical: 10,
    },
    nombre: {
        flex: 1,
        fontSize: 14,
        fontWeight: "700",
        color: COLORES.texto,
    },
});
