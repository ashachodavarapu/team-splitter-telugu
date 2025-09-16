const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

let members = [];

// Register member
app.post("/register", (req, res) => {
  const { name, gender } = req.body;
  if (!name || !gender) {
    return res.status(400).send("Name and gender required");
  }
  members.push({ name, gender });
  res.send({ success: true });
});

// Get members
app.get("/members", (req, res) => {
  res.json(members);
});

// Split teams
app.get("/teams", (req, res) => {
  let women = members.filter(m => m.gender === "female");
  let men = members.filter(m => m.gender === "male");

  const teams = [[], [], [], []];
  const teamNames = ["తూర్పు", "పడమర", "ఉత్తరం", "దక్షిణం"];

  // distribute women equally
  let i = 0;
  while (women.length) {
    teams[i % 4].push(women.pop());
    i++;
  }

  // distribute men
  i = 0;
  while (men.length) {
    teams[i % 4].push(men.pop());
    i++;
  }

  const result = teams.map((t, i) => ({
    name: teamNames[i],
    members: t
  }));

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
