const app = require('./app');
const port = process.env.PORT || 3000; // set by the environment
app.listen(port, () => console.log(`API running on port ${port}`));
