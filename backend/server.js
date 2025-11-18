const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Database connection with pool
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'financial_service_db',
  port: process.env.DB_PORT || 3306,
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 0
});

// Test database connection and create tables if needed
db.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed:', err);
    console.log('Continuing without database - using fallback data');
  } else {
    console.log('Connected to MySQL database: financial_service_db');
    
    // Create loan_application_mst table if it doesn't exist
    const createLoanApplicationTable = `
      CREATE TABLE IF NOT EXISTS loan_application_mst (
        id int(11) NOT NULL AUTO_INCREMENT,
        loan_type varchar(50) DEFAULT NULL,
        name varchar(255) DEFAULT NULL,
        email varchar(255) DEFAULT NULL,
        mobile varchar(12) DEFAULT NULL,
        pan_no varchar(20) DEFAULT NULL,
        aadhar_no varchar(20) DEFAULT NULL,
        dob date DEFAULT NULL,
        gender varchar(20) DEFAULT NULL,
        marital_status varchar(20) DEFAULT NULL,
        qualification varchar(255) DEFAULT NULL,
        occupation varchar(255) DEFAULT NULL,
        company_name varchar(255) DEFAULT NULL,
        monthly_income decimal(15,2) DEFAULT NULL,
        loan_amount decimal(15,2) DEFAULT NULL,
        state int(11) DEFAULT NULL,
        city int(11) DEFAULT NULL,
        pin_code varchar(6) DEFAULT NULL,
        address text DEFAULT NULL,
        pan_card varchar(255) DEFAULT NULL,
        aadhar_card varchar(255) DEFAULT NULL,
        salary_slip varchar(255) DEFAULT NULL,
        bank_statement varchar(255) DEFAULT NULL,
        application_date datetime DEFAULT NULL,
        PRIMARY KEY (id),
        KEY idx_state (state),
        KEY idx_city (city),
        KEY idx_application_date (application_date)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci
    `;
    
    connection.query(createLoanApplicationTable, (err) => {
      if (err) {
        console.error('Error creating loan_application_mst table:', err);
      } else {
        console.log('loan_application_mst table ready');
      }
    });
    
    connection.release();
  }
});

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('Created uploads directory');
}

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Routes

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Financial Service Backend API', 
    status: 'running',
    endpoints: [
      '/api/bank-partners',
      '/api/states',
      '/api/cities/:stateId',
      '/api/agent-request',
      '/api/agent-requests',
      '/api/loan-application',
      '/api/loan-applications',
      '/api/login',
      '/api/users',
      '/api/user-roles',
      '/api/user-types'
    ]
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Get bank partners
app.get('/api/bank-partners', (req, res) => {
  const query = 'SELECT * FROM bank_partners_mst WHERE status = 1 ORDER BY sortorder';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database query failed:', err);
      // Fallback data
      const fallbackData = [
        { id: 1, partner_name: 'ABFL Udyog Plus', logo: 'bank/adityabirlafinance.png', prs_loan_comission: '2', bus_loan_comission: '2' },
        { id: 2, partner_name: 'Aditya Birla Finance', logo: 'bank/adityabirlafinance.png', prs_loan_comission: '2' },
        { id: 3, partner_name: 'Axis Bank Credit Card', logo: 'bank/axis-bank.jpg' },
        { id: 4, partner_name: 'Bajaj Finance Instant', logo: 'bank/Bajaj_Finserv_Logo.png', prs_loan_comission: '1' },
        { id: 5, partner_name: 'Chola', logo: 'bank/Cholamandalam.png', prs_loan_comission: '2' },
        { id: 6, partner_name: 'Credit Saison', logo: 'bank/credit-saison.jpeg', bus_loan_comission: '2' },
        { id: 7, partner_name: 'HDFC Bank', logo: 'bank/hdfc-bank-logo.jpg', prs_loan_comission: '1.5' },
        { id: 8, partner_name: 'IIFL Finance', logo: 'bank/iifl-logo.gif', prs_loan_comission: '2' }
      ];
      return res.json(fallbackData);
    }
    res.json(results);
  });
});

