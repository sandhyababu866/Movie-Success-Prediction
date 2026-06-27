import sys
import pickle
import os

budget = float(sys.argv[1])
marketing = float(sys.argv[2])

model_path = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "ml-model", "model.pkl")
)

with open(model_path, "rb") as f:
    model = pickle.load(f)

prediction = model.predict([[budget, marketing]])[0]

probs = model.predict_proba([[budget, marketing]])[0]
prob = max(probs) * 100

result = "Hit" if prediction == 1 else "Flop"

print(f"{result},{round(prob,2)}")