const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage for prescriptions
let prescriptions = [
  {
    id: uuidv4(),
    patientName: "John Doe",
    dateOfBirth: "1985-03-15",
    address: "123 Main St, Anytown, ST 12345",
    phoneNumber: "(555) 123-4567",
    medication: "Lisinopril",
    strength: "10mg",
    dosageForm: "Tablet",
    quantity: "30",
    directions: "Take 1 tablet by mouth once daily",
    refillsRemaining: 3,
    prescribedDate: "2024-01-15T00:00:00.000Z",
    lastFilledDate: "2024-01-15T00:00:00.000Z",
    doctorName: "Dr. Sarah Wilson",
    doctorLicense: "MD123456"
  },
  {
    id: uuidv4(),
    patientName: "Jane Smith",
    dateOfBirth: "1978-07-22",
    address: "456 Oak Ave, Somewhere, ST 67890",
    phoneNumber: "(555) 987-6543",
    medication: "Metformin",
    strength: "500mg",
    dosageForm: "Tablet",
    quantity: "60",
    directions: "Take 1 tablet by mouth twice daily with meals",
    refillsRemaining: 2,
    prescribedDate: "2024-02-01T00:00:00.000Z",
    lastFilledDate: "2024-02-01T00:00:00.000Z",
    doctorName: "Dr. Michael Chen",
    doctorLicense: "MD789012"
  },
  {
    id: uuidv4(),
    patientName: "Bob Johnson",
    dateOfBirth: "1965-11-08",
    address: "789 Pine Rd, Elsewhere, ST 54321",
    phoneNumber: "(555) 456-7890",
    medication: "Atorvastatin",
    strength: "20mg",
    dosageForm: "Tablet",
    quantity: "30",
    directions: "Take 1 tablet by mouth once daily at bedtime",
    refillsRemaining: 0,
    prescribedDate: "2024-01-20T00:00:00.000Z",
    lastFilledDate: "2024-01-20T00:00:00.000Z",
    doctorName: "Dr. Emily Rodriguez",
    doctorLicense: "MD345678"
  }
];

// GET /prescriptions - returns a list of prescriptions
app.get('/prescriptions', (req, res) => {
  try {
    res.json({
      success: true,
      data: prescriptions,
      count: prescriptions.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve prescriptions',
      error: error.message
    });
  }
});

// POST /prescriptions - allows adding a new prescription
app.post('/prescriptions', (req, res) => {
  try {
    const { 
      patientName, 
      dateOfBirth, 
      address, 
      phoneNumber, 
      medication, 
      strength, 
      dosageForm, 
      quantity, 
      directions, 
      refillsRemaining, 
      doctorName, 
      doctorLicense 
    } = req.body;

    // Validation
    if (!patientName || !medication || !strength || !quantity || !directions || refillsRemaining === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: patientName, medication, strength, quantity, directions, and refillsRemaining are required'
      });
    }

    if (typeof refillsRemaining !== 'number' || refillsRemaining < 0) {
      return res.status(400).json({
        success: false,
        message: 'refillsRemaining must be a non-negative number'
      });
    }

    const newPrescription = {
      id: uuidv4(),
      patientName: patientName.trim(),
      dateOfBirth: dateOfBirth || '',
      address: address || '',
      phoneNumber: phoneNumber || '',
      medication: medication.trim(),
      strength: strength.trim(),
      dosageForm: dosageForm || 'Tablet',
      quantity: quantity.trim(),
      directions: directions.trim(),
      refillsRemaining: parseInt(refillsRemaining),
      prescribedDate: new Date().toISOString(),
      lastFilledDate: new Date().toISOString(),
      doctorName: doctorName || '',
      doctorLicense: doctorLicense || ''
    };

    prescriptions.push(newPrescription);

    res.status(201).json({
      success: true,
      message: 'Prescription created successfully',
      data: newPrescription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create prescription',
      error: error.message
    });
  }
});

// PUT /prescriptions/:id/refill - simulates refilling a prescription
app.put('/prescriptions/:id/refill', (req, res) => {
  try {
    const { id } = req.params;
    
    const prescriptionIndex = prescriptions.findIndex(p => p.id === id);
    
    if (prescriptionIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Prescription not found'
      });
    }

    const prescription = prescriptions[prescriptionIndex];

    if (prescription.refillsRemaining <= 0) {
      return res.status(400).json({
        success: false,
        message: 'No refills remaining for this prescription'
      });
    }

    // Update prescription
    prescription.refillsRemaining -= 1;
    prescription.lastFilledDate = new Date().toISOString();

    res.json({
      success: true,
      message: 'Prescription refilled successfully',
      data: prescription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to refill prescription',
      error: error.message
    });
  }
});

// DELETE /prescriptions/:id - delete a prescription
app.delete('/prescriptions/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    // Find prescription index
    const prescriptionIndex = prescriptions.findIndex(p => p.id === id);
    
    if (prescriptionIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Prescription not found'
      });
    }
    
    // Remove prescription from array
    const deletedPrescription = prescriptions.splice(prescriptionIndex, 1)[0];
    
    res.json({
      success: true,
      message: 'Prescription deleted successfully',
      data: deletedPrescription
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete prescription',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Prescription Management API is running',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Prescription Management API running on port ${PORT}`);
  console.log(`📋 Health check: http://localhost:${PORT}/health`);
  console.log(`💊 Prescriptions: http://localhost:${PORT}/prescriptions`);
});

module.exports = app;
