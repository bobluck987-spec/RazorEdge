const express = require("express");
const router = express.Router();

// Register a user
router.post("/register", (req, res) => {
  const { email, password } = req.body;
    // TODO: connect to DB
      res.json({ message: "User registered", email });
      });

      // Login
      router.post("/login", (req, res) => {
        const { email, password } = req.body;
          // TODO: verify credentials
            res.json({ message: "User logged in", email });
            });

            // Get current user (mock)
            router.get("/me", (req, res) => {
              res.json({
                  email: "example@razoredge.com",
                      role: "free"
                        });
                        });

                        module.exports = router;