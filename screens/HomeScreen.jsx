import React from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';

// I swear this is funny
const splash_images=[require('../assets/ampyouverymuch.jpeg'), require('../assets/dragapultkitten.jpeg'), require('../assets/boltpon.jpeg'), require('../assets/budewitchypollen.jpeg'), require('../assets/dengotcg.jpeg'), require('../assets/gardetail.jpeg'), require('../assets/lilliesclef.jpeg')];
const home_image=splash_images[Math.floor(Math.random()*splash_images.length)];

const HomeScreen = ({ binderCards, setCurrentScreen }) => {
  return (
    <View style={styles.container}>
      
      <View style={styles.middle}>
        <Text style={styles.title}>Binder Finder</Text>
        <Text style={styles.subtitle}>
          Bind your soul to the dark arts of Pokémon card collecting.
        </Text>

        <Image
          style={styles.picture}
          resizeMode="contain"
          source={home_image}
        />
      </View>

      <Pressable style={[styles.submitButton]} onPress={() => setCurrentScreen('setsScreen')}>
        <Text style={styles.buttonText}>Browse Sets</Text>
      </Pressable>

      <Pressable style={[styles.outlineButton]} onPress={() => setCurrentScreen('binderScreen')}>
        <Text style={styles.outlineButtonText}>My Binder</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: '#FFFFFF',
  },

  middle: {
    flex: 1, 
    justifyContent: 'center',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 16,
    color: '#777777',
    textAlign: 'center',
  },

  picture: {
    width: '100%',
    height: 300,
    marginTop: 30,
  },

  submitButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  outlineButton: {
    borderWidth: 2,
    borderColor: '#007AFF',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },

  outlineButtonText: {
    color: '#007AFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
export default HomeScreen;