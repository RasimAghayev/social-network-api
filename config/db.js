const mongoose = require('mongoose');
const { ConfigurationError, getMongoUri, redact } = require('./secrets');

const connectDB = async () => {
  try {
    // The MongoDB driver 7 used by Mongoose 9 rejects the legacy
    // useNewUrlParser option, so the connection takes no options.
    await mongoose.connect(getMongoUri());
    console.log('MongoDB Connected..');
  } catch (err) {
    if (err instanceof ConfigurationError) {
      console.error(`[config] ${err.message}`);
    } else {
      console.error(`Error connecting to MongoDB: ${redact(err.message)}`);
    }
    //Exite process with failure
    process.exit(1);
  }
};

module.exports = connectDB;
