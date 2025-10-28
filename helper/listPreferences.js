const listPreferences = (preferences) => {
  const queryText = preferences.join(" OR ");
  return queryText;
};

module.exports = listPreferences;
