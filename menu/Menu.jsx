import React, { useState, useEffect, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity,
  Animated,
  Dimensions ,
  ScrollView,
  Platform
} from 'react-native';
//------------------Iconos ---------------------
import { 
  BarChart2, 
  Stethoscope, 
  Activity, 
  User, 
  ClipboardList, 
  Home, 
  Menu, 
  LogOut,
  ChessPawn
} from 'lucide-react-native';
//_____________________________________________
import { useAuth } from '../Contexto/AuthContext';

// Componentes de contenido para user
import InicioUser from '../user/content/Inicio'
import Carnet from '../user/componentes/Carnet'
//-------------------> Admin componentes <----------------------
import InicioAdmin from '../admin/Content/AdminDashboard';
import Inscripciones from '../admin/Content/InscripcionAtletas/InscripcionDashboard';
//____________________________________________________________

//---------------------------------------------------------------------
const { width } = Dimensions.get('window');

export default function MenuInicio() {
  const { userData, logout } = useAuth();
  
  // Estado en el PADRE
  const [selectedContent, setSelectedContent] = useState('default');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const slideAnim = React.useRef(new Animated.Value(-width)).current;

  // Determinar el componente default según el rol (usando useMemo para optimizar)
  const defaultComponent = useMemo(() => {
    return userData?.rol === 'admin' ? 'inicio' : 'inicioUser';
  }, [userData?.rol]);

  // Establecer el componente inicial cuando cambia el rol
  useEffect(() => {
    setSelectedContent(defaultComponent);
  }, [defaultComponent]);

  // Items del drawer según el rol
  const drawerItems = [
    { id: 1, label: 'Inicio', icon: BarChart2, component: 'inicioUser' },
    { id: 2, label: 'Carnet', icon: Stethoscope, component: 'carnet' },
  ];

  const drawerItemsAdmin = [
    { id: 1, label: 'Inicio', icon: Home, component: 'inicio' },
    { id: 2, label: 'Generar Carnet', icon: ClipboardList, component: 'inscripciones' },
  ];

  // Mapeo de componentes - SOLO definición de componentes
  const contentComponents = {
    // Componentes para usuario normal
    default: InicioUser,
    inicioUser: InicioUser,
    carnet: Carnet,
    
    // Componentes para admin
    inicio: InicioAdmin,
    inscripciones: Inscripciones,
  };

  // Animación del drawer
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isDrawerOpen ? 0 : -width,
      duration: 300,
      useNativeDriver: Platform.OS !== 'web', 
    }).start();
  }, [isDrawerOpen, slideAnim]);

  // Función para cambiar contenido
  const handleContentChange = (componentName) => {
    setSelectedContent(componentName);
    setIsDrawerOpen(false);
  };

  // Obtener el componente a renderizar
  const ComponentToRender = contentComponents[selectedContent] || contentComponents.default;

  return (

        <ScrollView style={styles.container}>
          {/* ========== HEADER FIJO ========== */}
          <View style={styles.header}>
            {/* Botón menú */}
            <TouchableOpacity onPress={() => setIsDrawerOpen(true)} style={styles.menuButton}>
              <Menu size={28} color="#b1c4e0" />
            </TouchableOpacity>

            {/* Perfil */}
            <TouchableOpacity 
              onPress={() => handleContentChange('perfil')}
              style={styles.profileSection}
            >
              <User size={50} color="#b1c4e0" />
              <Text style={styles.profileName}>
                {userData?.nombre?.charAt(0)}{userData?.apellidos?.charAt(0)}
              </Text>
            </TouchableOpacity>

            {/* Botón salir */}
            <TouchableOpacity style={styles.logoutButton} onPress={logout}>
              <LogOut size={24} color="#ce2121ff" />
              <Text style={styles.logoutText}>Salir</Text>
            </TouchableOpacity>
          </View>

          {/* ========== CONTENIDO DINÁMICO ========== */}
          <View style={styles.contentContainer}>
            <ComponentToRender userData={userData} onNavigate={handleContentChange} />
          </View>

          {/* ========== OVERLAY (cuando drawer está abierto) ========== */}
          {isDrawerOpen && (
            <TouchableOpacity 
              style={styles.overlay}
              activeOpacity={1}
              onPress={() => setIsDrawerOpen(false)}
            />
          )}

          {/* ========== DRAWER PERSONALIZADO ========== */}
          <Animated.View 
            style={[
              styles.drawer,
              { transform: [{ translateX: slideAnim }] }
            ]}
          >
            {/* Header del drawer */}
            <View style={styles.drawerHeader}>
              <View style={styles.userAvatar}>
                <Text style={styles.avatarText}>
                  {userData?.nombre?.charAt(0)}{userData?.apellido?.charAt(0)}
                </Text>
              </View>
              <Text style={styles.userName}>
                {userData?.nombre} {userData?.apellido}
              </Text>
              <Text style={styles.userEmail}>{userData?.email}</Text>
            </View>
            
            {/* Items del drawer según rol */}
            <ScrollView style={styles.itemsContainer}>
              {userData?.rol === 'admin' ? (
                drawerItemsAdmin.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.drawerItem,
                        selectedContent === item.component && styles.drawerItemActive
                      ]}
                      onPress={() => handleContentChange(item.component)}
                    >
                      {IconComponent ? (
                        <IconComponent 
                          size={24} 
                          color={selectedContent === item.component ? "#4a90e2" : "#333"} 
                          strokeWidth={2} 
                          style={styles.itemIcon} 
                        />
                      ) : (
                        <ChessPawn 
                          size={24} 
                          color={selectedContent === item.component ? "#4a90e2" : "#333"} 
                          strokeWidth={2} 
                          style={styles.itemIcon} 
                        />
                      )}
                      <View style={styles.itemContent}>
                        <Text style={[
                          styles.itemLabel,
                          selectedContent === item.component && styles.itemLabelActive
                        ]}>
                          {item.label}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })
              ) : (
                drawerItems.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.drawerItem,
                        selectedContent === item.component && styles.drawerItemActive
                      ]}
                      onPress={() => handleContentChange(item.component)}
                    >
                      {IconComponent ? (
                        <IconComponent 
                          size={24} 
                          color={selectedContent === item.component ? "#4a90e2" : "#333"} 
                          strokeWidth={2} 
                          style={styles.itemIcon} 
                        />
                      ) : (
                        <ChessPawn 
                          size={24} 
                          color={selectedContent === item.component ? "#4a90e2" : "#333"} 
                          strokeWidth={2} 
                          style={styles.itemIcon} 
                        />
                      )}
                      <View style={styles.itemContent}>
                        <Text style={[
                          styles.itemLabel,
                          selectedContent === item.component && styles.itemLabelActive
                        ]}>
                          {item.label}
                        </Text>
                      </View>
                    </TouchableOpacity>
                  );
                })
              )}
            </ScrollView>
            
            {/* Footer del drawer */}
            <View style={styles.drawerFooter}>
              <Text style={styles.versionText}>v1.0.0, made in Honduras</Text>
            </View>
          </Animated.View>
        </ScrollView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 15,
    paddingBottom: 15,
    backgroundColor: 'rgba(114, 76, 76, 0.9)',
    zIndex: 998,
  },
  menuButton: {
    padding: 10,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(206, 33, 33, 0.2)',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  logoutText: {
    color: '#fff',
    marginLeft: 5,
    fontSize: 14,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: 'rgb(169, 134, 134)',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 999,
  },
  drawer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#93bd84',
    zIndex: 1000,
    elevation: 10,
  },
  drawerHeader: {
    padding: 20,
    backgroundColor: '#06068d',
    borderBottomWidth: 1,
    borderBottomColor: '#0bd8e3',
  },
  userAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#00adb5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  userName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  userEmail: {
    color: '#f6f5f5',
    fontSize: 14,
    marginTop: 2,
  },
  itemsContainer: {
    flex: 1,
    paddingVertical: 20,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  itemIcon: {
    marginRight: 15,
  },
  itemContent: {
    flex: 1,
  },
  itemLabel: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  itemDescription: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  drawerFooter: {
    padding: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  versionText: {
    fontSize: 12,
    color: '#666',
  },
});