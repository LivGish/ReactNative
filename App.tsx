import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';

export default function App() {
  return (
    <ImageBackground
    source = {{uri:'https://i.pinimg.com/736x/3f/9b/35/3f9b35e7c2bbbfd787533435fccba8a1.jpg'}}
    style = {styles.background}
    >

    <View style={styles.topContainer}>
      <Text style = {styles.text}>Welcome to the Labubu app!</Text>

      <Image
      source={{uri: 'https://i.pinimg.com/736x/8b/d2/f6/8bd2f653f38322972e404925ab67294a.jpg'}}
      style={styles.smallImage}
/>

      <StatusBar style="auto" />
    </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  topContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,

  },
  background:{
    flex:1,
    resizeMode: 'cover',
  },
  text:{
    fontSize: 22, 
    fontWeight: 'bold',
    color: '#DD2D4A',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  smallImage:{
    width: 120,
    height: 120,
    borderRadius: 10,
  },

});
