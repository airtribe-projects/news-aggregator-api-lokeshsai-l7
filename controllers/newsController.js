const axios = require("axios");

const getNews = async (url) => {
  // const options = {
  //   headers: {
  //     "x-api-key": process.env.NEWS_API_KEY,
  //   },
  // };
  try {
    const responseData = await axios.get(url);
    return responseData.data.articles;
  } catch (error) {
    console.error(error);
    return error;
  }
};

module.exports = { getNews };
