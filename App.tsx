import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native';
import Bienvenida from './Components/Bienvenida'
import Saludo from './Components/Saludo'

const App: React.FC = () => { 
  return ( 
    <View style={styles.container}>
      <Text>CLASE 2</Text> 
      <Text>Ejercicio 2.2.2.3: Usar Bienvenida x2</Text>
      <Bienvenida/>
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
