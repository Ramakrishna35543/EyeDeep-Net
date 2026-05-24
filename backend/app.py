from flask import Flask, render_template, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image
import os
from werkzeug.utils import secure_filename
import json

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'static'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Ensure static directory exists
os.makedirs('static', exist_ok=True)

# Multi-class labels for EyeDeep-Net
labels = ["DR", "MH", "Normal", "ODC"]
disease_names = {
    "DR": "Diabetic Retinopathy",
    "MH": "Macular Hole",
    "Normal": "Normal Eye",
    "ODC": "Optic Disc Cupping"
}

# Load your model
model = None
model_paths = [
    "dr_model.h5",  # If model is in same directory
    "model/extension_weights.hdf5",  # Extension model weights
    "model/adam_weights.hdf5",  # Adam optimizer weights
    "model/sgd_weights.hdf5",  # SGD optimizer weights
]

def create_model_architecture():
    """Create the model architecture matching the notebook"""
    from keras.models import Sequential
    from keras.layers import Conv2D, MaxPool2D, Flatten, Dense, InputLayer, BatchNormalization, Dropout
    
    model = Sequential()
    model.add(InputLayer(input_shape=(32, 32, 3)))
    model.add(Conv2D(25, (5, 5), activation='relu', strides=(1, 1), padding='same'))
    model.add(MaxPool2D(pool_size=(2, 2), padding='same'))
    model.add(Conv2D(50, (5, 5), activation='relu', strides=(2, 2), padding='same'))
    model.add(MaxPool2D(pool_size=(2, 2), padding='same'))
    model.add(BatchNormalization())
    model.add(Conv2D(70, (3, 3), activation='relu', strides=(2, 2), padding='same'))
    model.add(MaxPool2D(pool_size=(2, 2), padding='valid'))
    model.add(BatchNormalization())
    model.add(Flatten())
    model.add(Dense(units=100, activation='relu'))
    model.add(Dense(units=100, activation='relu'))
    model.add(Dropout(0.25))
    model.add(Dense(units=4, activation='softmax'))  # 4 classes
    
    return model

# Try to load model
for model_path in model_paths:
    try:
        if model_path.endswith('.hdf5'):
            # For .hdf5 files, create architecture and load weights
            print(f"Attempting to load weights from: {model_path}")
            temp_model = create_model_architecture()
            temp_model.compile(loss='categorical_crossentropy', optimizer='adam', metrics=['accuracy'])
            temp_model.load_weights(model_path)
            model = temp_model
            print(f"Model loaded successfully from: {model_path}")
            break
        else:
            # Try loading full model
            model = tf.keras.models.load_model(model_path)
            print(f"Model loaded successfully from: {model_path}")
            break
    except Exception as e:
        print(f"Could not load from {model_path}: {str(e)}")
        continue

if model is None:
    print("Warning: Model file not found.")
    print("Please ensure one of the following exists:")
    print("  - dr_model.h5 (in the root directory)")
    print("  - A trained model file in the model/ directory")
    print("The app will run but predictions will not work.")

def predict_image(path):
    if model is None:
        return None, None, None
    
    img = Image.open(path)
    # Resize to 32x32 as per the notebook model architecture
    img = img.resize((32, 32))
    img_array = np.array(img)
    
    # Ensure 3 channels (RGB)
    if len(img_array.shape) == 2:  # Grayscale
        img_array = np.stack([img_array] * 3, axis=-1)
    elif img_array.shape[2] == 4:  # RGBA
        img_array = img_array[:, :, :3]
    
    # Normalize to [0, 1]
    img_array = img_array.astype('float32') / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    
    prediction = model.predict(img_array, verbose=0)
    predicted_class_idx = np.argmax(prediction[0])
    confidence = float(prediction[0][predicted_class_idx])
    
    # Get all class probabilities
    probabilities = {}
    for i, label in enumerate(labels):
        probabilities[label] = float(prediction[0][i])
    
    return labels[predicted_class_idx], probabilities, confidence

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    if 'image' not in request.files:
        return jsonify({"error": "No image file provided"}), 400
    
    file = request.files["image"]
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
    
    if file:
        filename = secure_filename(file.filename)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)
        
        result, probabilities, confidence = predict_image(file_path)
        
        if result is None:
            return jsonify({"error": "Model not loaded"}), 500
        
        return jsonify({
            "prediction": result,
            "disease_name": disease_names[result],
            "confidence": round(confidence * 100, 2),
            "probabilities": probabilities,
            "img_path": file_path
        })

if __name__ == "__main__":
    app.run(debug=True, host='0.0.0.0', port=5000)



