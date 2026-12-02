/* =====================================================
   _layout.js — EL MARCO DE TODA LA APP
   Expo Router carga este archivo antes que cualquier pantalla.
   - SesionProvider: comparte la sesión con todas las pantallas.
   - BloqueoConHuella: tapa la app con la huella al abrirla.
   - Stack: apila las pantallas (la nueva queda encima y el
     botón de atrás la quita).
   - Stack.Protected: con sesión solo existen las pantallas del
     panel; sin sesión, solo el inicio de sesión. Así nadie llega
     a una pantalla del panel sin haber entrado.
   - NotificacionesDelCelular: registra el celular para que suene
     con los avisos y abre la pantalla al tocar una notificación.
   ===================================================== */
import { ActivityIndicator, View } from "react-native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { SesionProvider, useSesion } from "../src/sesion/SesionContext";
import { BloqueoConHuella } from "../src/sesion/BloqueoConHuella";
import { NotificacionesDelCelular } from "../src/sesion/NotificacionesDelCelular";
import { COLORES } from "../src/constantes/colores";

/* Encabezado de las pantallas internas (Pedidos, Ajustes, Sesiones…) */
const ENCABEZADO = {
    headerShown:         true,
    headerStyle:         { backgroundColor: COLORES.fondo },
    headerTintColor:     COLORES.azul,
    headerTitleStyle:    { fontWeight: "700" },
    headerShadowVisible: false,
    headerBackTitle:     "Atrás",
};

function Navegacion() {
    const { cargando, llave } = useSesion();

    /* Mientras se lee la sesión guardada (una fracción de segundo) */
    if (cargando) {
        return (
            <View style={{ flex: 1, backgroundColor: COLORES.fondo, alignItems: "center", justifyContent: "center" }}>
                <ActivityIndicator color={COLORES.azul} />
            </View>
        );
    }

    const conSesion = Boolean(llave);

    return (
        <BloqueoConHuella activo={conSesion}>
            <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: COLORES.fondo } }}>
                <Stack.Protected guard={conSesion}>
                    <Stack.Screen name="index" />
                    <Stack.Screen name="avisos"   options={{ ...ENCABEZADO, title: "Avisos" }} />
                    <Stack.Screen name="ajustes"  options={{ ...ENCABEZADO, title: "Ajustes" }} />
                    <Stack.Screen name="ajustes-avisos" options={{ ...ENCABEZADO, title: "Ajustes de avisos" }} />
                    <Stack.Screen name="sesiones" options={{ ...ENCABEZADO, title: "Sesiones activas" }} />
                    <Stack.Screen name="pedidos/index" options={{ ...ENCABEZADO, title: "Pedidos" }} />
                    <Stack.Screen name="pedidos/[id]"  options={{ ...ENCABEZADO, title: "Pedido" }} />
                    <Stack.Screen name="transferencias/index" options={{ ...ENCABEZADO, title: "Transferencias" }} />
                    <Stack.Screen name="transferencias/[id]"  options={{ ...ENCABEZADO, title: "Transferencia" }} />
                    <Stack.Screen name="transferencias/nuevo" options={{ ...ENCABEZADO, title: "Nuevo pedido por chat" }} />
                    <Stack.Screen name="transferencias/cuentas" options={{ ...ENCABEZADO, title: "Cuentas para recibir pagos" }} />
                    <Stack.Screen name="mensajes" options={{ ...ENCABEZADO, title: "Mensajes" }} />
                    <Stack.Screen name="resenas"  options={{ ...ENCABEZADO, title: "Reseñas" }} />
                    <Stack.Screen name="link-resena" options={{ ...ENCABEZADO, title: "Nuevo link de reseña" }} />
                    <Stack.Screen name="compras-sin-terminar" options={{ ...ENCABEZADO, title: "Compras sin terminar" }} />
                    <Stack.Screen name="inventario" options={{ ...ENCABEZADO, title: "Inventario" }} />
                    <Stack.Screen name="capacidad"  options={{ ...ENCABEZADO, title: "Capacidad de tejido" }} />
                    <Stack.Screen name="clientes/index" options={{ ...ENCABEZADO, title: "Clientas" }} />
                    <Stack.Screen name="clientes/[id]"  options={{ ...ENCABEZADO, title: "Ficha de la clienta" }} />
                    <Stack.Screen name="promociones"    options={{ ...ENCABEZADO, title: "Cupones y promociones" }} />
                    <Stack.Screen name="balance"        options={{ ...ENCABEZADO, title: "Balance" }} />
                    <Stack.Screen name="estadisticas"   options={{ ...ENCABEZADO, title: "Estadísticas" }} />
                    <Stack.Screen name="productos/index" options={{ ...ENCABEZADO, title: "Productos" }} />
                    <Stack.Screen name="productos/[id]"  options={{ ...ENCABEZADO, title: "Prenda" }} />
                    <Stack.Screen name="productos/editar" options={{ ...ENCABEZADO, title: "Prenda" }} />
                    <Stack.Screen name="productos/orden" options={{ ...ENCABEZADO, title: "Orden en la tienda" }} />
                    <Stack.Screen name="productos/categorias" options={{ ...ENCABEZADO, title: "Categorías" }} />
                    <Stack.Screen name="imagenes"       options={{ ...ENCABEZADO, title: "Imágenes de la tienda" }} />
                    <Stack.Screen name="origen"         options={{ ...ENCABEZADO, title: "Origen de las ventas" }} />
                </Stack.Protected>
                <Stack.Protected guard={!conSesion}>
                    <Stack.Screen name="login" />
                </Stack.Protected>
            </Stack>
            <NotificacionesDelCelular activo={conSesion} />
        </BloqueoConHuella>
    );
}

export default function MarcoDeLaApp() {
    return (
        <SafeAreaProvider>
            <SesionProvider>
                <Navegacion />
            </SesionProvider>
            <StatusBar style="dark" />
        </SafeAreaProvider>
    );
}
