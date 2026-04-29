import intents from "../../data/intents.json";

export default function handler(req, res) {
  const { query } = req.query;

  let response = "Please ask about courses, fees, hostel, or facilities.";

  intents.intents.forEach(intent => {
    intent.patterns.forEach(pattern => {
      if (query && query.toLowerCase().includes(pattern)) {
        const replies = intent.responses;
        response = replies[Math.floor(Math.random() * replies.length)];
      }
    });
  });

  res.status(200).json({ response });
}
