const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getNews } = require("../controllers/newsController");
const listPreferences = require("../helper/listPreferences");

router.use(authMiddleware);

router.get("/", async (request, response) => {
  const { preferences } = request.user;
  const queryPreferences = listPreferences(preferences);
  const uri = `https://gnews.io/api/v4/search?q=${queryPreferences}&lang=en&max=10&apikey=${process.env.G_NEWS_API_KEY}`;
  try {
    const newsData = await getNews(uri);
    if (newsData) {
      return response.status(200).send({ data: newsData });
    }
  } catch (error) {
    return response.status(500).send({ message: error });
  }
});

router.get("/search/:keyword", async (request, response) => {
  const { keyword } = request.params;
  const uri = `https://gnews.io/api/v4/search?q=${keyword}&lang=en&max=10&apikey=${process.env.G_NEWS_API_KEY}`;
  try {
    const newsData = await getNews(uri);
    if (newsData) {
      return response.status(200).send({ data: newsData });
    }
  } catch (error) {
    return response.status(500).send({ message: error });
  }
});

module.exports = router;
