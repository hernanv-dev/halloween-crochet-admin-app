/* =====================================================
   BLOQUEO CON LA HUELLA
   La sesión no se cierra nunca, así que la app se protege
   pidiendo la huella (o Face ID, o el PIN del celular):
   - al abrir la app;
   - al volver a ella después de 5 minutos en segundo plano.
   Se puede apagar desde Ajustes, pero para apagarla también
   pide la huella (así nadie la quita si coge el celular).
   ===================================================== */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AppState, StyleSheet, Text, View } from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { Ionicons } from "@expo/vector-icons";
import * as almacen from "./almacen";
import { COLORES } from "../constantes/colores";
import { Boton } from "../componentes/Boton";

const MINUTOS_PARA_VOLVER_A_PEDIR = 5;

const BloqueoContext = createContext(null);

/* ¿Este celular tiene huella, Face ID o PIN configurado? */
async function hayHuellaEnElCelular() {
    try {
        return (await LocalAuthentication.hasHardwareAsync()) && (await LocalAuthentication.isEnrolledAsync());
    } catch {
        return false;
    }
}

async function pedirHuella(mensaje) {
    try {
        const resultado = await LocalAuthentication.authenticateAsync({
            promptMessage:         mensaje,
            cancelLabel:           "Cancelar",
            disableDeviceFallback: false,      // si la huella falla, deja usar el PIN del celular
        });
        return resultado.success;
    } catch {
        return false;
    }
}

/* activo = hay una sesión abierta (sin sesión no hay nada que bloquear) */
export function BloqueoConHuella({ activo, children }) {
    const [disponible, setDisponible] = useState(false);
    const [usarHuella, setUsarHuella] = useState(true);

    /* Si al abrir la app ya había sesión, arranca bloqueada hasta revisar */
    const [bloqueada, setBloqueada] = useState(activo);

    const salioEn       = useRef(null);
    const estadoActual  = useRef({ activo, disponible: false, usarHuella: true });
    estadoActual.current = { activo, disponible, usarHuella };

    const desbloquear = useCallback(async () => {
        const ok = await pedirHuella("Abre el panel de Halloween Crochet");
        if (ok) setBloqueada(false);
    }, []);

    /* Al abrir la app: ¿hay huella y está encendida la opción? */
    useEffect(() => {
        async function revisar() {
            const hay   = await hayHuellaEnElCelular();
            const usar  = (await almacen.leer("huella")) !== "0";   // encendida por defecto
            setDisponible(hay);
            setUsarHuella(usar);
            if (activo && hay && usar) desbloquear();
            else setBloqueada(false);
        }
        revisar();
        // solo al abrir la app: después de iniciar sesión con la contraseña no hace falta la huella
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /* Sin sesión no hay bloqueo */
    useEffect(() => {
        if (!activo) setBloqueada(false);
    }, [activo]);

    /* Al volver a la app después de un rato */
    useEffect(() => {
        const suscripcion = AppState.addEventListener("change", (estado) => {
            if (estado === "background") {
                salioEn.current = Date.now();
                return;
            }
            if (estado === "active" && salioEn.current) {
                const minutosAfuera = (Date.now() - salioEn.current) / 60000;
                salioEn.current = null;
                const { activo, disponible, usarHuella } = estadoActual.current;
                if (activo && disponible && usarHuella && minutosAfuera >= MINUTOS_PARA_VOLVER_A_PEDIR) {
                    setBloqueada(true);
                    desbloquear();
                }
            }
        });
        return () => suscripcion.remove();
    }, [desbloquear]);

    /* Encender o apagar la opción (desde Ajustes): pide la huella para confirmar */
    async function cambiarUsarHuella(nuevoValor) {
        const ok = await pedirHuella(nuevoValor ? "Confirma para usar la huella" : "Confirma para dejar de usar la huella");
        if (!ok) return false;
        await almacen.guardar("huella", nuevoValor ? "1" : "0");
        setUsarHuella(nuevoValor);
        return true;
    }

    return (
        <BloqueoContext.Provider value={{ disponible, usarHuella, cambiarUsarHuella }}>
            {children}
            {activo && bloqueada && (
                <View style={estilos.cortina}>
                    <Ionicons name="lock-closed" size={44} color={COLORES.azul} />
                    <Text style={estilos.titulo}>Panel bloqueado</Text>
                    <Text style={estilos.texto}>Usa tu huella para abrirlo.</Text>
                    <View style={estilos.boton}>
                        <Boton texto="Desbloquear" icono="finger-print" onPress={desbloquear} />
                    </View>
                </View>
            )}
        </BloqueoContext.Provider>
    );
}

export function useBloqueo() {
    return useContext(BloqueoContext);
}

const estilos = StyleSheet.create({
    cortina: {
        ...StyleSheet.absoluteFillObject,       // tapa toda la pantalla
        backgroundColor: COLORES.fondo,
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
    },
    titulo: {
        marginTop: 16,
        fontSize: 22,
        fontWeight: "700",
        color: COLORES.azul,
    },
    texto: {
        marginTop: 6,
        fontSize: 15,
        color: COLORES.textoSuave,
    },
    boton: {
        marginTop: 28,
        alignSelf: "stretch",
    },
});
