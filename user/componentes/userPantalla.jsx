import { BlurView } from 'expo-blur';
import { Text, StyleSheet, View, ScrollView} from 'react-native';
import {Button} from '@react-navigation/elements';
import { useAuth } from '../../Contexto/AuthContext';
import { useNavigation } from '@react-navigation/native';

//---------------------> Componente de pantalla de usuario <-----------------------------------
import Carnet from '../componentes/Carnet';
//_____________________________________________________________________________________________
const UserPantalla = () => {
  const { logout } = useAuth();
  const navigation = useNavigation();
  const flecha = '←';
  return (
    <ScrollView>
      <View style={styles.header}>
        <Button onPress={() => navigation.navigate('Inicio')}>
          {flecha} Ir a pantalla de Inicio
        </Button>
        <Text>-----------------------------------------</Text>
        <Button onPress={logout} color='red'>
          Cerrar sesión
        </Button>
      </View>
      <View >
        <Carnet />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
    header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 15,
    paddingBottom: 15,
    backgroundColor: 'rgba(186, 238, 239, 0.9)',
    zIndex: 998,
  }
});

export default UserPantalla;