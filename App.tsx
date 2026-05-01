import React from 'react'; 
import { View, Text, StyleSheet } from 'react-native'; 

const App: React.FC = () => { 
  return ( 
    <View style={styles.container}> 
      <Text>Open up App.js to start working on your app!</Text> 
    </View> 
  ); 
};

export default App; 

const styles = StyleSheet.create({ 
  container: { 
    flex: 1, 
    justifyContent: 'center',  
    alignItems: 'center', 
    backgroundColor: 'white', 
  }, 
});
