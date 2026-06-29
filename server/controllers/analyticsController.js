import Skill from '../models/Skill.js';
import Request from '../models/Request.js';

export const getAnalytics = async (req, res) => {
  const totalSkills = await Skill.countDocuments();
  const totalRequests = await Request.countDocuments();
  const myRequests = await Request.countDocuments({ sender: req.user._id });
  res.json({ totalSkills, totalRequests, myRequests });
};
