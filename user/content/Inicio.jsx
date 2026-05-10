import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import {Button} from '@react-navigation/elements';
import { useAuth } from '../../Contexto/AuthContext';
import { useNavigation } from '@react-navigation/native';


const Inicio = () => {
  const { userData, logout } = useAuth();
  const navigation = useNavigation();
  return (
    <View style= {styles.conten} >

      <View style={styles.header}>
        <Button onPress={logout}>
        Cerrar sesión
      </Button>
      <Text>-----------------------------------------</Text>
      <Button onPress={() => navigation.navigate('pantalla')}>
        Pantalla de usuarios {'->'}
      </Button>
      </View>


      <View >
        <Text>Bienvenido, {userData?.nombre || 'Usuario'} registrado </Text>
        <Text>con normalidad,  Tu rol es: {userData?.rol || 'De    sconocido'}</Text>

      </View>

    </View>

  );
}

const styles = StyleSheet.create({
    conten:{
      flex: 1,
      paddingBlockEnd: '100%'
    },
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

})

export default Inicio;