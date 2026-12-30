
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
from collections import Counter
from random import Random
from time import perf_counter

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score


# ============================================================
# APPLICATION
# ============================================================

app = FastAPI(title="DECOY MIND Cyber Deception Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ============================================================
# GLOBAL DATA
# ============================================================

events = []

decoys = {
    "reconnaissance": "Network Map Decoy",
    "credential_discovery": "Fake Credentials Vault",
    "database_targeting": "Honeypot Database",
    "file_discovery": "Confidential File Decoy"
}

MODEL_NAME = "Random Forest Classifier"

STATIC_DECOY = "Network Map Decoy"

FEATURE_NAMES = [
    "ports_probed",
    "auth_failures",
    "db_queries",
    "files_enumerated",
    "bytes_requested",
    "session_seconds"
]


# ============================================================
# SYNTHETIC BEHAVIOURAL PROFILES
# ============================================================
# The ranges intentionally overlap.
# This creates ambiguous behavioural patterns and makes
# classification less artificially perfect.
#
# These are synthetic research scenarios, not real attack data.
# ============================================================

INTENT_PROFILES = {

    "reconnaissance": {
        "ports_probed": (12, 100),
        "auth_failures": (0, 12),
        "db_queries": (0, 14),
        "files_enumerated": (0, 18),
        "bytes_requested": (500, 18000),
        "session_seconds": (10, 180)
    },

    "credential_discovery": {
        "ports_probed": (1, 40),
        "auth_failures": (4, 28),
        "db_queries": (0, 12),
        "files_enumerated": (0, 15),
        "bytes_requested": (100, 12000),
        "session_seconds": (15, 240)
    },

    "database_targeting": {
        "ports_probed": (1, 35),
        "auth_failures": (0, 12),
        "db_queries": (5, 40),
        "files_enumerated": (0, 18),
        "bytes_requested": (5000, 45000),
        "session_seconds": (20, 300)
    },

    "file_discovery": {
        "ports_probed": (1, 35),
        "auth_failures": (0, 12),
        "db_queries": (0, 16),
        "files_enumerated": (5, 45),
        "bytes_requested": (2000, 40000),
        "session_seconds": (15, 280)
    }
}


# ============================================================
# FEATURE GENERATION
# ============================================================

def generate_features(intent, rng):

    profile = INTENT_PROFILES[intent]

    return {
        feature: rng.randint(*profile[feature])
        for feature in FEATURE_NAMES
    }


# ============================================================
# MACHINE LEARNING MODEL TRAINING
# ============================================================

def train_model():

    rng = Random(42)

    training_features = []
    training_labels = []

    samples_per_intent = 250

    for intent in INTENT_PROFILES:

        for _ in range(samples_per_intent):

            sample = generate_features(intent, rng)

            training_features.append([
                sample[feature]
                for feature in FEATURE_NAMES
            ])

            training_labels.append(intent)

    # Split synthetic dataset into training and testing portions.
    X_train, X_test, y_train, y_test = train_test_split(
        training_features,
        training_labels,
        test_size=0.20,
        random_state=42,
        stratify=training_labels
    )

    # A less complex model helps avoid overly confident
    # predictions on every synthetic observation.
    classifier = RandomForestClassifier(
        n_estimators=120,
        max_depth=7,
        min_samples_split=8,
        min_samples_leaf=5,
        max_features="sqrt",
        random_state=42,
        class_weight="balanced"
    )

    classifier.fit(X_train, y_train)

    predictions = classifier.predict(X_test)

    test_accuracy = accuracy_score(
        y_test,
        predictions
    )

    return (
        classifier,
        len(training_features),
        test_accuracy
    )


model, training_samples, synthetic_test_accuracy = train_model()


# ============================================================
# ACTIVITY IDENTIFICATION
# ============================================================

def identify_activity(features):

    activity_scores = {
        "network_scan": features["ports_probed"] / 100,
        "credential_search": features["auth_failures"] / 28,
        "database_access": features["db_queries"] / 40,
        "file_enumeration": features["files_enumerated"] / 45
    }

    return max(
        activity_scores,
        key=activity_scores.get
    )


# ============================================================
# INTENT PREDICTION
# ============================================================

def predict_intent(features):

    values = [[
        features[feature]
        for feature in FEATURE_NAMES
    ]]

    prediction = model.predict(values)[0]

    probabilities = model.predict_proba(values)[0]

    confidence = max(probabilities)

    return (
        prediction,
        round(float(confidence) * 100, 2)
    )


# ============================================================
# STATIC VS ADAPTIVE COMPARISON
# ============================================================

def get_comparison():

    total = len(events)

    if total == 0:

        return {
            "total_simulations": 0,

            "static_strategy": {
                "strategy": "Fixed Decoy Strategy",
                "decoy": STATIC_DECOY,
                "relevant_selections": 0,
                "relevance_percentage": 0
            },

            "adaptive_strategy": {
                "strategy": "AI-Based Adaptive Strategy",
                "relevant_selections": 0,
                "relevance_percentage": 0,
                "average_decision_latency_ms": 0
            },

            "adaptive_advantage_percentage_points": 0,

            "evaluation_note": (
                "Run intrusion simulations to generate comparison data."
            )
        }

    static_correct = sum(
        1 for event in events
        if event["static_relevant"]
    )

    adaptive_correct = sum(
        1 for event in events
        if event["adaptive_relevant"]
    )

    average_latency = sum(
        event["decision_latency_ms"]
        for event in events
    ) / total

    static_percentage = round(
        (static_correct / total) * 100, 2
    )

    adaptive_percentage = round(
        (adaptive_correct / total) * 100, 2
    )

    return {

        "total_simulations": total,

        "static_strategy": {
            "strategy": "Fixed Decoy Strategy",
            "decoy": STATIC_DECOY,
            "relevant_selections": static_correct,
            "relevance_percentage": static_percentage
        },

        "adaptive_strategy": {
            "strategy": "AI-Based Adaptive Strategy",
            "relevant_selections": adaptive_correct,
            "relevance_percentage": adaptive_percentage,
            "average_decision_latency_ms": round(
                average_latency, 4
            )
        },

        "adaptive_advantage_percentage_points": round(
            adaptive_percentage - static_percentage, 2
        ),

        "evaluation_note": (
            "Comparison uses synthetic simulation scenarios. "
            "Static relevance is measured against the fixed decoy. "
            "Adaptive relevance is measured against the simulated "
            "ground-truth intent. These are controlled simulation "
            "metrics, not real-world security performance."
        )
    }


# ============================================================
# HOME
# ============================================================

@app.get("/")
def home():

    return {
        "project": "DECOY MIND",
        "engine": "AI Cyber Deception Engine",
        "status": "online",
        "machine_learning": MODEL_NAME
    }


# ============================================================
# SYSTEM STATUS
# ============================================================

@app.get("/api/status")
def status():

    return {

        "status": "OPERATIONAL",

        "events": len(events),

        "active_decoys": len(set(
            event["decoy"] for event in events
        )),

        "model": MODEL_NAME,

        "model_status": "TRAINED",

        "training_samples": training_samples,

        "synthetic_test_accuracy": round(
            synthetic_test_accuracy * 100, 2
        )
    }


# ============================================================
# SIMULATE INTRUSION
# ============================================================

@app.post("/api/simulate")
def simulate_intrusion():

    # Create a fresh random generator for this simulation.
    rng = Random()

    # Select a controlled synthetic scenario.
    scenario = rng.choice(
        list(INTENT_PROFILES.keys())
    )

    # Generate behavioural observations.
    features = generate_features(
        scenario,
        rng
    )

    # Measure the model decision process.
    start_time = perf_counter()

    predicted_intent, confidence = predict_intent(
        features
    )

    # Adaptive strategy chooses a decoy using the prediction.
    adaptive_decoy = decoys[predicted_intent]

    decision_latency = (
        perf_counter() - start_time
    ) * 1000

    # Static strategy always chooses the same decoy.
    static_decoy = STATIC_DECOY

    # Evaluate both strategies against the known
    # synthetic scenario label.
    static_relevant = (
        static_decoy == decoys[scenario]
    )

    adaptive_relevant = (
        adaptive_decoy == decoys[scenario]
    )

    activity = identify_activity(features)

    event = {

        "id": len(events) + 1,

        "timestamp": datetime.now().isoformat(),

        "activity": activity,

        "intent": predicted_intent,

        "predicted_intent": predicted_intent,

        "ground_truth_intent": scenario,

        "confidence": confidence,

        "model": MODEL_NAME,

        "behavioural_features": features,

        "decoy": adaptive_decoy,

        "adaptive_decoy": adaptive_decoy,

        "static_decoy": static_decoy,

        "static_relevant": static_relevant,

        "adaptive_relevant": adaptive_relevant,

        "decision_latency_ms": round(
            decision_latency, 4
        ),

        "status": "DECOY ACTIVATED",

        "source": "SIMULATED INTRUDER"
    }

    events.insert(0, event)

    return event


# ============================================================
# EVENT HISTORY
# ============================================================

@app.get("/api/events")
def get_events():

    return events


# ============================================================
# STATIC VS ADAPTIVE COMPARISON API
# ============================================================

@app.get("/api/comparison")
def comparison():

    return get_comparison()


# ============================================================
# DIGITAL FORENSIC INVESTIGATION REPORT
# ============================================================

@app.get("/api/report")
def generate_report():

    intent_counts = Counter(
        event["intent"] for event in events
    )

    decoy_counts = Counter(
        event["decoy"] for event in events
    )

    average_confidence = (
        sum(event["confidence"] for event in events)
        / len(events)
        if events else 0
    )

    report = {

        "report_title": (
            "DECOY MIND - Digital Forensic Investigation Report"
        ),

        "report_id": (
            f"DM-{datetime.now().strftime('%Y%m%d%H%M%S')}"
        ),

        "generated_at": datetime.now().isoformat(),

        "system": "DECOY MIND Cyber Deception Platform",

        "investigation_type": "Controlled Intrusion Simulation",

        "machine_learning": {

            "model": MODEL_NAME,

            "model_status": "TRAINED",

            "training_samples": training_samples,

            "training_data": "Synthetic simulation data",

            "synthetic_test_accuracy": round(
                synthetic_test_accuracy * 100, 2
            ),

            "average_prediction_confidence": round(
                average_confidence, 2
            )
        },

        "total_events": len(events),

        "unique_intents": len(intent_counts),

        "unique_decoys_triggered": len(decoy_counts),

        "intent_analysis": dict(intent_counts),

        "decoy_analysis": dict(decoy_counts),

        "deception_strategy_comparison": get_comparison(),

        "investigation_summary": (
            f"The system recorded {len(events)} simulated "
            "intrusion events. A Random Forest classifier "
            "analysed generated behavioural features and "
            "predicted the corresponding intent. Adaptive "
            "decoy selection was based on the predicted intent. "
            "A fixed-decoy baseline was also evaluated against "
            "the same synthetic simulation scenarios. "
            "All evaluation results are based on synthetic "
            "simulation data."
        ),

        "event_timeline": events
    }

    return report

