from flask import Flask, request, jsonify
from flask_cors import CORS 
import pickle
import pandas as pd

app = Flask(__name__)
CORS(app) 
# load model
model = pickle.load(open('car_price_model.pkl', 'rb'))

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json

    input_df = pd.DataFrame([data])

    # match columns (IMPORTANT)
    for col in model.feature_names_in_:
        if col not in input_df.columns:
            input_df[col] = 0

    input_df = input_df[model.feature_names_in_]

    prediction = model.predict(input_df)[0]

    return jsonify({
        "price": round(prediction/100000, 2)  # in lakhs
    })

if __name__ == '__main__':
    app.run(debug=True)