# Minor edit
const dotenv = require('dotenv');

dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  compressionLevels: {
    low: 20,
    medium: 50,
    high: 80,
  },
};

module.exports = config;