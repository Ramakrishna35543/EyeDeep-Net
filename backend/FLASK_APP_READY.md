# ✅ Flask Application - READY TO RUN!

## 📁 Project Structure

Your Flask application is now complete in the root directory:

```
EyeDeep-Net a multi-class diagnosis of retinal diseases using deep neural network/
├── app.py                    ✅ Flask application
├── templates/
│   └── index.html           ✅ Main HTML template
├── static/
│   ├── style.css            ✅ Stylesheet
│   └── script.js            ✅ JavaScript
├── model/
│   ├── extension_weights.hdf5
│   ├── adam_weights.hdf5
│   └── sgd_weights.hdf5
└── requirements.txt
```

## 🚀 Quick Start

1. **Open terminal in the project root directory**

2. **Run the application:**
   ```bash
   python app.py
   ```

3. **Open your browser:**
   ```
   http://localhost:5000
   ```

## ✨ Features

- ✅ Modern, beautiful UI with gradient design
- ✅ 4-class disease prediction (DR, MH, Normal, ODC)
- ✅ Automatic model loading from multiple locations
- ✅ Image upload with drag & drop
- ✅ Real-time probability visualization
- ✅ Confidence scores and detailed analysis
- ✅ Downloadable diagnosis reports
- ✅ Fully responsive design

## 🔧 Model Loading

The app automatically tries to load your model from:
1. `dr_model.h5` (root directory)
2. `model/extension_weights.hdf5`
3. `model/adam_weights.hdf5`
4. `model/sgd_weights.hdf5`

If you have `.hdf5` weights files, the app will automatically create the model architecture and load the weights!

## 📝 Requirements

Make sure you have installed:
- Flask
- TensorFlow/Keras
- Pillow
- NumPy

Install with:
```bash
pip install Flask Pillow Werkzeug tensorflow keras numpy
```

## 🎉 Everything is Ready!

Your Flask web application is complete and ready to use!



