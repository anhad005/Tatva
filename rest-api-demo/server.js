const express = require("express");
const app = express();

app.use(express.json()); // allows JSON body

// --------------------
// In-memory data (FAKE DB)
// --------------------
let users = [
  { id: 1, name: "Anhadbani", email: "a@xyz.com" },
  { id: 2, name: "Alex", email: "alex@xyz.com" }
];

// --------------------
// API VERSIONING
// --------------------
const API_VERSION = "/api/v1";

// --------------------
// GET /users (with pagination)
// --------------------
app.get(`${API_VERSION}/users`, (req, res) => {
  let { page = 1, limit = 2 } = req.query;

  page = parseInt(page);
  limit = parseInt(limit);

  if (page < 1 || limit < 1) {
    return res.status(400).json({
      error: {
        code: "INVALID_PAGINATION",
        message: "Page and limit must be positive numbers",
        status: 400
      }
    });
  }

  const startIndex = (page - 1) * limit;
  const paginatedUsers = users.slice(startIndex, startIndex + limit);

  res.status(200).json({
    data: paginatedUsers,
    pagination: {
      page,
      limit,
      totalUsers: users.length
    }
  });
});

// --------------------
// GET /users/:id
// --------------------
app.get(`${API_VERSION}/users/:id`, (req, res) => {
  const userId = parseInt(req.params.id);
  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      error: {
        code: "USER_NOT_FOUND",
        message: `User with id ${userId} not found`,
        status: 404
      }
    });
  }

  res.status(200).json(user);
});

// --------------------
// POST /users
// --------------------
app.post(`${API_VERSION}/users`, (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      error: {
        code: "INVALID_INPUT",
        message: "Name and email are required",
        status: 400
      }
    });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email
  };

  users.push(newUser);

  res.status(201).json(newUser);
});

// --------------------
// SERVER START
// --------------------
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
