import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Image,
  Pressable,
  Button,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { getSet, cardImage } from '../networking';
import AddCardModal from '../components/Cards/AddCardModal';
 
const CardsScreen = ({
  selectedSet,
  binderCards,
  setBinderCards,
  setCurrentScreen,
  }) => {

  const [cards, setCards] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCard, setSelectedCard] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
 
  // each card 1/3 of screen (minus padding and gaps)
  const { width } = useWindowDimensions();
  const cardWidth = (width - 50 - 24) / 3;
 
  useEffect(() => {
    getCards();
  }, []);
 
  const getCards = async () => {
    try {
      const res = await getSet(selectedSet.id);
      const json = await res.json();
 
      if (res.status == 200) {
        setCards(json.cards);
      } else {
        setError('Could not load cards');
      }
    } catch (e) {
      console.log(e);
      setError('Could not load cards');
    }
    setLoading(false);
  };
 
  const openCard = card => {
    setSelectedCard(card);
    setModalVisible(true);
  };
 
  // card goes into binder in the first empty pocket available (TEMP: pockets can be intentionally empty so idk)
  const addToBinder = quantity => {
    var newCards = [...binderCards];
 
    for (var i = 0; i < quantity; i++) {
      var newCard = {
        id: selectedCard.id,
        name: selectedCard.name,
        image: selectedCard.image,
      };
 
      var emptyIndex = newCards.indexOf(null); 
      if (emptyIndex == -1) {
        newCards.push(newCard);
      } else {
        newCards[emptyIndex] = newCard;
      }
    }
 
    setBinderCards(newCards);
    setModalVisible(false);
  };
 
  var alreadyHave = 0;
  if (selectedCard) {
    for (const card of binderCards) {
      if (card != null && card.id == selectedCard.id) {
        alreadyHave = alreadyHave + 1;
      }
    }
  }
 
  var filteredCards = [];
  for (const card of cards) {
    if (card.name.toLowerCase().includes(search.toLowerCase())) {
      filteredCards.push(card);
    }
  }
 
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.backButton}>
          <Button title="<" onPress={() => setCurrentScreen('setsScreen')} />
        </View>
        <Text style={styles.title} numberOfLines={1}>
          {selectedSet.name}
        </Text>
      </View>
 
      <TextInput
        style={styles.input}
        placeholder="Search this set"
        value={search}
        onChangeText={setSearch}
        autoCorrect={false}
      />
 
      {loading && <ActivityIndicator size="large" style={styles.loading} />}
      {error !== '' && <Text style={styles.error}>{error}</Text>}
 
      <FlatList
        data={filteredCards}
        keyExtractor={item => item.id}
        numColumns={3}
        renderItem={({ item }) => (
          <Pressable
            style={{ width: cardWidth, margin: 4 }}
            onPress={() => openCard(item)}
          >
            {item.image ? (
              <Image
                style={{
                  width: cardWidth,
                  height: cardWidth * 1.4,
                  borderRadius: 6,
                }}
                source={{ uri: cardImage(item.image, 'low') }}
              />
            ) : (
              <View
                style={[
                  styles.noImage,
                  { width: cardWidth, height: cardWidth * 1.4 },
                ]}
              >
                <Text style={styles.noImageText}>{item.name}</Text>
              </View>
            )}
            <Text style={styles.caption} numberOfLines={1}>
              #{item.localId} {item.name}
            </Text>
          </Pressable>
        )}
      />
 
      <AddCardModal
        visible={modalVisible}
        card={selectedCard}
        alreadyHave={alreadyHave}
        onClose={() => setModalVisible(false)}
        onAdd={addToBinder}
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
    textAlign: 'center',
    marginHorizontal: 40,
  },
 
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    fontSize: 16,
  },
 
  loading: {
    marginTop: 30,
  },
 
  error: {
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
 
  noImage: {
    backgroundColor: '#EEEEEE',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
 
  noImageText: {
    fontSize: 12,
    color: '#777777',
    textAlign: 'center',
  },
 
  caption: {
    fontSize: 11,
    color: '#777777',
    marginTop: 4,
  },
});
export default CardsScreen;