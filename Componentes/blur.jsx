import { BlurView } from 'expo-blur';
import { Text, StyleSheet, View } from 'react-native';

const Blur = () => {
  return (
    <View style={styles.container}>
      {/* Fondo con el que se verá el efecto blur */}
      <View style={styles.background}>
        {[...Array(20).keys()].map(i => (
          <View
            key={`box-${i}`}
            style={[styles.box, i % 2 === 1 ? styles.boxOdd : styles.boxEven]}
          />
        ))}
      </View>

      {/* BlurView simple - funciona en todas las versiones */}
      <BlurView intensity={100} tint="default" style={styles.blurContainer}>
        <Text style={styles.text}>Hello, my container is blurring contents underneath!</Text>
      </BlurView>

      <BlurView intensity={80} tint="light" style={styles.blurContainer}>
        <Text style={styles.text}>Light blur with intensity 80</Text>
      </BlurView>

      <BlurView intensity={90} tint="dark" style={styles.blurContainer}>
        <Text style={[styles.text, { color: '#fff' }]}>Dark blur with intensity 90</Text>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  blurContainer: {
    flex: 1,
    padding: 20,
    margin: 16,
    textAlign: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderRadius: 20,
  },
  background: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    ...StyleSheet.absoluteFillObject,
  },
  box: {
    width: '25%',
    height: '20%',
  },
  boxEven: {
    backgroundColor: 'orangered',
  },
  boxOdd: {
    backgroundColor: 'gold',
  },
  text: {
    fontSize: 20,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default Blur;