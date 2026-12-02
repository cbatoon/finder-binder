const BASE_URL = 'https://api.tcgdex.net/v2/en'

export const callSetsAPI = async () => {
  var apiUrl = `${BASE_URL}/sets`;

  try {
    const response = await fetch(apiUrl);
    return response;
  } catch (e) {
    console.log(e);
  }
};

// req a specific set
export const getSet = async (setId) => {
  var apiUrl = `${BASE_URL}/sets/${setId}`;

  try {
    const response = await fetch(apiUrl);
    return response;
  } catch (e) {
    console.log(e);
  }
};

// req a specific card
export const getCard = async (cardId) => {
  var apiUrl = `${BASE_URL}/cards/${cardId}`;

  try {
    const response = await fetch(apiUrl);
    return response;
  } catch (e) {
    console.log(e);
  }
};

// low -> binder grid
// high -> detailed look ( I left this out because it's more work lol )
export const cardImage = (image, quality) => {
    if (image==null) {
        return null;
    }
    return image + '/' + quality + '.png';
};
// set logo for recognition if you're illiterate/lazy lol
// some logos don't appear idk why
export const setLogo = (logo) => {
    if (logo==null) {
        return null;
    }
    return logo+'.png'
};