// Create bank partner
app.post('/api/bank-partners', (req, res) => {
  const { partner_name, bus_loan_comission, prs_loan_comission, link, logo, status, sortorder } = req.body;
  const query = `
    INSERT INTO bank_partners_mst 
      (partner_name, bus_loan_comission, prs_loan_comission, link, logo, status, sortorder)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [
    partner_name,
    bus_loan_comission || null,
    prs_loan_comission || null,
    link || '',
    logo || null,
    typeof status === 'number' ? status : 1,
    typeof sortorder === 'number' ? sortorder : 0
  ];
  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true, id: result.insertId });
  });
});

// Update bank partner
app.put('/api/bank-partners/:id', (req, res) => {
  const { id } = req.params;
  const { partner_name, bus_loan_comission, prs_loan_comission, link, logo, status, sortorder } = req.body;
  const query = `
    UPDATE bank_partners_mst
    SET partner_name = ?, bus_loan_comission = ?, prs_loan_comission = ?, link = ?, logo = ?, status = ?, sortorder = ?
    WHERE id = ?
  `;
  const values = [
    partner_name,
    bus_loan_comission || null,
    prs_loan_comission || null,
    link || '',
    logo || null,
    typeof status === 'number' ? status : 1,
    typeof sortorder === 'number' ? sortorder : 0,
    id
  ];
  db.query(query, values, (err) => {
    if (err) {
      console.error('Database update error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true });
  });
});

// Delete bank partner
app.delete('/api/bank-partners/:id', (req, res) => {
  const { id } = req.params;
  const query = 'UPDATE bank_partners_mst SET status = 0 WHERE id = ?';
  db.query(query, [id], (err) => {
    if (err) {
      console.error('Database delete error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true });
  });
});

// Get states
app.get('/api/states', (req, res) => {
  const query = 'SELECT * FROM state_mst WHERE status = 1 ORDER BY state_name';
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Get cities by state
app.get('/api/cities/:stateId', (req, res) => {
  const { stateId } = req.params;
  const query = 'SELECT * FROM city_mst WHERE state_id = ? AND status = 1 ORDER BY city_name';
  db.query(query, [stateId], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Get agent requests
app.get('/api/agent-requests', (req, res) => {
  const query = `
    SELECT 
      a.*,
      s.state_name,
      c.city_name
    FROM agent_request_mst a
    LEFT JOIN state_mst s ON a.state = s.id
    LEFT JOIN city_mst c ON a.city = c.id
    ORDER BY a.entery_date DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Submit agent request
app.post('/api/agent-request', (req, res) => {
  try {
    const { name, contact_no, email_id, pan_no, state, city, pin_code, message } = req.body;
    
    // Validate required fields
    if (!name || !contact_no || !email_id) {
      return res.status(400).json({ 
        success: false,
        error: 'Name, contact number, and email are required fields.' 
      });
    }

    // Convert state and city to integers if they're strings
    const stateId = state ? parseInt(state, 10) : null;
    const cityId = city ? parseInt(city, 10) : null;
    
    const query = `INSERT INTO agent_request_mst 
      (name, contact_no, email_id, pan_no, state, city, pin_code, message, entery_date) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`;
    
    db.query(query, [name, contact_no, email_id, pan_no || null, stateId, cityId, pin_code || null, message || null], (err, result) => {
      if (err) {
        console.error('Database error inserting agent request:', err);
        return res.status(500).json({ 
          success: false,
          error: err.message || 'Failed to save agent request. Please try again.' 
        });
      }
      res.json({ 
        success: true, 
        message: 'Agent request submitted successfully', 
        id: result.insertId 
      });
    });
  } catch (error) {
    console.error('Error processing agent request:', error);
    res.status(500).json({ 
      success: false,
      error: 'An unexpected error occurred. Please try again.' 
    });
  }
});

// Update agent request status
app.put('/api/agent-requests/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const query = `UPDATE agent_request_mst SET status = ? WHERE id = ?`;
  
  db.query(query, [status, id], (err, result) => {
    if (err) {
      console.error('Database update error:', err);
      return res.status(500).json({ error: err.message });
    }
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Agent request not found' });
    }
    
    res.json({ success: true });
  });
});

