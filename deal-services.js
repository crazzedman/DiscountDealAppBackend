import Deal from "./deal-model.js";

const getDeals = async () => {
  return await Deal.find();
};

const getDealById = async (id) => {
  return await Deal.findOne({ id });
};

export default { getDeals, getDealById };
