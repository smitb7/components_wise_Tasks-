import Claim from "../models/Claim.js";

export const calculateClaimPayout = async (req, res) => {
  try {
    const { claimAmount, deductible } = req.body;

    const payout = claimAmount - deductible;

    const claim = await Claim.create({
      claimAmount,
      deductible,
      payout,
    });

    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getClaims = async (req, res) => {
  try {
    const claims = await Claim.find();

    res.json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};