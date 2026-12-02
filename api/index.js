module.exports = (req, res) => {
  const name = req.query.name;

  console.log(JSON.stringify({
    event: 'visit',
    name: name,
    time: new Date().toISOString(),
    ip: req.headers['x-forwarded-for'],
    userAgent: req.headers['user-agent']
  }));

  res.status(200).send('Welcome!');
};
