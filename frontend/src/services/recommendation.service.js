// getRecommendations.js

const getRecommendations = (
  formData = {
    selectedPreferences: [],
    selectedFeatures: [],
    selectedRecommendationType: "",
  },
  products = [],
) => {
  const prefsSet = new Set(formData.selectedPreferences);
  const featsSet = new Set(formData.selectedFeatures);

  const bestProducts = products
    .map((prod) => {
      const pointsPref = prod.preferences.filter((pref) =>
        prefsSet.has(pref),
      ).length;

      const pointsFeat = prod.features.filter((feat) =>
        featsSet.has(feat),
      ).length;

      const totalScore = pointsPref + pointsFeat;

      return {
        ...prod,
        score: totalScore,
      };
    })
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score);

  const isSingle = formData.selectedRecommendationType.startsWith("Single");

  if (isSingle) {
    return bestProducts.length ? [bestProducts[bestProducts.length - 1]] : [];
  }

  return bestProducts;
};

export default { getRecommendations };
