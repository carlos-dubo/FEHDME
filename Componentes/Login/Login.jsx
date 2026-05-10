import React from "react";
import { Image, Text, StyleSheet, View, ScrollView,Button, TouchableOpacity, TextInput, Alert } from "react-native";
import { BlurView } from "expo-blur";

//------------Imagenes----------------
import fondo_login from '../../assets/fondo.jpeg';
import perfil from '../../assets/PerfilFehdme.jpg';
//____________________________________
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigation } from "@react-navigation/native";

import  {auth}  from "../bd/firebase";

const img_backgraunt = 'https://cmsudi.udelistmo.edu/sites/default/files/styles/large/public/2022-07/que-es-ciencia-politica.png?itok=eDYh5j8V'
//const foto_perfil = "https://scontent.ftgu3-4.fna.fbcdn.net/v/t39.30808-6/475763942_1026569619503383_2777783212602955339_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeGRY8XrIdKliK1n3XTUIaRaeEsgmZ-kR_l4SyCZn6RH-THIsT3BIBfKNdAVZHN2UXCRXfWCMArVJPrvGAfuf24D&_nc_ohc=aa0v7V_48xQQ7kNvwHzZKVZ&_nc_oc=Adkj47wl_k_HjNYclaTIwG41PTL4PhGfoHPQVsFmz3PAFUteB486sIZ5MmZORn3jugwIjlhLihqRHlRQwSrN-z2T&_nc_zt=23&_nc_ht=scontent.ftgu3-4.fna&_nc_gid=B38v27sJ8VHxWs09o_YKaw&oh=00_AfijJh6invOqRoT2K36bPqNeh7XBoeaSU2KehEWJ4sin4A&oe=6916FEF3"

export default function Login() {
    const [email, setEmail] = React.useState('')
    const [contraseña, setContraseña] = React.useState('')
    const navigation = useNavigation();
    const [mostrarContraseña, setMostrarContraseña] = React.useState(false);

//    const app = initializeApp(firebaseConfig);
//    const auth = getAuth(app);

    const handleCrearUsuario = () => {
        navigation.navigate('Registro')
    }

    const handleLogueoUsuario = () => {
        signInWithEmailAndPassword(auth, email, contraseña)
        .then((userCredential)=>{
            console.log('Registro exitoso !!!')
            const user = userCredential.user;
            
           // navigation.navigate('HomeUser');
        })
        .catch(error => {
            console.log(error)
            Alert.alert("Error de login", error.message)
        })
    }

     const mostrarValor = () => {
    // Esto mostrará un alert con el valor actual
    Alert.alert('Valor de la contraseña', contraseña);
  };

    return (
        <View style={styles.container}>
            <Image source={fondo_login} 
                   resizeMode= 'cover'
                   style={[styles.imagen, StyleSheet.absoluteFill]} />
            <ScrollView contentContainerStyle={{
                flex: 1,
                width: '100%',
                height: '100%',
                alignItems: 'center',
                justifyContent: 'center',
            }} >
                <BlurView intensity={60}>
                    <View style={styles.login}>
                        <Image 
                            source={perfil} 
                            style={styles.fotoPerfil} />

                        <View>
                            <Text style={{ fontSize: 17, fontWeight: '400', color: 'black' }} >Correo electronico</Text>
                            <TextInput 
                                onChangeText={(text) => setEmail(text)} 
                                style={styles.input} 
                                placeholder="Escriba su correo electronico" 
                                value={email}
                            />
                        </View>

                        <View >
                            <Text style={{ fontSize: 17, fontWeight: '400', color: 'black' }} >Contraseña</Text>
                            <View style={styles.inputContainer}>
                                <TextInput
                                    onChangeText={(text) => setContraseña(text)}
                                    style={styles.input}
                                    placeholder="Contraseña"
                                    secureTextEntry={!mostrarContraseña}
                                    value={contraseña}
                                />
                                <TouchableOpacity onPress={() => setMostrarContraseña(!mostrarContraseña)}>
                                    <Text style={styles.toggleButton}>
                                        {mostrarContraseña ? '👁️' : '👁️‍🗨️'}
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        <TouchableOpacity onPress={handleLogueoUsuario} style={[styles.button, { backgroundColor: '#00CFEB90' }]} >
                            <Text style={{ fontSize: 17, fontWeight: '400', color: 'black' }} >Iniciar Sesión</Text>
                        </TouchableOpacity>
                        { 
                        <TouchableOpacity onPress={handleCrearUsuario} style={[styles.button, { backgroundColor: '#6792F090' }]} >
                            <Text style={{ fontSize: 17, fontWeight: '400', color: 'white' }} >Crear Cuenta</Text>
                        </TouchableOpacity>
                        }
                        
                    </View>
                </BlurView>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
     
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
  },
   toggleButton: {
    
    fontSize: 18,
  },
    imagen: {
        width: '100%',
        height: '100%',
        
    },
    login: {
        width: 350,
        height: 500,
        borderColor: '#fff',
        borderWidth: 2,
        borderRadius: 10,
        padding: 10,
        alignItems: 'center'
    },
    fotoPerfil: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderColor: '#fff',
        marginVertical: 30,
        borderWidth: 1,
    },
    input: {
        width: 250,
        height: 40,
        borderColor: '#fff',
        borderWidth: 2,
        borderRadius: 10,
        backgroundColor: '#ffffff90',
        padding: 10,
        marginVertical: 10,
        marginBottom: 20,
    },
    button: {
        width: 250,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 10,
        borderColor: '#0000',
        borderWidth: 2,
        margin: 10
    },
});