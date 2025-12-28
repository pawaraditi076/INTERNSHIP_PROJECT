const mysql2 = require('mysql2');

const pool = mysql2.createPool({
    host: '10.225.162.147',
    user: 'project',
    password: 'manager',
    database: 'MERN_Project'
});
module.exports = pool;