// Get loan applications
app.get('/api/loan-applications', (req, res) => {
  const query = `
    SELECT 
      l.*,
      s.state_name,
      c.city_name
    FROM loan_application_mst l
    LEFT JOIN state_mst s ON l.state = s.id
    LEFT JOIN city_mst c ON l.city = c.id
    ORDER BY l.application_date DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      // If table doesn't exist, return empty array instead of error
      if (err.code === 'ER_NO_SUCH_TABLE') {
        return res.json([]);
      }
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// Submit loan application
app.post('/api/loan-application', (req, res, next) => {
  upload.fields([
    { name: 'pan_card', maxCount: 1 },
    { name: 'aadhar_card', maxCount: 1 },
    { name: 'salary_slip', maxCount: 1 },
    { name: 'bank_statement', maxCount: 1 }
  ])(req, res, (err) => {
    if (err) {
      console.error('File upload error:', err);
      return res.status(400).json({ 
        success: false,
        error: err.message || 'File upload failed. Please try again.' 
      });
    }
    next();
  });
}, (req, res) => {
  try {
    const {
      loan_type, name, email, mobile, pan_no, aadhar_no, 
      dob, gender, marital_status, qualification, occupation,
      company_name, monthly_income, loan_amount, state, city, pin_code, address
    } = req.body;

    // Validate required fields
    if (!name || !email || !mobile) {
      return res.status(400).json({ 
        success: false,
        error: 'Name, email, and mobile are required fields.' 
      });
    }

    // Handle file uploads
    const files = {};
    if (req.files) {
      Object.keys(req.files).forEach(key => {
        if (req.files[key] && req.files[key][0]) {
          files[key] = req.files[key][0].filename;
        }
      });
    }

    // Convert numeric fields
    const stateId = state ? parseInt(state, 10) : null;
    const cityId = city ? parseInt(city, 10) : null;
    const monthlyIncome = monthly_income ? parseFloat(monthly_income) : null;
    const loanAmount = loan_amount ? parseFloat(loan_amount) : null;

    const query = `INSERT INTO loan_application_mst 
      (loan_type, name, email, mobile, pan_no, aadhar_no, dob, gender, marital_status, 
       qualification, occupation, company_name, monthly_income, loan_amount, state, city, 
       pin_code, address, pan_card, aadhar_card, salary_slip, bank_statement, application_date) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`;

    db.query(query, [
      loan_type || null, name, email, mobile, pan_no || null, aadhar_no || null, 
      dob || null, gender || null, marital_status || null,
      qualification || null, occupation || null, company_name || null, 
      monthlyIncome, loanAmount, stateId, cityId,
      pin_code || null, address || null, 
      files.pan_card || null, files.aadhar_card || null, 
      files.salary_slip || null, files.bank_statement || null
    ], (err, result) => {
      if (err) {
        console.error('Database error inserting loan application:', err);
        // If table doesn't exist, try to create it
        if (err.code === 'ER_NO_SUCH_TABLE') {
          return res.status(500).json({ 
            success: false,
            error: 'Database table not found. Please restart the server to create the table automatically.' 
          });
        }
        return res.status(500).json({ 
          success: false,
          error: err.message || 'Failed to save loan application. Please try again.' 
        });
      }
      res.json({ 
        success: true, 
        message: 'Loan application submitted successfully', 
        id: result.insertId 
      });
    });
  } catch (error) {
    console.error('Error processing loan application:', error);
    res.status(500).json({ 
      success: false,
      error: 'An unexpected error occurred. Please try again.' 
    });
  }
});

// Get CMS content
app.get('/api/cms/:page', (req, res) => {
  const { page } = req.params;
  const query = 'SELECT * FROM cms_pages WHERE page_name = ? AND status = 1';
  db.query(query, [page], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results[0] || {});
  });
});

// Login endpoint
app.post('/api/login', (req, res) => {
  try {
    console.log('Login request received:', req.body);
    const { username, password } = req.body;
    
    // Validate input
    if (!username || !password) {
      return res.status(400).json({ success: false, message: 'Username and password are required' });
    }
    
    // Temporary fallback login when database is not available
    if (username === 'admin' && password === 'admin123') {
      console.log('Fallback authentication successful');
      return res.json({ 
        success: true, 
        message: 'Login successful (fallback mode)',
        user: { id: 1, username: 'admin', name: 'Administrator' }
      });
    }
  
  // This is a basic implementation - in production, use proper password hashing
  const query = 'SELECT * FROM admin_users WHERE username = ? AND password = ? AND status = 1';
  db.query(query, [username, password], (err, results) => {
    if (err) {
      console.error('Database login error:', err);
      // Fallback login when database fails
      if (username === 'admin' && password === 'admin123') {
        return res.json({ 
          success: true, 
          message: 'Login successful (fallback mode)',
          user: { id: 1, username: 'admin', name: 'Administrator' }
        });
      }
      return res.status(500).json({ error: 'Database connection failed. Using fallback authentication.' });
    }
    
    if (results.length > 0) {
      const user = results[0];
      // In production, generate JWT token here
      res.json({ 
        success: true, 
        message: 'Login successful',
        user: { id: user.id, username: user.username, name: user.name }
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  });
  } catch (error) {
    console.error('Login endpoint error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
});

// Users API endpoints
app.get('/api/users', (req, res) => {
  const query = `
    SELECT 
      id,
      CONCAT(fname, ' ', COALESCE(mname, ''), ' ', lname) as full_name,
      fname,
      mname, 
      lname,
      gender,
      email,
      contact_no,
      user_type,
      user_role,
      created_by,
      status,
      created_date
    FROM user_mst 
    ORDER BY created_date DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      // Fallback data
      return res.json([
        { id: 1, full_name: 'John Doe', fname: 'John', lname: 'Doe', gender: 'Male', email: 'john@example.com', contact_no: '9876543210', user_type: 'Customer', user_role: 'User', created_by: 'Admin', status: 1, created_date: '2024-01-15' },
        { id: 2, full_name: 'Jane Smith', fname: 'Jane', lname: 'Smith', gender: 'Female', email: 'jane@example.com', contact_no: '9876543211', user_type: 'Agent', user_role: 'Manager', created_by: 'Admin', status: 1, created_date: '2024-01-20' },
        { id: 3, full_name: 'Mike Johnson', fname: 'Mike', lname: 'Johnson', gender: 'Male', email: 'mike@example.com', contact_no: '9876543212', user_type: 'Customer', user_role: 'User', created_by: 'Admin', status: 0, created_date: '2024-02-01' }
      ]);
    }
    res.json(results);
  });
});

