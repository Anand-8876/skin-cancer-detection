# Skin Cancer Detection using Deep CNN

A web app that classifies a photo of a skin lesion into one of 7 types with a convolutional neural network, and keeps each user's test history so results can be shared with a doctor.

> **Not a medical device.** This is a learning project. Its predictions are not a diagnosis; see a dermatologist about any skin concern.

## How it works

```
frontend/ (React + Vite + Tailwind)  -->  backend/ (Express + MongoDB, :8080)  -->  flask-backend/ (Flask + Keras, :5000)
   sign up, log in, take a test,           users, JWT cookie auth, image upload,       loads my_skin_disease_pred_model.h5,
   view and share results                  test history, shareable result links        POST /predict -> class + probability
```

- **Frontend:** sign up / log in, upload a photo ("take a test"), see results and history, and share a results link.
- **Express backend:** stores users and results in MongoDB, authenticates with a JWT in a cookie, saves uploads with multer, and forwards each image to the Flask service.
- **Flask model service:** a Keras CNN (64×64 input) that predicts one of 7 classes from the HAM10000 categories: melanocytic nevi, melanoma, benign keratosis-like lesions, basal cell carcinoma, actinic keratoses, vascular lesions and dermatofibroma.

## Run locally

You need Node.js, Python 3.10, and MongoDB running on `localhost:27017`.

```bash
# 1. Model service (port 5000)
cd flask-backend
pip install flask tensorflow opencv-python numpy
python main.py

# 2. API (port 8080)
cd backend
npm install
npm start

# 3. Frontend
cd frontend
npm install
npm run dev
```

### Environment variables (backend)

| Variable | Default | Purpose |
|---|---|---|
| `JWT_SECRET` | an insecure dev key | Signs login tokens. **Set this in production.** |
| `MONGODB_URI` | `mongodb://localhost:27017/skin-cancer-detection` | Database |
| `FLASK_PREDICT_URL` | `http://localhost:5000/predict` | Model service endpoint |
| `PORT` | `8080` | API port |

## Stack

React, Vite, Tailwind CSS, Axios · Node.js, Express, MongoDB (Mongoose), JWT, multer · Python, Flask, TensorFlow/Keras, OpenCV
