const express=require('express')
const authControllel=require('../controllel/auth.controllel')
const router = express.Router();

router.post("/register",authControllel.registerUser)

router.get("/test",authControllel.test)

module.exports=router;