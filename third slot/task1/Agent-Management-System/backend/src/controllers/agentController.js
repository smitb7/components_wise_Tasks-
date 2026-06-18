import Agent from "../models/Agent.js";
import redisClient from "../config/redis.js";

// Create Agent
export const createAgent = async (req, res) => {
  try {
    const agent = await Agent.create(req.body);

    // clear cache
    await redisClient.del("agents");

    res.status(201).json(agent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Agents (with Redis Cache)
export const getAgents = async (req, res) => {
  try {
    const cachedAgents = await redisClient.get("agents");

    console.log("Cached Data:", cachedAgents);

    if (cachedAgents) {
      console.log("Cache Hit");
      return res.json(JSON.parse(cachedAgents));
    }

    console.log("Cache Miss");

    const agents = await Agent.find();

    await redisClient.set(
      "agents",
      JSON.stringify(agents)
    );

    console.log("Data saved to Redis");

    res.json(agents);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// Update Agent Status
export const updateAgentStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const agent = await Agent.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    await redisClient.del("agents");

    res.json(agent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Agent
export const deleteAgent = async (req, res) => {
  try {
    await Agent.findByIdAndDelete(req.params.id);

    await redisClient.del("agents");

    res.json({
      message: "Agent Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};