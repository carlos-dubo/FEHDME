import React from 'react';
import { View, Text, StyleSheet,ScrollView } from 'react-native';
import { useAuth } from '../../Contexto/AuthContext';
import MenuInicio from '../../menu/Menu';
const Origen = () => {
    const { logout } = useAuth();

    return (
    <View  style={[styles.container, { backgroundColor: '#564646ff' }]}>
      <MenuInicio/>
    </View>

  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'blue',
    paddingHorizontal: 2,
  }
});

export default Origen;