const dns = require('dns');
const mongoose = require('mongoose');

let connected = false;

/**
 * Node's c-ares resolver on Windows can default to 127.0.0.1 and refuse SRV lookups.
 * Fall back to public resolvers when connecting via mongodb+srv:// with loopback DNS.
 */
function ensureSrvDns(uri) {
  if (
    typeof uri === 'string' &&
    uri.startsWith('mongodb+srv://') &&
    dns.getServers().every((s) => s === '127.0.0.1' || s === '::1')
  ) {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  }
}

/**
 * Connect to MongoDB. Returns true on success, false on failure.
 * The app keeps working in in-memory mode when MongoDB is unavailable,
 * so the demo runs without a database.
 */
async function connectDB(uri) {
  try {
    ensureSrvDns(uri);
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
    connected = true;
    console.log('MongoDB connected');
    return true;
  } catch (err) {
    connected = false;
    console.warn('MongoDB unavailable — running in in-memory demo mode.');
    console.warn('Reason:', err.message);
    return false;
  }
}

function isConnected() {
  return connected && mongoose.connection.readyState === 1;
}

module.exports = { connectDB, isConnected, ensureSrvDns };
