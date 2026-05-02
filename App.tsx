import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native';
import Bienvenida from './Components/Bienvenida'

const App: React.FC = () => { 
  return ( 
    <View style={styles.container}>
      <Text>CLASE 2</Text> 
      <Text>Ejercicio 2.2.2.1: Bienvenida = ¡Hola! Esta es mi Primera Pantalla</Text>
      <Bienvenida/> 
    </View> 
  ); 
};

const styles = StyleSheet.create({ 
  container: { 
    flex: 1, 
    justifyContent: 'center',  
    alignItems: 'center', 
    backgroundColor: 'lightblue', 
  }, 
});

export default App; 
