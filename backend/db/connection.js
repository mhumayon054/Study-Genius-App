import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  
  if (!uri) {
    console.error('❌ MONGO_URI is missing in environment variables');
    console.log('💡 Please check your .env file');
    process.exit(1);
  }

  try {
    console.log('🔗 Connecting to MongoDB...');
    
    await mongoose.connect(uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB Connected Successfully');
    console.log(`📊 Database: ${mongoose.connection.db.databaseName}`);
    
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    console.log('💡 Please check:');
    console.log('   1. MongoDB connection string in .env');
    console.log('   2. Internet connection');
    console.log('   3. MongoDB Atlas whitelisted IP addresses');
    process.exit(1);
  }
};

// MongoDB connection events
mongoose.connection.on('connected', () => {
  console.log('✅ MongoDB Connection Established');
});

mongoose.connection.on('error', (err) => {
  console.error('❌ MongoDB Connection Error:', err);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️  MongoDB Connection Disconnected');
});

export default connectDB;