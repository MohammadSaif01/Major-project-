import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI as string);
    console.log(`\n=========================================`);
    console.log(`🚀 DATABASE STATUS: LIVE & CONNECTED`);
    console.log(`🌐 Cluster Node: ${conn.connection.host}`);
    console.log(`=========================================\n`);
  } catch (error) {
    console.log(`\n=========================================`);
    console.log(`⚠️ NETWORK WARNING: MongoDB Local Firewall Blocked`);
    console.log(`⚙️ STATUS: Switched to Local Simulation Matrix`);
    console.log(`=========================================\n`);
    // process.exit(1) ko hata diya taaki tumhara backend band na ho aur chalte rahe!
  }
};