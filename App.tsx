import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native'; 

const App: React.FC = () => { 
  return ( 
    <View style={styles.container}>
      <Text>CLASE 2</Text> 
      <Text>Ejercicio 2.1.3: Cambiamos Color</Text>
      <Text>¡Hola Mundo!</Text> 
      <Text>Capital Federal</Text> 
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
