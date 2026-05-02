import React from 'react';
import {Image, View} from     'react-native';

const Imagen: React.FC = () => { 
  return ( 
    <View>
      <Image 
        source={{ uri: 'https://cataas.com/cat' }}
        style={{ width: 250, height: 250, borderRadius: 15 }}
      />  
    </View> 
  ); 
};

export default Imagen;