import dns from "node:dns";
import mongoose from "mongoose";

async function connectDB() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error("MONGO_URI is not configured");
  }

  const hostname = new URL(mongoUri).hostname;
  const resolveMongoDns = async () => {
    await dns.promises.resolveSrv(`_mongodb._tcp.${hostname}`);
    await dns.promises.resolveTxt(hostname);
  };

  try {
    await resolveMongoDns();
  } catch (error) {
    if (!["ECONNREFUSED", "ETIMEOUT", "EAI_AGAIN"].includes(error.code)) {
      throw error;
    }

    const dnsServers = process.env.MONGO_DNS_SERVERS
      ? process.env.MONGO_DNS_SERVERS.split(",").map((server) => server.trim())
      : ["1.1.1.1", "8.8.8.8"];

    dns.setServers(dnsServers);
    await resolveMongoDns();
  }

  return mongoose.connect(mongoUri);
}

export default connectDB;
