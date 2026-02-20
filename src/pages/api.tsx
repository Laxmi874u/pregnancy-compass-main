const API_BASE_URL = 'http://localhost:5000/api';

export const brainTumorApi = {
  // Health check
  healthCheck: async () => {
    const response = await fetch(`${API_BASE_URL}/brain-tumor/health`);
    return response.json();
  },

  // Predict with image
  predict: async (imageFile: File, patientData: any) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    
    Object.entries(patientData).forEach(([key, value]) => {
      formData.append(key, value as string);
    });

    const response = await fetch(`${API_BASE_URL}/brain-tumor/predict`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Prediction failed');
    }

    return response.json();
  },

  // Analyze symptoms only
  analyzeSymptoms: async (patientData: any) => {
    const response = await fetch(`${API_BASE_URL}/brain-tumor/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patientData),
    });
    return response.json();
  },
};