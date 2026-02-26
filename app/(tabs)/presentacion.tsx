import { View, Text, Image, StyleSheet } from 'react-native';
// import calculadora from './calculadora';

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      <Image
        source={{
          uri: 'https://www.bing.com/th/id/OIP.Br5BptoHORwBO8dg6uUcpAHaE8?w=236&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=3.1&rm=2', 
        }}
        style={styles.foto}
      />

      <Text style={styles.nombre}>Jorge Hernán Ríos Fernández</Text>
      <Text style={styles.programa}>
        Tecnología en Análisis y Desarrollo de Software
      </Text>
      <Text style={styles.mensaje}>
        “Aprender a programar es aprender a pensar diferente 🚀”
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  foto: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  nombre: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  programa: {
    fontSize: 16,
    marginVertical: 10,
    textAlign: 'center',
  },
  mensaje: {
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 10,
  },
});
