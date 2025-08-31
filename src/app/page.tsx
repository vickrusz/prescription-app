'use client';

import { useState, useEffect } from 'react';

interface Prescription {
  id: string;
  patientName: string;
  dateOfBirth: string;
  address: string;
  phoneNumber: string;
  medication: string;
  strength: string;
  dosageForm: string;
  quantity: string;
  directions: string;
  refillsRemaining: number;
  prescribedDate: string;
  lastFilledDate: string;
  doctorName: string;
  doctorLicense: string;
}

interface ApiResponse {
  success: boolean;
  data?: Prescription | Prescription[];
  message?: string;
  count?: number;
}

export default function Home() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [formData, setFormData] = useState({
    patientName: '',
    dateOfBirth: '',
    address: '',
    phoneNumber: '',
    medication: '',
    strength: '',
    dosageForm: 'Tablet',
    quantity: '',
    directions: '',
    refillsRemaining: 0,
    doctorName: '',
    doctorLicense: ''
  });

  const API_BASE_URL = 'http://localhost:3001';

  const fetchPrescriptions = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/prescriptions`);
      const data: ApiResponse = await response.json();
      
      if (data.success && Array.isArray(data.data)) {
        setPrescriptions(data.data);
      } else {
        setError('Failed to load prescriptions');
      }
    } catch (err) {
      setError('Unable to connect to server. Make sure the backend is running on port 3001.');
    } finally {
      setLoading(false);
    }
  };

  const addPrescription = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/prescriptions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data: ApiResponse = await response.json();
      
      if (data.success) {
        await fetchPrescriptions();
        setFormData({
          patientName: '',
          dateOfBirth: '',
          address: '',
          phoneNumber: '',
          medication: '',
          strength: '',
          dosageForm: 'Tablet',
          quantity: '',
          directions: '',
          refillsRemaining: 0,
          doctorName: '',
          doctorLicense: ''
        });
        setShowForm(false);
      } else {
        setError(data.message || 'Failed to add prescription');
      }
    } catch (err) {
      setError('Failed to add prescription');
    }
  };

  const refillPrescription = async (id: string) => {
    try {
      const response = await fetch(`${API_BASE_URL}/prescriptions/${id}/refill`, {
        method: 'PUT',
      });

      const data: ApiResponse = await response.json();
      
      if (data.success) {
        await fetchPrescriptions();
      } else {
        setError(data.message || 'Failed to refill prescription');
      }
    } catch (err) {
      setError('Failed to refill prescription');
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 to-teal-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading prescriptions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 to-teal-100">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Medical Prescription System</h1>
          <p className="text-gray-600">Manage and track prescription medications</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex">
              <div className="text-red-800">
                <p className="font-medium">Error</p>
                <p className="text-sm">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="ml-auto text-red-600 hover:text-red-800"
              >
                ×
              </button>
            </div>
          </div>
        )}

        <div className="text-center mb-8">
          <button
            onClick={() => setShowForm(true)}
            className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Create New Prescription
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {prescriptions.map((prescription) => (
            <div 
              key={prescription.id} 
              className="bg-white rounded-lg shadow-lg p-6 border border-gray-200 cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => setSelectedPrescription(prescription)}
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  {prescription.patientName}
                </h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  prescription.refillsRemaining > 0 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {prescription.refillsRemaining} refills
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Medication:</strong> {prescription.medication} {prescription.strength}</p>
                <p><strong>Quantity:</strong> {prescription.quantity}</p>
                <p><strong>Doctor:</strong> {prescription.doctorName}</p>
                <p><strong>Prescribed:</strong> {new Date(prescription.prescribedDate).toLocaleDateString()}</p>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  refillPrescription(prescription.id);
                }}
                disabled={prescription.refillsRemaining === 0}
                className={`w-full mt-4 py-2 px-4 rounded-lg transition-colors ${
                  prescription.refillsRemaining > 0
                    ? 'bg-teal-600 hover:bg-teal-700 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {prescription.refillsRemaining > 0 ? 'Refill Prescription' : 'No Refills Available'}
              </button>
            </div>
          ))}
        </div>

        {prescriptions.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No prescriptions found</p>
            <p className="text-gray-400 mt-2">Create your first prescription to get started</p>
          </div>
        )}
      </div>

      {/* Add Prescription Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Medical Prescription Form</h2>
              <button
                onClick={() => setShowForm(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={addPrescription} className="space-y-6">
              {/* Patient Information Section */}
              <div className="bg-teal-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-teal-800 mb-4">Patient Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Patient Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.patientName}
                      onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({...formData, address: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>
                </div>
              </div>

              {/* Prescription Information Section */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-800 mb-4">Prescription Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Medication Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.medication}
                      onChange={(e) => setFormData({...formData, medication: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Strength *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., 10mg, 500mg"
                      value={formData.strength}
                      onChange={(e) => setFormData({...formData, strength: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Dosage Form *
                    </label>
                    <select
                      required
                      value={formData.dosageForm}
                      onChange={(e) => setFormData({...formData, dosageForm: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Tablet">Tablet</option>
                      <option value="Capsule">Capsule</option>
                      <option value="Liquid">Liquid</option>
                      <option value="Injection">Injection</option>
                      <option value="Cream">Cream</option>
                      <option value="Ointment">Ointment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., 30 tablets, 100ml"
                      value={formData.quantity}
                      onChange={(e) => setFormData({...formData, quantity: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Directions for Use *
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="e.g., Take 1 tablet twice daily with food"
                      value={formData.directions}
                      onChange={(e) => setFormData({...formData, directions: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Number of Refills
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="12"
                      value={formData.refillsRemaining}
                      onChange={(e) => setFormData({...formData, refillsRemaining: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Doctor Information Section */}
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-4">Prescribing Doctor</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Doctor Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.doctorName}
                      onChange={(e) => setFormData({...formData, doctorName: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Medical License Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.doctorLicense}
                      onChange={(e) => setFormData({...formData, doctorLicense: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors font-medium"
                >
                  Create Prescription
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Prescription Details Modal */}
      {selectedPrescription && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-3xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Prescription Details</h2>
              <button
                onClick={() => setSelectedPrescription(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              {/* Patient Information */}
              <div className="bg-teal-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-teal-800 mb-4">Patient Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Name</p>
                    <p className="text-gray-900">{selectedPrescription.patientName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Date of Birth</p>
                    <p className="text-gray-900">{new Date(selectedPrescription.dateOfBirth).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Address</p>
                    <p className="text-gray-900">{selectedPrescription.address || 'Not provided'}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Phone</p>
                    <p className="text-gray-900">{selectedPrescription.phoneNumber || 'Not provided'}</p>
                  </div>
                </div>
              </div>

              {/* Prescription Information */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-800 mb-4">Prescription Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Medication</p>
                    <p className="text-gray-900">{selectedPrescription.medication}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Strength</p>
                    <p className="text-gray-900">{selectedPrescription.strength}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Form</p>
                    <p className="text-gray-900">{selectedPrescription.dosageForm}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Quantity</p>
                    <p className="text-gray-900">{selectedPrescription.quantity}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm font-medium text-gray-600">Directions</p>
                    <p className="text-gray-900">{selectedPrescription.directions}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Refills Remaining</p>
                    <p className={`font-semibold ${selectedPrescription.refillsRemaining > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {selectedPrescription.refillsRemaining}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">Prescribed Date</p>
                    <p className="text-gray-900">{new Date(selectedPrescription.prescribedDate).toLocaleDateString()}</p>
                  </div>
                  {selectedPrescription.lastFilledDate && (
                    <div>
                      <p className="text-sm font-medium text-gray-600">Last Filled</p>
                      <p className="text-gray-900">{new Date(selectedPrescription.lastFilledDate).toLocaleDateString()}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Doctor Information */}
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-4">Prescribing Doctor</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Doctor Name</p>
                    <p className="text-gray-900">{selectedPrescription.doctorName}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-600">License Number</p>
                    <p className="text-gray-900">{selectedPrescription.doctorLicense}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setSelectedPrescription(null)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    refillPrescription(selectedPrescription.id);
                    setSelectedPrescription(null);
                  }}
                  disabled={selectedPrescription.refillsRemaining === 0}
                  className={`flex-1 px-6 py-3 rounded-lg transition-colors font-medium ${
                    selectedPrescription.refillsRemaining > 0
                      ? 'bg-teal-600 hover:bg-teal-700 text-white'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {selectedPrescription.refillsRemaining > 0 ? 'Process Refill' : 'No Refills Available'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
