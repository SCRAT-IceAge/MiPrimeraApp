import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native';
import Bienvenida from  './Components/BienvenidaComponent/Bienvenida'
import Saludo from      './Components/SaludoComponent/Saludo'
import Rotulo from      './Components/RotuloComponent/Rotulo'

const App: React.FC = () => { 
  return ( 
    <View style={styles.container}>
      <Rotulo/>
      <Saludo/>
      <Bienvenida/>
      <Bienvenida nombre="Negro"/>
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
