const API_BASE_URL = 'http://localhost:5000/api';

export const uploadPDF = async (file) => {
  const formData = new FormData();
  formData.append('pdf', file);

  try {
    const response = await fetch(`${API_BASE_URL}/upload`, {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to upload PDF');
    }

    return data;
  } catch (error) {
    console.error('Error uploading PDF:', error);
    throw error;
  }
};

export const generateAllContent = async (text, difficulty = 'medium') => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-all`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, difficulty }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to generate content');
    }

    return data;
  } catch (error) {
    console.error('Error generating content:', error);
    throw error;
  }
};

export const generateSummary = async (text) => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-summary`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to generate summary');
    }

    return data;
  } catch (error) {
    console.error('Error generating summary:', error);
    throw error;
  }
};

export const generateNotes = async (text) => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to generate notes');
    }

    return data;
  } catch (error) {
    console.error('Error generating notes:', error);
    throw error;
  }
};

export const generateQuiz = async (text, difficulty = 'medium') => {
  try {
    const response = await fetch(`${API_BASE_URL}/generate-quiz`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, difficulty }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Failed to generate quiz');
    }

    return data;
  } catch (error) {
    console.error('Error generating quiz:', error);
    throw error;
  }
};

export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error checking health:', error);
    throw error;
  }
};
