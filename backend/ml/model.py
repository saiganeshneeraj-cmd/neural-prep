#!/usr/bin/env python3
"""
NeuralPrep ML Model
Reads from study_planner_dataset.csv, trains LinearRegression,
and returns predictions as JSON array to stdout.
Usage: python3 model.py '<json_input>'
"""

import sys
import json
import os
import numpy as np

def train_model():
    """Train model from CSV dataset or use fallback."""
    try:
        import pandas as pd
        from sklearn.linear_model import LinearRegression

        dataset_path = os.path.join(os.path.dirname(__file__), '../../dataset/study_planner_dataset.csv')
        if not os.path.exists(dataset_path):
            raise FileNotFoundError(f"Dataset not found: {dataset_path}")

        df = pd.read_csv(dataset_path)
        X = df[["Mid_Scaled", "Daily_Scaled"]].values
        y = df["Semester_100"].values
        model = LinearRegression().fit(X, y)
        return model

    except ImportError:
        return None
    except Exception as e:
        sys.stderr.write(f"Model training error: {e}\n")
        return None

def simple_predict(mid_scaled, daily_scaled, multiplier, max_mark):
    """Simple fallback prediction without sklearn."""
    avg = (mid_scaled * 0.6 + daily_scaled * 0.4)
    predicted = (avg / 100) * max_mark * multiplier
    return int(min(round(predicted), max_mark))

def main():
    if len(sys.argv) < 2:
        sys.stderr.write("Usage: python3 model.py '<json>'\n")
        sys.exit(1)

    try:
        data = json.loads(sys.argv[1])
    except json.JSONDecodeError as e:
        sys.stderr.write(f"JSON parse error: {e}\n")
        sys.exit(1)

    exam_mode = data.get('examMode', 'semester')
    diff_level = data.get('diffLevel', 'normal')
    subjects = data.get('subjects', [])

    if not subjects:
        sys.stderr.write("No subjects provided\n")
        sys.exit(1)

    max_mark = 30 if exam_mode == 'mid' else 100

    # Difficulty multiplier
    multiplier_map = {'easy': 0.75, 'normal': 1.0, 'brutal': 1.15}
    multiplier = multiplier_map.get(diff_level, 1.0)

    # Try sklearn model
    model = train_model()

    predictions = []
    for sub in subjects:
        written = int(sub.get('written', 18))
        assign = int(sub.get('assign', 4))
        attend = int(sub.get('attend', 7))

        daily_score = assign + attend
        daily_perc = (daily_score / 15) * 100

        if exam_mode == 'mid':
            mid_perc = daily_perc
        else:
            mid_total = min(written + assign, 30)
            mid_perc = (mid_total / 30) * 100

        if model is not None:
            try:
                features = np.array([[mid_perc, daily_perc]])
                raw_pred = float(model.predict(features)[0])
                predicted = int(min(round((raw_pred * multiplier / 100) * max_mark), max_mark))
                predicted = max(0, predicted)
            except Exception:
                predicted = simple_predict(mid_perc, daily_perc, multiplier, max_mark)
        else:
            predicted = simple_predict(mid_perc, daily_perc, multiplier, max_mark)

        predictions.append(predicted)

    print(json.dumps(predictions))

if __name__ == '__main__':
    main()
