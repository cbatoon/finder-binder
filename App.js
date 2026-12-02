import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import HomeScreen from './screens/HomeScreen';
import SetsScreen from './screens/SetsScreen';
import CardsScreen from './screens/CardsScreen';
import BinderScreen from './screens/BinderScreen';
import { loadBinder, saveBinder } from './storage';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <MainContainer />
    </SafeAreaProvider>
  );
}

function MainContainer() {
  const [currentScreen, setCurrentScreen] = useState('homeScreen');
  const [selectedSet, setSelectedSet] = useState(null);
  const [binderCards, setBinderCards] = useState([]);
  const [binderLoaded, setBinderLoaded] = useState(false);

  // Load the saved binder once when the app opens
  useEffect(() => {
    loadBinder().then(saved => {
      setBinderCards(saved);
      setBinderLoaded(true);
    });
  }, []);

  // Save the binder every time it changes
  // (but not before it's loaded, or we'd save over it with [])
  useEffect(() => {
    if (binderLoaded) {
      saveBinder(binderCards);
    }
  }, [binderCards]);

  return (
    <View style={styles.container}>
      {currentScreen == 'homeScreen' ? (
        <HomeScreen binderCards={binderCards} setCurrentScreen={setCurrentScreen} />
      ) : currentScreen == 'setsScreen' ? (
        <SetsScreen
          setSelectedSet={setSelectedSet}
          setCurrentScreen={setCurrentScreen}
        />
      ) : currentScreen == 'cardsScreen' ? (
        <CardsScreen
          selectedSet={selectedSet}
          binderCards={binderCards}
          setBinderCards={setBinderCards}
          setCurrentScreen={setCurrentScreen}
        />
      ) : (
        <BinderScreen
          binderCards={binderCards}
          setBinderCards={setBinderCards}
          setCurrentScreen={setCurrentScreen}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});

export default App;