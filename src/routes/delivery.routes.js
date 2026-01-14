const express = require("express");
const router = express.Router();
const pool = require("../db");

router.post("/", async (req, res) => {
  const {
    customer_id,
    agent_id,
    pickup_address,
    drop_address,
    expected_date
  } = req.body;

  const result = await pool.query(
    `INSERT INTO deliveries
     (customer_id, agent_id, pickup_address, drop_address, status, expected_date)
     VALUES ($1,$2,$3,$4,'PENDING',$5)
     RETURNING *`,
    [customer_id, agent_id, pickup_address, drop_address, expected_date]
  );

  res.status(201).json(result.rows[0]);
});

module.exports = router;
