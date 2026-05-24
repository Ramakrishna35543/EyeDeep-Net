# DeepDiabetic - Eye Disease Identification System

**DeepDiabetic** is a diagnostic platform for identifying and grading Diabetic Retinopathy using Deep Neural Networks.

## 🚀 Project Overview
This project uses a full-stack approach:
*   **Model**: CNN (Convolutional Neural Network) built with **TensorFlow** and **Keras**.
*   **Backend**: **Python Flask** server handling image pre-processing and inference.
*   **Frontend**: **React** with Tailwind CSS for a professional medical interface.

## 🛠️ Technology Stack
*   **Python 3.9+**: Core logic.
*   **Flask / Flask-CORS**: API connectivity.
*   **TensorFlow / Keras**: Deep Learning model implementation.
*   **PIL (Pillow)**: Medical image handling.

## 📋 Running the Project

### 1. Setup Python Backend
Navigate to the project directory and install dependencies:
```bash
pip install -r requirements.txt
```

Start the Flask server:
```bash
python app.py
```
*The server will run on `http://localhost:5000`.*

### 2. Setup Frontend
Install Node dependencies:
```bash
npm install
```

Run the web application:
```bash
npm start
```

## 🏗️ System Architecture
1.  **Image Capture**: User uploads a retinal fundus image via the web interface.
2.  **API Call**: Frontend sends the image as a Base64 string to the Flask `/predict` endpoint.
3.  **Processing**: Python decodes the image, resizes it to 224x224, and normalizes pixel values.
4.  **Inference**: The TensorFlow model performs feature extraction via CNN layers.
5.  **Result**: The server returns the severity grade (0-4) and a detailed clinical report.

---
**Author**: CH Ramakrishna
**Status**: MCA Project Demo (HOD Order Implementation)