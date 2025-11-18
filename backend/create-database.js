const mysql = require('mysql2');
const fs = require('fs');
const path = require('path');

// Create connection without database to create the database
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  port: 3306
});

console.log('Creating financial_service_db database...');

connection.query('CREATE DATABASE IF NOT EXISTS financial_service_db', (err, results) => {
  if (err) {
    console.error('Error creating database:', err);
    connection.end();
    return;
  }
  
  console.log('✅ Database financial_service_db created successfully!');
  
  // Now connect to the database and import data
  const dbConnection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'financial_service_db',
    port: 3306,
    multipleStatements: true
  });
  
  // Read and execute SQL file
  const sqlFile = path.join(__dirname, 'database.sql');
  
  if (fs.existsSync(sqlFile)) {
    const sql = fs.readFileSync(sqlFile, 'utf8');
    
    console.log('Importing database structure and data...');
    
    dbConnection.query(sql, (err, results) => {
      if (err) {
        console.error('Error importing data:', err);
      } else {
        console.log('✅ Database imported successfully!');
        console.log('🎉 Your React app can now connect to the database!');
        console.log('');
        console.log('Next steps:');
        console.log('1. Restart your backend server: npm start');
        console.log('2. Your React app will now have full database functionality!');
      }
      
      dbConnection.end();
      connection.end();
    });
  } else {
    console.log('⚠️ database.sql file not found. Please ensure it exists in the backend folder.');
    dbConnection.end();
    connection.end();
  }
});