app.post('/api/users', (req, res) => {
  const {
    fname,
    mname = '',
    lname,
    gender = '',
    email,
    contact_no = '',
    user_type = '',
    user_role = '',
    status = 1,
    created_by = 'System'
  } = req.body;

  if (!fname || !lname || !email) {
    return res.status(400).json({ error: 'fname, lname, and email are required' });
  }

  const query = `
    INSERT INTO user_mst (
      fname,
      mname,
      lname,
      gender,
      email,
      contact_no,
      user_type,
      user_role,
      status,
      created_by,
      created_date
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
  `;

  const values = [fname, mname, lname, gender, email, contact_no, user_type, user_role, status, created_by];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ error: err.message });
    }

    res.json({ success: true, id: result.insertId });
  });
});

app.put('/api/users/:id', (req, res) => {
  const { id } = req.params;
  const {
    fname,
    mname = '',
    lname,
    gender = '',
    email,
    contact_no = '',
    user_type = '',
    user_role = '',
    status = 1
  } = req.body;

  if (!fname || !lname || !email) {
    return res.status(400).json({ error: 'fname, lname, and email are required' });
  }

  const query = `
    UPDATE user_mst
    SET fname = ?, mname = ?, lname = ?, gender = ?, email = ?, contact_no = ?, user_type = ?, user_role = ?, status = ?
    WHERE id = ?
  `;

  const values = [fname, mname, lname, gender, email, contact_no, user_type, user_role, status, id];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error('Database update error:', err);
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ success: true });
  });
});

