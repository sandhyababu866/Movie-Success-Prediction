import pandas as pd
from sklearn.linear_model import LogisticRegression
import pickle

# Sample data (your ML dataset)
data = {
    "budget": [50, 100, 150, 200, 80, 120],
    "marketing": [20, 40, 60, 80, 30, 50],
    "success": [0, 1, 1, 1, 0, 1]
}

df = pd.DataFrame(data)

X = df[["budget", "marketing"]]
y = df["success"]

# Train model
model = LogisticRegression()
model.fit(X, y)

# Save model → THIS CREATES model.pkl
with open("model.pkl", "wb") as f:
    pickle.dump(model, f)

print("✅ model.pkl created successfully")