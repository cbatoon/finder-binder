import AsyncStorage from '@react-native-async-storage/async-storage';
 
const BINDER_KEY = 'binder';
 
// Load the saved binder when the app opens.
// The binder is a list of cards, one entry per pocket:
// [ { id: 'swsh3-136', name: 'Furret', image: '...' }, ... ]
export const loadBinder = async () => {
  try {
    const saved = await AsyncStorage.getItem(BINDER_KEY);
 
    if (saved == null) {
      return []; // first time opening the app, empty binder
    }
 
    return JSON.parse(saved);
  } catch (e) {
    console.log(e);
    return [];
  }
};
 
// Save the binder whenever it changes
export const saveBinder = async binderCards => {
  try {
    await AsyncStorage.setItem(BINDER_KEY, JSON.stringify(binderCards));
  } catch (e) {
    console.log(e);
  }
};
 