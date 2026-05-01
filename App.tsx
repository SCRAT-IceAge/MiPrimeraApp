import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native'; 

const Bienvenida: React.FC = () => { 
  return(
    <View>
      <Text>¡Bienvenido a mi App!</Text>
    </View>
  );
}

const App: React.FC = () => { 
  return ( 
    <View style={styles.container}>
      <Text>CLASE 2</Text> 
      <Text>Ejercicio 2.2.1: Agregamos FC Bienvenida en Archivo</Text>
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
