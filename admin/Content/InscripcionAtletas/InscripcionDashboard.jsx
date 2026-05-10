import React, {useState, useEffect} from 'react';
import { View, Text, StyleSheet} from 'react-native';
import { Picker } from '@react-native-picker/picker';


import Buscar from '../../Componentes/Buscar';
import ReusableTable from '../../../Componentes/Tabla';
import Modal from '../../../Componentes/Modal'
import Boton from '../../../Componentes/Boton'

const AdminDashboard = () => {
  const [datosFiltrados, setDatosFiltrados] = useState([]);  
  const [modalVisible, setModalVisible] = useState(false)
  const [loading, setLoading] = useState(false);
  const [info, setInfo] = useState({
    pais:'',
    club: '',
    cantidad_clubs: ''
  })


  const opcionesPaises = ['México', 'España', 'Argentina', 'Colombia', 'Chile', 'Perú', 'Venezuela', 'Ecuador'];
  const clubs_ejempli= ['Tigres', 'Aguilas']

const datos=[
    {pais: 'Honduras',
     clubes: 5,
     cantidad_atletas: 8},

     {pais: 'Colombia',
     clubes: 1,
     cantidad_atletas: 8}
  ]
  useEffect(()=>{
    setDatosFiltrados(datos)
  },[])


    const filtrar = (termino) => {
        if (!termino) {
            setDatosFiltrados(datos); // Si está vacío, muestra todos
            return;
        }
        const busqueda = termino.toLowerCase();
        const resultado = datos.filter(item =>
            item.pais.toLowerCase().includes(busqueda) 
        );
        setDatosFiltrados(resultado);
        console.log(resultado)
    };
    const configuracion  = [
    {
      key: 'pais',
      label: 'Nombre del pais',
      isTouchable: true // Queremos que al tocar el nombre abra el perfil
    },
    {
      key: 'clubes',
      label: 'Cantidad de clubes',
      isTouchable: false // Solo lectura
    },
    {
      key: 'cantidad_atletas',
      label: 'Cantidad de Atletas',
      isTouchable: false // Solo lectura
    }
  ]
  

  const Generar = ()=>{
    const p = info.pais.toLowerCase()
    console.log('--------------_> documentos',p+'_'+info.club)
  }
  return (
    <View style={styles.conten}>
      <View>
        <Buscar onFiltrar={filtrar}/>
      </View>

      <View>
        <ReusableTable
        data={datosFiltrados}
        columns={configuracion}
        onRowPress={(item, key) => {
          if (key === 'pais') {
            setInfo({...info, pais: item.pais})
            setModalVisible(true)
          }
        }}
        />
      </View>
      
      <Modal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        title="Paises y clubes"
      >
        <View style={styles.fila}>
          <Text> Pais: {info.pais}</Text>
          <Text> Club: {info?.club} </Text>
        </View>
        <View style={styles.fila}>
          <Picker
            selectedValue={info.club}
            onValueChange={(itemValue) => setInfo({ ...info, club: itemValue })}
            style={styles.picker}
            enabled={!loading}
          >
            <Picker.Item label="Seleccione una opción" value="" />
            {clubs_ejempli.map(opcion => (
              <Picker.Item key={opcion} label={opcion} value={opcion} />
            ))}
          </Picker>
          {info.club != '' &&
            <Boton nombre="Generar Carnets"
              color="#2e8a0f"
              onClick={() => Generar()}
            />
          }

        </View>

      </Modal>

      <Text>Hola, soy la opción Perfil</Text>
      <Text>Aqui se mostrara la opcion del pdf que hizo junto con los niveles</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  conten:{
      flex: 1,
      paddingBlockEnd: '200%'
    },
    fila: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingVertical: 15,
    marginTop: 20,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  }
  })

export default AdminDashboard;