import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  Button,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { callSetsAPI, setLogo } from '../networking';

const SetsScreen = ({ setSelectedSet, setCurrentScreen }) => {
  const [sets, setSets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getSets();
  }, []);

  const getSets = async () => {
    try {
      const res = await callSetsAPI();
      const json = await res.json();

      if (res.status == 200) {
        setSets(json.reverse());
      } else {
        setError('Could not load sets');
      }
    } catch (e) {
      console.log(e);
      setError('Could not load sets');
    }
    setLoading(false);
  };

  const openSet = set => {
    setSelectedSet({ id: set.id, name: set.name });
    setCurrentScreen('cardsScreen');
  };

  return (
      <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.backButton}>
          <Button title="<" onPress={() => setCurrentScreen('homeScreen')} />
        </View>
        <Text style={styles.title}>Card Sets</Text>
      </View>

      {loading && <ActivityIndicator size="large" style={styles.loading} />}
      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <FlatList
        data={sets}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.row} onPress={() => openSet(item)}>
            {item.logo ? (
              <Image
                style={styles.logo}
                resizeMode="contain"
                source={{ uri: setLogo(item.logo) }}
              />
            ) : (
              <View style={styles.logo} />
            )}
            <View style={styles.info}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.subtext}>{item.cardCount.total} cards</Text>
            </View>
          </Pressable>
        )}
      />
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

  header: {
  flexDirection: 'row',    
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: 10,
  },

  backButton: {
  position: 'absolute',
  left: 0,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  loading: {
    marginTop: 30,
  },

  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },

  logo: {
    width: 80,
    height: 40,
    marginRight: 12,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
  },

  subtext: {
    fontSize: 14,
    color: '#777777',
    marginTop: 2,
  },
});
export default SetsScreen;