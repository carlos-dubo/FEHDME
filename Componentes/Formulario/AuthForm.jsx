import React from "react";
import { Image, View, ScrollView, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";
import {img1 } from "../../assets/fondoRegis.png";
// Importar imagen local


const AuthLayout = ({ children, blurIntensity = 60 }) => {
  return (
    <View style={styles.container}>
      <Image source={img1} style={[styles.imagen, StyleSheet.absoluteFill]} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <BlurView intensity={blurIntensity} style={styles.blurContainer}>
          {children}
        </BlurView>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imagen: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
  },
  blurContainer: {
    borderRadius: 10,
    overflow: 'hidden',
    margin: 20,
  },
});

export default AuthLayout;