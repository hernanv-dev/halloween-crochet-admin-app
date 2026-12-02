/* =====================================================
   HOJA QUE SUBE DESDE ABAJO
   El marco de todos los formularios cortos de la app (cambiar
   estado, registrar un abono, cambiar la talla…): fondo oscuro
   detrás, título con la ✕ para cerrar, el contenido con scroll
   y los botones abajo (pie), que no se tapan con el teclado.
   Tocar el fondo oscuro también la cierra.
   ===================================================== */
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { COLORES } from "../constantes/colores";

export function Hoja({ visible, titulo, alCerrar, pie, children }) {
    const margenes = useSafeAreaInsets();
    return (
        <Modal visible={visible} transparent animationType="slide" onRequestClose={alCerrar}>
            <KeyboardAvoidingView style={estilos.fondo} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <Pressable style={{ flex: 1 }} onPress={alCerrar} accessibilityLabel="Cerrar" />
                <View style={[estilos.hoja, { paddingBottom: 16 + margenes.bottom }]}>
                    <View style={estilos.encabezado}>
                        <Text style={estilos.titulo}>{titulo}</Text>
                        <Pressable onPress={alCerrar} hitSlop={10} accessibilityLabel="Cerrar">
                            <Ionicons name="close" size={26} color={COLORES.texto} />
                        </Pressable>
                    </View>
                    <ScrollView keyboardShouldPersistTaps="handled" style={{ flexGrow: 0 }}>
                        {children}
                    </ScrollView>
                    {pie ? <View style={estilos.pie}>{pie}</View> : null}
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const estilos = StyleSheet.create({
    fondo: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.35)",
    },
    hoja: {
        backgroundColor: COLORES.fondo,
        maxHeight: "90%",
        paddingHorizontal: 16,
        paddingTop: 14,
        borderTopWidth: 3,
        borderTopColor: COLORES.azul,
    },
    encabezado: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        marginBottom: 10,
    },
    titulo: {
        flex: 1,
        fontSize: 19,
        fontWeight: "800",
        color: COLORES.azul,
    },
    pie: {
        marginTop: 14,
        gap: 8,
    },
});
