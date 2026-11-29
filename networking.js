// base url is https://api.tcgdex.net/v2/en/

const BASE_URL = 'https://api.tcgdex.net/v2/en/'

// call all sets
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

// tcgdex card urls need quality ending
// low -> binder grid
// high -> detailed look
export const cardImage = (image, quality) => {
    if (image=null) {
        return null;
    }
    return image + '/' + quality + '.png';
};
// set logo for recognition if you're illiterate/lazy lol
export const setLogo = (logo) => {
    if (logo=null) {
        return null;
    }
    return logo+'.png'
};