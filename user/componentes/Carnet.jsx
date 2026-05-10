import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, Image } from 'react-native';
import { User, Droplets, Hash, Flag, Phone, Award, Shield, Scaling, Weight, Download, RefreshCw } from 'lucide-react-native';

//--------------------------------> Contexto <-------------------------------------------------------
import { useAuth } from '../../Contexto/AuthContext';
//___________________________________________________________________________________________________-

const Carnet = () => {
  const [esReverso, setEsReverso] = useState(false);
    const { userData} = useAuth();
  // Objeto estático con los datos del atleta
  const atleta = {
    nombre: userData.nombre + userData.apellidos,
    tipoSangre: userData.tipoSangre,
    numFederado: userData.numFederado,
    pais: userData.nacionalidad,
    numEmergencia: "+504 9988-7766",
    foto: "https://via.placeholder.com/100", // Imagen temporal
    federacion: "Federación de Deportes de Montaña",
    categoria: "Federado",
    peso: "",
    altura: ""
  };

  const manejarDescarga = () => {
    Alert.alert("Descarga de PDF", "Iniciando la generación del carnet en formato PDF...");
  };

  return (
    <View style={styles.wrapper}>
      {/* Botón de Descarga */}
      <TouchableOpacity style={styles.downloadBtn} onPress={manejarDescarga}>
        <Download size={20} color="#FFF" />
        <Text style={styles.downloadText}>Descargar Carnet</Text>
      </TouchableOpacity>

      {/* Contenedor del Carnet */}
      <View style={styles.carnetContainer}>
        {!esReverso ? (
          /* --- LADO FRONTAL --- */
          <View style={styles.card}>
            <View style={styles.headerCard}>
              <Shield size={24} color="#007AFF" />
              <Text style={styles.headerTitle}>FEHDME ATLETA</Text>
            </View>

            <View style={styles.body}>
              <View style={styles.profileSection}>
                <View style={styles.imagePlaceholder}>
                   <User size={60} color="#CCC" />
                </View>
                <Text style={styles.nombreAtleta}>{atleta.nombre}</Text>
              </View>

              <View style={styles.infoGrid}>
                <InfoItem icon={<Droplets size={16} color="#E63946"/>} label="Sangre" value={atleta.tipoSangre} />
                <InfoItem icon={<Hash size={16} color="#555"/>} label="ID Fed" value={atleta.numFederado} />
                <InfoItem icon={<Flag size={16} color="#555"/>} label="País" value={atleta.pais} />
                <InfoItem icon={<Phone size={16} color="#2A9D8F"/>} label="Emergencia" value={atleta.numEmergencia} />
              </View>
            </View>
          </View>
        ) : (
          /* --- LADO TRASERO --- */
          <View style={[styles.card, styles.cardBack]}>
            <Text style={styles.backTitle}>DATOS DE RENDIMIENTO</Text>
            <View style={styles.infoList}>
              <BackItem icon={<Shield size={20} color="#FFF"/>} label="Federación" value={atleta.federacion} />
              <BackItem icon={<Award size={20} color="#FFF"/>} label="Categoría" value={atleta.categoria} />
              <BackItem icon={<Weight size={20} color="#FFF"/>} label="Peso" value={atleta.peso} />
              <BackItem icon={<Scaling size={20} color="#FFF"/>} label="Altura" value={atleta.altura} />
            </View>
          </View>
        )}

        {/* Botón para girar el carnet */}
        <TouchableOpacity style={styles.flipBtn} onPress={() => setEsReverso(!esReverso)}>
          <RefreshCw size={20} color="#007AFF" />
          <Text style={styles.flipText}>Ver {esReverso ? "Frente" : "Reverso"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Sub-componentes auxiliares
const InfoItem = ({ icon, label, value }) => (
  <View style={styles.infoItem}>
    {icon}
    <View style={{ marginLeft: 8 }}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.valueText}>{value}</Text>
    </View>
  </View>
);

const BackItem = ({ icon, label, value }) => (
  <View style={styles.backItem}>
    {icon}
    <View style={{ marginLeft: 12 }}>
      <Text style={styles.backLabel}>{label}</Text>
      <Text style={styles.backValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  wrapper: { alignItems: 'center', marginVertical: 20 },
  downloadBtn: {
    flexDirection: 'row',
    backgroundColor: '#1B4332',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center'
  },
  downloadText: { color: '#FFF', marginLeft: 8, fontWeight: '600' },
  carnetContainer: {
    width: 340,
    height: 480,
    backgroundColor: '#FFF',
    borderRadius: 20,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    overflow: 'hidden'
  },
  card: { flex: 1, padding: 20 },
  cardBack: { backgroundColor: '#007AFF' },
  headerCard: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 10, color: '#007AFF' },
  profileSection: { alignItems: 'center', marginBottom: 20 },
  imagePlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#007AFF'
  },
  nombreAtleta: { fontSize: 22, fontWeight: '800', marginTop: 10, color: '#333' },
  infoGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  infoItem: { width: '48%', flexDirection: 'row', marginBottom: 15, alignItems: 'center' },
  label: { fontSize: 10, color: '#888', textTransform: 'uppercase' },
  valueText: { fontSize: 13, fontWeight: '600', color: '#333' },
  flipBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEE'
  },
  flipText: { marginLeft: 5, color: '#007AFF', fontWeight: 'bold' },
  backTitle: { color: '#FFF', fontSize: 20, fontWeight: 'bold', textAlign: 'center', marginTop: 20, marginBottom: 40 },
  backItem: { flexDirection: 'row', marginBottom: 25, alignItems: 'center', paddingHorizontal: 20 },
  backLabel: { color: '#BDE0FE', fontSize: 12 },
  backValue: { color: '#FFF', fontSize: 16, fontWeight: '700' }
});

export default Carnet;