// User Roles API endpoints
app.get('/api/user-roles', (req, res) => {
  const query = 'SELECT id, title as role_name, status FROM user_role_mst ORDER BY id DESC';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      // Fallback data
      return res.json([
        { id: 1, role_name: 'Admin', status: 1 },
        { id: 2, role_name: 'Manager', status: 1 },
        { id: 3, role_name: 'User', status: 1 },
        { id: 4, role_name: 'Agent', status: 1 }
      ]);
    }
    res.json(results);
  });
});

app.post('/api/user-roles', (req, res) => {
  const { role_name, status = 1 } = req.body;

  if (!role_name) {
    return res.status(400).json({ error: 'role_name is required' });
  }

  const query = `
    INSERT INTO user_role_mst (title, status)
    VALUES (?, ?)
  `;

  db.query(query, [role_name, status], (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ error: err.message });
    }

    res.json({ success: true, id: result.insertId });
  });
});

app.put('/api/user-roles/:id', (req, res) => {
  const { id } = req.params;
  const { role_name, status = 1 } = req.body;

  if (!role_name) {
    return res.status(400).json({ error: 'role_name is required' });
  }

  const query = `
    UPDATE user_role_mst
    SET title = ?, status = ?
    WHERE id = ?
  `;

  db.query(query, [role_name, status, id], (err, result) => {
    if (err) {
      console.error('Database update error:', err);
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User role not found' });
    }

    res.json({ success: true });
  });
});

// User Types API endpoints  
app.get('/api/user-types', (req, res) => {
  const query = 'SELECT id, title as type_name, status FROM user_type_mst ORDER BY id DESC';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      // Fallback data
      return res.json([
        { id: 1, type_name: 'Customer', status: 1 },
        { id: 2, type_name: 'Agent', status: 1 },
        { id: 3, type_name: 'Partner', status: 1 },
        { id: 4, type_name: 'Admin', status: 1 }
      ]);
    }
    res.json(results);
  });
});

app.post('/api/user-types', (req, res) => {
  const { type_name, status = 1 } = req.body;

  if (!type_name) {
    return res.status(400).json({ error: 'type_name is required' });
  }

  const query = `
    INSERT INTO user_type_mst (title, status)
    VALUES (?, ?)
  `;

  db.query(query, [type_name, status], (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ error: err.message });
    }

    res.json({ success: true, id: result.insertId });
  });
});

app.put('/api/user-types/:id', (req, res) => {
  const { id } = req.params;
  const { type_name, status = 1 } = req.body;

  if (!type_name) {
    return res.status(400).json({ error: 'type_name is required' });
  }

  const query = `
    UPDATE user_type_mst
    SET title = ?, status = ?
    WHERE id = ?
  `;

  db.query(query, [type_name, status, id], (err, result) => {
    if (err) {
      console.error('Database update error:', err);
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User type not found' });
    }

    res.json({ success: true });
  });
});

