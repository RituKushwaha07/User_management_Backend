const express = require("express");
const router = require("./auth-router");
const contactForm = require("../controllers/contact-controller");



router.route("/contact").post(contactForm);

module.exports = router;