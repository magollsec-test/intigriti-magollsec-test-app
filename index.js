// Test application owned by Intigriti researcher magollsec.
// Used only for Aikido workspace access-control testing with own data.
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('intigriti-magollsec-test-app'));
app.listen(3000);
