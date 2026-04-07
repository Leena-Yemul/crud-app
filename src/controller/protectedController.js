exports.getProtectedData = (req, res) => {

  res.json({
    message: "You are accessible because token is valid",
    user: req.user
  });

};
