# Startup Success Prediction Using Machine Learning

A supervised machine learning classification project that predicts whether a startup reaches a successful exit (`acquired` or `ipo`) or shuts down (`closed`) based on historical funding, founding year, industry category, and geographic data.

## Overview

This project builds an end-to-end preprocessing, training, and evaluation pipeline in Python and Scikit-learn using the Crunchbase Startup Investments dataset (`big_startup_secsees_dataset.csv`). Three classification models—**Random Forest**, **Logistic Regression**, and **Decision Tree**—are trained and benchmarked on an 80/20 stratified split (`random_state=42`).

## Dataset

- **Raw Records**: `66,368` startups across `14` columns (`0` duplicate rows)
- **Status Breakdown**: `53,034` operating (excluded as outcome is pending), `6,238` closed, `5,549` acquired, `1,547` IPO
- **Filtered Classification Dataset**: `13,334` known-outcome startups
  - `Success (1)` — `acquired` / `ipo`: `7,096` (`53.2%`)
  - `Failure (0)` — `closed`: `6,238` (`46.8%`)
- **Train / Test Split**: `10,667` training / `2,667` testing (`80/20` stratified)

## Features & Preprocessing

- **Numeric Features**: `funding_total_usd`, `funding_rounds`, `founded_year` — imputed with `median` and scaled with `StandardScaler`
- **Categorical Features**: `main_category` (`507` unique), `country_code` (`85` unique) — imputed with `most_frequent` and encoded with `OneHotEncoder(handle_unknown="ignore")`
- **Pipeline**: Implemented via `ColumnTransformer` and `Pipeline` to prevent data leakage between training and test sets

## Model Performance

| Model | Accuracy | Precision | Recall | F1-Score | ROC-AUC |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Random Forest** | **75.40%** | **76.59%** | **77.45%** | **77.01%** | **0.8319** |
| Logistic Regression | 73.27% | 75.14% | 74.35% | 74.74% | 0.8089 |
| Decision Tree | 72.37% | 73.36% | 75.48% | 74.40% | 0.7996 |

**Best Model**: `RandomForestClassifier(n_estimators=150, max_depth=16, min_samples_leaf=3, class_weight="balanced_subsample")`, with `funding_total_usd` and `funding_rounds` ranking as the top predictive features.

## Tech Stack

- **Language**: Python
- **Libraries**: `pandas`, `numpy`, `scikit-learn`, `matplotlib`, `seaborn`, `joblib`
- **Environment**: Google Colab

## Author

**Priyansh Kochar**  
B.Tech Computer Science & Engineering, Manav Rachna University
