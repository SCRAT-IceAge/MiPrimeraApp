import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native'; 

const App: React.FC = () => { 
  return ( 
    <View style={styles.container}>
      <Text>CLASE 2</Text> 
      <Text>Ejercicio 2.1.1: ¡Hola Mundo!</Text>
      <Text>¡Hola Mundo!</Text> 
    </View> 
  ); 
};

const styles = StyleSheet.create({ 
  container: { 
    flex: 1, 
    justifyContent: 'center',  
    alignItems: 'center', 
    backgroundColor: 'white', 
  }, 
});

export default App; 
