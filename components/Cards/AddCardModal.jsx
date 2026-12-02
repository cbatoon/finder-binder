// I planned to organize this project like my capstone but I got lazy...
// keeping this because it makes CardsScreen.jsx less messy

import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  Button,
  Modal,
  StyleSheet,
} from 'react-native';
import { cardImage } from '../../networking';

const AddCardModal = ({ visible, card, alreadyHave, onClose, onAdd }) => {

  const [quantity, setQuantity] = useState(1);

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const increase = () => { // more than one copy
    setQuantity(quantity + 1);
  };

  const addToBinder = () => {
    onAdd(quantity);
    setQuantity(1); // reset for the next card
  };

  const closeModal = () => {
    onClose();
    setQuantity(1);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={closeModal}
    >
      <View style={styles.background}>
        {card && (
          <View style={styles.box}>
            {card.image && (
              <Image
                style={styles.image}
                resizeMode="contain"
                source={{ uri: cardImage(card.image, 'high') }}
              />
            )}

            <Text style={styles.title}>{card.name}</Text>
            <Text style={styles.subtext}>In your binder: {alreadyHave}</Text>

            <Text style={styles.label}>How many copies?</Text>
            <View style={styles.counter}>
              <Button title="-" onPress={decrease} />
              <Text style={styles.quantity}>{quantity}</Text>
              <Button title="+" onPress={increase} />
            </View>

            <Pressable style={[styles.submitButton]} onPress={addToBinder}>
              <Text style={styles.buttonText}>Add to Binder</Text>
            </Pressable>

            <Button title="Cancel" onPress={closeModal} />
          </View>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  box: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 25,
    width: '85%',
    alignItems: 'center',
  },

  image: {
    width: '70%',
    aspectRatio: 0.716, // 63/88 (real pkm card dimensions)
    marginBottom: 12,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  subtext: {
    fontSize: 14,
    color: '#777777',
    marginTop: 4,
    marginBottom: 16,
  },

  label: {
    fontSize: 16,
  },

  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },

  quantity: {
    fontSize: 28,
    fontWeight: 'bold',
    marginHorizontal: 24,
  },

  submitButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    alignSelf: 'stretch',
    marginTop: 10,
    marginBottom: 8,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
export default AddCardModal;