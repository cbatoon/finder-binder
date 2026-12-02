import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  Button,
  Alert,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { cardImage } from '../networking';

// each binder page is 3x3 = 9 pockets

const BinderScreen = ({ binderCards, setBinderCards, setCurrentScreen }) => {
  const [page, setPage] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null); 

// each pocket 1/3 of screen (minus padding and gaps)
  const { width } = useWindowDimensions();
  const pocketWidth = (width - 50 - 24 - 16) / 3;

  var totalPages = Math.ceil(binderCards.length / 9);
  if (totalPages < 1) {
    totalPages = 1;
  }

  var currentPage = page;
  if (currentPage > totalPages - 1) {
    currentPage = totalPages - 1;
  }

  var cardCount = 0;
  for (const card of binderCards) {
    if (card != null) {
      cardCount = cardCount + 1;
    }
  }

  var pockets = [];
  for (var i = 0; i < 9; i++) {
    var index = currentPage * 9 + i;
    if (index < binderCards.length) {
      pockets.push(binderCards[index]);
    } else {
      pockets.push(null);
    }
  }

  const previousPage = () => {
    if (currentPage > 0) {
      setPage(currentPage - 1);
    }
  };
  const nextPage = () => {
    if (currentPage < totalPages - 1) {
      setPage(currentPage + 1);
    }
  };
  const addPage = () => {
    var newCards = [...binderCards];
    var newLength = (totalPages + 1) * 9;
    while (newCards.length < newLength) {
      newCards.push(null);
    }
    setBinderCards(newCards);
    setPage(totalPages);
  };
  const deletePage = () => {
    var cardsOnPage = 0;
    for (const card of pockets) {
      if (card != null) {
        cardsOnPage = cardsOnPage + 1;
      }
    }
    const removePockets = () => {
      var newCards = [...binderCards];
      newCards.splice(currentPage * 9, 9);
      setBinderCards(newCards);
      setSelectedIndex(null);
      if (currentPage > 0 && currentPage == totalPages - 1) {
        setPage(currentPage - 1); 
      }
    };
    if (cardsOnPage == 0) {
      removePockets();
    } else {
      Alert.alert(
        'Delete page?',
        'This page has ' + cardsOnPage + ' cards. They will be removed too.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Delete', style: 'destructive', onPress: removePockets },
        ],
      );
    }
  };

  // swap selected card with target (another card or empty space)
  // drag and drop is a later thing prob idk
  const moveCard = targetIndex => {
    var newCards = [...binderCards];

    while (newCards.length <= targetIndex) {
      newCards.push(null);
    }

    var temp = newCards[selectedIndex];
    newCards[selectedIndex] = newCards[targetIndex];
    newCards[targetIndex] = temp;

    setBinderCards(newCards);
    setSelectedIndex(null);
  };

  // tap to move cards
  const tapPocket = (card, pocketNumber) => {
    var index = currentPage * 9 + pocketNumber;

    if (selectedIndex == null) {
      if (card != null) {
        setSelectedIndex(index);
      }
    } else if (selectedIndex == index) {
      setSelectedIndex(null); // tapping again to put it down/cancel
    } else {
      moveCard(index); 
    }
  };

  const removeCard = () => {
    var card = binderCards[selectedIndex];

    Alert.alert('Remove card?', 'Take ' + card.name + ' out of your binder?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => {
          var newCards = [...binderCards];
          newCards[selectedIndex] = null;
          setBinderCards(newCards);
          setSelectedIndex(null);
        },
      },
    ]);
  };

  const getPocket = (card, pocketNumber) => {
    var size = { width: pocketWidth, height: pocketWidth * 1.4 };
    var index = currentPage * 9 + pocketNumber;
  
    if (card == null) {
      return (
        <Pressable
          key={pocketNumber}
          style={[styles.emptyPocket, size]}
          onPress={() => tapPocket(card, pocketNumber)}
        />
      );
    }

    return (
      <Pressable
        key={pocketNumber}
        style={index == selectedIndex && styles.selectedPocket}
        onPress={() => tapPocket(card, pocketNumber)}
      >
        {card.image ? (
          <Image
            style={[styles.pocketImage, size]}
            source={{ uri: cardImage(card.image, 'low') }}
          />
        ) : (
          <View style={[styles.noImage, size]}>
            <Text style={styles.noImageText}>{card.name}</Text>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.backButton}>
          <Button title="<" onPress={() => setCurrentScreen('homeScreen')} />
        </View>
        <Text style={styles.title}>My Binder</Text>
      </View>

      <Text style={styles.subtext}>
        {cardCount} cards · Page {currentPage + 1} of {totalPages}
      </Text>

      <View style={styles.page}>
        {pockets.map((card, pocketNumber) => getPocket(card, pocketNumber))}
      </View>

      {cardCount == 0 && (
        <Text style={styles.subtext}>
          Your binder is empty. Go to View Sets and tap a card to add it.
        </Text>
      )}

      {cardCount > 0 && selectedIndex == null && (
        <Text style={styles.hint}>Tap a card to move or remove it</Text>
      )}

      {selectedIndex != null && (
        <View style={styles.selectedBar}>
          <Text style={styles.hint}>
            Tap any space to move it there
          </Text>
          <Button title="Remove" color="red" onPress={removeCard} />
        </View>
      )}

      <View style={styles.pageTools}>
        <Button title="+ Add Page" onPress={addPage} />
        <Button
          title="Delete Page"
          color="red"
          onPress={deletePage}
          disabled={totalPages == 1}
        />
      </View>

      <View style={styles.pageButtons}>
        <Button
          title="< Prev"
          onPress={previousPage}
          disabled={currentPage == 0}
        />
        <Button
          title="Next >"
          onPress={nextPage}
          disabled={currentPage == totalPages - 1}
        />
      </View>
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
  },

  subtext: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    marginBottom: 12,
  },

  page: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    padding: 12,
    backgroundColor: '#F2F2F2',
    borderRadius: 10,
    marginBottom: 12,
  },

  emptyPocket: {
    borderWidth: 2,
    borderColor: '#CCCCCC',
    borderStyle: 'dashed',
    borderRadius: 6,
  },

  pocketImage: {
    borderRadius: 6,
  },

  selectedPocket: {
    borderWidth: 3,
    borderColor: '#007AFF',
    borderRadius: 9,
    margin: -3,
  },

  noImage: {
    backgroundColor: '#E0E0E0',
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

  hint: {
    fontSize: 12,
    color: '#AAAAAA',
    textAlign: 'center',
  },

  selectedBar: {
    alignItems: 'center',
  },

  pageTools: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    marginBottom: 8,
  },

  pageButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
});
export default BinderScreen;