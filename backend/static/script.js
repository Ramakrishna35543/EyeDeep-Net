// DOM Elements
const uploadForm = document.getElementById('uploadForm');
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeImageBtn = document.getElementById('removeImage');
const predictBtn = document.getElementById('predictBtn');
const uploadSection = document.getElementById('uploadSection');
const loadingSection = document.getElementById('loadingSection');
const resultsSection = document.getElementById('resultsSection');
const closeResultsBtn = document.getElementById('closeResults');
const analyzeAnotherBtn = document.getElementById('analyzeAnother');
const downloadReportBtn = document.getElementById('downloadReport');

// Disease information
const diseaseInfo = {
    'DR': {
        name: 'Diabetic Retinopathy',
        description: 'A diabetes complication that affects eyes',
        color: '#ef4444'
    },
    'MH': {
        name: 'Macular Hole',
        description: 'A small break in the macula',
        color: '#f59e0b'
    },
    'Normal': {
        name: 'Normal Eye',
        description: 'No signs of retinal disease detected',
        color: '#22c55e'
    },
    'ODC': {
        name: 'Optic Disc Cupping',
        description: 'Enlargement of the optic disc cup',
        color: '#8b5cf6'
    }
};

// File input change handler
imageInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
});

// Remove image handler
removeImageBtn.addEventListener('click', function() {
    imageInput.value = '';
    imagePreview.style.display = 'none';
});

// Form submission handler
uploadForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const file = imageInput.files[0];
    if (!file) {
        alert('Please select an image first');
        return;
    }

    // Show loading, hide upload and results
    uploadSection.style.display = 'none';
    resultsSection.style.display = 'none';
    loadingSection.style.display = 'block';

    // Create FormData
    const formData = new FormData();
    formData.append('image', file);

    try {
        const response = await fetch('/predict', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            throw new Error('Prediction failed');
        }

        const data = await response.json();
        
        // Hide loading, show results
        loadingSection.style.display = 'none';
        displayResults(data);
        
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred while processing your image. Please try again.');
        loadingSection.style.display = 'none';
        uploadSection.style.display = 'block';
    }
});

// Display results
function displayResults(data) {
    // Set result image
    document.getElementById('resultImage').src = '/' + data.img_path;
    
    // Set prediction
    const predictionValue = document.getElementById('predictionValue');
    predictionValue.textContent = diseaseInfo[data.prediction].name;
    predictionValue.className = `badge-value disease-${data.prediction.toLowerCase()}`;
    
    // Set confidence
    const confidenceValue = document.getElementById('confidenceValue');
    confidenceValue.textContent = data.confidence + '%';
    
    const confidenceFill = document.getElementById('confidenceFill');
    confidenceFill.style.width = data.confidence + '%';
    
    // Display probabilities
    const probabilitiesGrid = document.getElementById('probabilitiesGrid');
    probabilitiesGrid.innerHTML = '';
    
    // Sort probabilities by value
    const sortedProbs = Object.entries(data.probabilities)
        .sort((a, b) => b[1] - a[1]);
    
    sortedProbs.forEach(([label, value]) => {
        const item = document.createElement('div');
        item.className = `probability-item ${label === data.prediction ? 'active' : ''}`;
        
        const percentage = (value * 100).toFixed(2);
        
        item.innerHTML = `
            <div class="probability-label">${diseaseInfo[label].name}</div>
            <div class="probability-value">${percentage}%</div>
            <div class="probability-bar">
                <div class="probability-fill" style="width: ${percentage}%"></div>
            </div>
        `;
        
        probabilitiesGrid.appendChild(item);
        
        // Animate probability bars
        setTimeout(() => {
            const fill = item.querySelector('.probability-fill');
            fill.style.width = percentage + '%';
        }, 100);
    });
    
    // Show results section
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Close results handler
closeResultsBtn.addEventListener('click', function() {
    resultsSection.style.display = 'none';
    uploadSection.style.display = 'block';
    resetForm();
});

// Analyze another handler
analyzeAnotherBtn.addEventListener('click', function() {
    resultsSection.style.display = 'none';
    uploadSection.style.display = 'block';
    resetForm();
    uploadSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// Download report handler
downloadReportBtn.addEventListener('click', function() {
    // Create a simple text report
    const predictionValue = document.getElementById('predictionValue').textContent;
    const confidenceValue = document.getElementById('confidenceValue').textContent;
    
    const report = `
EyeDeep-Net Diagnosis Report
============================

Date: ${new Date().toLocaleString()}
Predicted Condition: ${predictionValue}
Confidence Level: ${confidenceValue}

This report is generated by EyeDeep-Net AI system.
Please consult a medical professional for clinical diagnosis.

---
Generated by EyeDeep-Net
    `.trim();
    
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `eyedeep-net-report-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Reset form
function resetForm() {
    imageInput.value = '';
    imagePreview.style.display = 'none';
    uploadForm.reset();
}

// Drag and drop functionality
const uploadCard = document.querySelector('.upload-card');

uploadCard.addEventListener('dragover', function(e) {
    e.preventDefault();
    uploadCard.style.background = '#f8fafc';
});

uploadCard.addEventListener('dragleave', function(e) {
    e.preventDefault();
    uploadCard.style.background = '';
});

uploadCard.addEventListener('drop', function(e) {
    e.preventDefault();
    uploadCard.style.background = '';
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith('image/')) {
            imageInput.files = files;
            const event = new Event('change', { bubbles: true });
            imageInput.dispatchEvent(event);
        } else {
            alert('Please drop an image file');
        }
    }
});