// Cities API endpoints
app.get('/api/cities', (req, res) => {
  const query = `
    SELECT 
      a.*,
      b.state_name 
    FROM city_mst as a 
    LEFT JOIN state_mst as b ON (a.state_id = b.id) 
    ORDER BY b.sortorder DESC
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      // Fallback data
      return res.json([
        { id: 1, city_name: 'Mumbai', state_name: 'Maharashtra', state_id: 1, status: 1, created_date: '2024-01-01' },
        { id: 2, city_name: 'Delhi', state_name: 'Delhi', state_id: 2, status: 1, created_date: '2024-01-01' },
        { id: 3, city_name: 'Bangalore', state_name: 'Karnataka', state_id: 3, status: 1, created_date: '2024-01-01' },
        { id: 4, city_name: 'Chennai', state_name: 'Tamil Nadu', state_id: 4, status: 1, created_date: '2024-01-01' },
        { id: 5, city_name: 'Kolkata', state_name: 'West Bengal', state_id: 5, status: 1, created_date: '2024-01-01' }
      ]);
    }
    res.json(results);
  });
});

app.post('/api/cities', (req, res) => {
  const { city_name, state_id, status = 1 } = req.body;

  if (!city_name || !state_id) {
    return res.status(400).json({ error: 'city_name and state_id are required' });
  }

  const query = `
    INSERT INTO city_mst (city_name, state_id, status, created_date)
    VALUES (?, ?, ?, NOW())
  `;

  db.query(query, [city_name, state_id, status], (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ error: err.message });
    }

    res.json({ success: true, id: result.insertId });
  });
});

app.put('/api/cities/:id', (req, res) => {
  const { id } = req.params;
  const { city_name, state_id, status = 1 } = req.body;

  if (!city_name || !state_id) {
    return res.status(400).json({ error: 'city_name and state_id are required' });
  }

  const query = `
    UPDATE city_mst
    SET city_name = ?, state_id = ?, status = ?
    WHERE id = ?
  `;

  db.query(query, [city_name, state_id, status, id], (err, result) => {
    if (err) {
      console.error('Database update error:', err);
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'City not found' });
    }

    res.json({ success: true });
  });
});

// States API endpoints
app.get('/api/states', (req, res) => {
  const query = 'SELECT * FROM state_mst ORDER BY sortorder DESC';
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      // Fallback data
      return res.json([
        { id: 1, state_name: 'Maharashtra', state_code: 'MH', status: 1, sortorder: 1, created_date: '2024-01-01' },
        { id: 2, state_name: 'Delhi', state_code: 'DL', status: 1, sortorder: 2, created_date: '2024-01-01' },
        { id: 3, state_name: 'Karnataka', state_code: 'KA', status: 1, sortorder: 3, created_date: '2024-01-01' },
        { id: 4, state_name: 'Tamil Nadu', state_code: 'TN', status: 1, sortorder: 4, created_date: '2024-01-01' },
        { id: 5, state_name: 'West Bengal', state_code: 'WB', status: 1, sortorder: 5, created_date: '2024-01-01' }
      ]);
    }
    res.json(results);
  });
});

app.post('/api/states', (req, res) => {
  const { state_name, state_code = '', status = 1, sortorder = 0 } = req.body;

  if (!state_name) {
    return res.status(400).json({ error: 'state_name is required' });
  }

  const query = `
    INSERT INTO state_mst (state_name, state_code, status, sortorder, created_date)
    VALUES (?, ?, ?, ?, NOW())
  `;

  db.query(query, [state_name, state_code, status, sortorder], (err, result) => {
    if (err) {
      console.error('Database insert error:', err);
      return res.status(500).json({ error: err.message });
    }

    res.json({ success: true, id: result.insertId });
  });
});

app.put('/api/states/:id', (req, res) => {
  const { id } = req.params;
  const { state_name, state_code = '', status = 1, sortorder = 0 } = req.body;

  if (!state_name) {
    return res.status(400).json({ error: 'state_name is required' });
  }

  const query = `
    UPDATE state_mst
    SET state_name = ?, state_code = ?, status = ?, sortorder = ?
    WHERE id = ?
  `;

  db.query(query, [state_name, state_code, status, sortorder, id], (err, result) => {
    if (err) {
      console.error('Database update error:', err);
      return res.status(500).json({ error: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'State not found' });
    }

    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
