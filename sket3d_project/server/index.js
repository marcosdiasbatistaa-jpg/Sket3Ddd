const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const routes = require('./routes');
const path = require('path');
const app = express();
app.use(cors());
app.use(bodyParser.json());
// serve static files (for downloads) from /files route (will validate token)
app.use('/files', express.static(path.join(__dirname, 'public')));
app.use('/api', routes);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
