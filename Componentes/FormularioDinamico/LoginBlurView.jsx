import React from 'react';
import { Image, Text, StyleSheet, View, TouchableOpacity, 
    TextInput, Alert, ScrollView
} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../bd/firebase"; // Asegúrate que auth esté exportado
import { BlurView } from 'expo-blur';

// Imágenes
import perfil from '../../assets/Perfil_Fede.jpg';
import fondo from '../../assets/Fondo_escalada.jpeg';

export default function LoginBlur() {
    const [email, setEmail] = React.useState('');
    const [contraseña, setContraseña] = React.useState('');
    const [mostrarContraseña, setMostrarContraseña] = React.useState(false);
    const [loading, setLoading] = React.useState(false); // Estado para loading
    const navigation = useNavigation();

    const handleCrearUsuario = () => {
        navigation.navigate('Registro'); 
    }

    const handleLogueoUsuario = async () => {
        if (!email || !contraseña) {
            Alert.alert('Error', 'Por favor ingresa email y contraseña');
            return;
        }

         signInWithEmailAndPassword(auth, email, contraseña)
        .then((userCredential)=>{
            console.log('Registro exitoso !!!')
            const user = userCredential.user;
            
           // navigation.navigate('HomeUser');
        })
        .catch (error => {
            console.log(error);
            // Mensajes de error
            let mensaje = 'Error al iniciar sesión';
            switch (error.code) {
                case 'auth/invalid-email':
                    mensaje = 'Email inválido';
                    break;
                case 'auth/user-not-found':
                    mensaje = 'Usuario no encontrado';
                    break;
                case 'auth/wrong-password':
                    mensaje = 'Contraseña incorrecta';
                    break;
                case 'auth/too-many-requests':
                    mensaje = 'Demasiados intentos. Intenta más tarde';
                    break;
            }
            Alert.alert('Error de login', mensaje);
        }); 
    }

    return (
        <View style={styles.container}>
            {/* Imagen de fondo */}
            <Image 
                source={fondo} 
                resizeMode='cover' 
                style={[styles.image, StyleSheet.absoluteFillObject]} 
            />
            
            <ScrollView 
                contentContainerStyle={styles.scrollContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* BlurView debe envolver todo el contenido y tener flex */}
                <BlurView 
                    intensity={80} 
                    tint="dark"  // ← Importante: 'light', 'dark' o 'default'
                    style={styles.blurContainer}
                >
                    <View style={styles.login}>
                        <Image source={perfil} style={styles.perfil}/>
                        <Text style={styles.title}>Bienvenido</Text>
                        
                        <View style={styles.formContainer}>
                            <Text style={styles.label}>Correo Electrónico</Text>
                            <TextInput 
                                style={styles.input}
                                placeholder="correo@ejemplo.com"
                                placeholderTextColor="#999"
                                value={email}
                                onChangeText={(text) => setEmail(text)}
                                autoCapitalize="none"  // ← Importante para email
                                keyboardType="email-address"
                            />
                            
                            <Text style={styles.label}>Contraseña</Text>
                            <View style={styles.inputContainer}>
                                <TextInput
                                    onChangeText={(text) => setContraseña(text)}
                                    style={[styles.input, styles.inputWithButton]}
                                    placeholder="••••••••"
                                    placeholderTextColor="#999"
                                    secureTextEntry={!mostrarContraseña}
                                    value={contraseña}
                                />
                                <TouchableOpacity 
                                    onPress={() => setMostrarContraseña(!mostrarContraseña)}
                                    style={styles.eyeButton}
                                >
                                    <Text style={styles.toggleButton}>
                                        {mostrarContraseña ? '👁️' : '👁️‍🗨️'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        
                        <TouchableOpacity 
                            onPress={handleLogueoUsuario} 
                            style={[styles.button, { backgroundColor: '#1f6cf0' }]}
                            disabled={loading}  // ← Deshabilitar mientras carga
                        >
                            <Text style={styles.buttonText}>
                                {loading ? 'Iniciando...' : 'Iniciar Sesión'}
                            </Text>
                        </TouchableOpacity>
                        
                        <TouchableOpacity 
                            onPress={handleCrearUsuario} 
                            style={[styles.button, { backgroundColor: '#50defa', marginTop: 10 }]}
                        >
                            <Text style={styles.buttonText}>Registrarse</Text>
                        </TouchableOpacity>
                    </View>
                </BlurView>
            </ScrollView>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: 20,
    },
    blurContainer: {
        flex: 1,
        borderRadius: 20,
        overflow: 'hidden',
    },
    login: {
        padding: '15%',
        alignItems: 'center',
        backgroundColor: 'fffffff',
        borderRadius: 20,
        margin: 20,
    },
    perfil: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderColor: '#fff',
        borderWidth: 3,
        marginBottom: 16,
        marginTop: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#f0e9e9',
    },
    formContainer: {
        width: '100%',
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 5,
        color: '#f4f2f2',
        marginTop: 10,
    },
    input: {
        width: '100%',
        height: 50,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 12,
        backgroundColor: '#fff',
        paddingHorizontal: 15,
        fontSize: 16,
        marginBottom: 5,
    },
    inputContainer: {
        position: 'relative',
        width: '100%',
    },
    inputWithButton: {
        paddingRight: 50,
    },
    eyeButton: {
        position: 'absolute',
        right: 15,
        top: 15,
    },
    toggleButton: {
        fontSize: 20,
    },
    button: {
        width: '100%',
        height: 50,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 5,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
});