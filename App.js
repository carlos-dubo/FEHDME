import * as React from 'react';
import { View, Text, ScrollView, SafeAreaView, Alert } from 'react-native';
import { NavigationContainer , useNavigation} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {Button} from '@react-navigation/elements';
//----------------------Componentes-------------------------------
import DynamicForm from './Componentes/FormularioDinamico/DormularioDinamico'
import LoginBlur from './Componentes/FormularioDinamico/LoginBlurView'
import Blur from './Componentes/blur';
import LoadingScreen from './Cargando/LoadingScreen';
import RegistroUsuario from './Componentes/Registro/RegistroUsuario';
//_______________________________________________________________
//----------------------Pantallas-------------------------------
import Inicio from './user/content/Inicio';
import UserPantalla from './user/componentes/userPantalla';
import Origen from './user/content/Origen';
//_______________________________________________________________

//----------------------Contexto-------------------------------
import { useAuth,AuthProvider } from './Contexto/AuthContext';
//_______________________________________________________________


function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Pantalla de casa</Text>
      <Button onPress={() => navigation.navigate('Details')}>
        Ir a detalles
      </Button>
    
    </View>
  );
}
function Falla() {
  const { userData,logout } = useAuth();
  const navigation = useNavigation();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Bienvenido, {userData?.nombre || 'Usuario'} </Text>
      <Text>Usted se a registrado , para probar entrar a la plataforma </Text>
      <Text>con normalidad presione el boton y ingrese el correo y contraseña que usted uso</Text>
      <Button onPress={logout} color='green'>
        probar acceso
      </Button>
    
    </View>
  );
}

const RegistrationScreen = () => {
  const registro = [
  { nombre: "Nombre", campo: "nombre", obligatorio: true, tipoTeclado: "default", tipoDato: "texto" },
  { nombre: "Apellidos", campo: "apellidos", obligatorio: true, tipoTeclado: "default", tipoDato: "texto" },
  
  // Fecha de nacimiento (campos especiales)
  { nombre: "Día", campo: "dia", obligatorio: true, tipoTeclado: "numeric", tipoDato: "fecha_dia" },
  { nombre: "Mes", campo: "mes", obligatorio: true, tipoTeclado: "numeric", tipoDato: "fecha_mes" },
  { nombre: "Año", campo: "año", obligatorio: true, tipoTeclado: "numeric", tipoDato: "fecha_año" },
  
  { nombre: "DNI", campo: "dni", obligatorio: true, tipoTeclado: "numeric", tipoDato: "numerico" },
  { nombre: "Número Pasaporte", campo: "pasaporte", obligatorio: false, tipoTeclado: "default", tipoDato: "texto" },
  { nombre: "Teléfono", campo: "telefono", obligatorio: true, tipoTeclado: "phone-pad", tipoDato: "telefono" },
  { nombre: "Tipo Sangre", campo: "tipoSangre", obligatorio: false, tipoTeclado: "select", tipoDato: "select" }, // Selector
  { nombre: "Número Federado", campo: "numFederado", obligatorio: false, tipoTeclado: "numeric", tipoDato: "numerico" },
  { nombre: "Correo Electrónico", campo: "email", obligatorio: true, tipoTeclado: "email-address", tipoDato: "email" },
  { nombre: "Nacionalidad", campo: "nacionalidad", obligatorio: true, tipoTeclado: "default", tipoDato: "texto" },
  { nombre: "País Residencia", campo: "paisResidencia", obligatorio: true, tipoTeclado: "default", tipoDato: "texto" },
  { nombre: "Dirección", campo: "direccion", obligatorio: false, tipoTeclado: "default", tipoDato: "texto" },
  { nombre: "Contraseña", campo: "password", obligatorio: true, tipoTeclado: "default", tipoDato: "password" },
  { nombre: "Confirmar Contraseña", campo: "confirmPassword", obligatorio: true, tipoTeclado: "default", tipoDato: "password" },
]

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <RegistroUsuario 
            registroSchema={registro} 
            collectionName="Federados" 
        />
      </ScrollView>
    </SafeAreaView>
  );
};

function DetailsScreen() {
  const { userData, logout } = useAuth();
  const navigation = useNavigation()
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Bienvenido, {userData?.nombre || 'Usuario'} , presione cerrar sesion y registrese</Text>
      <Text>con normalidad,  Tu rol es: {userData?.rol || 'De    sconocido'}</Text>
      <Button onPress={logout}>
        Cerrar sesión
      </Button>
    </View>
  );
}


const Stack = createNativeStackNavigator();

function RootStack() {
  const { user, userRole, loading } = useAuth();
  
  if(loading) {
    return <LoadingScreen />;
  }
  return (
    
    <Stack.Navigator screenOptions={{ headerShown: false }}>

     {!user ? (
        <>
          <Stack.Screen name="login" component={LoginBlur}  />
          <Stack.Screen name="Registro" component={RegistrationScreen} />
        </>
      ) : userRole === 'admin' ?(
        <> 
          <Stack.Screen name="Details" component={Origen} />
        </>
     ) : userRole === 'user' ? (
        <>
          <Stack.Screen name="Inicio" component={Origen} />
           <Stack.Screen name="pantalla" component={UserPantalla} />
        </>
     ): 
         <>
          <Stack.Screen name="Falla" component={Falla} />
        </>}
        
       

    </Stack.Navigator>
    
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer >
        <RootStack />
      </NavigationContainer>
    </AuthProvider>
  );
}