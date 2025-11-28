const express = require("express");
const router = express.Router();

router.post("/", (req , res) =>{
    const {numbers} = req.body;
    
    if(!Array.isArray(numbers)){
        return res.status(400).json({error: "numbers array is required"});

    }
    const sum = numbers.reduce((a, b) => a+b,0);
    const average = sum /numbers.length;
    res.json({sum , average});
});

module.exports = router;