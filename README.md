# AI-Chatbot_for_Customer_Support

AI Chatbot for Customer Support

An intelligent AI-based customer support chatbot built using Python, Flask, and TensorFlow.
This chatbot uses Natural Language Processing (NLP) and Machine Learning to understand user queries, predict their intent, and provide automated responses — improving customer engagement and support efficiency.

🚀 Features

 AI-powered intent recognition

 Real-time chat interface using Flask & JavaScript

 Machine Learning model built with TensorFlow/Keras

 Customizable intents and responses (via intents.json)

 Web-based chatbot with auto-launch browser feature

 Easy to train and update using your own data

🧩 Tech Stack
Component	Technology
Frontend	HTML, CSS, JavaScript
Backend	Flask (Python)
Machine Learning	TensorFlow / Keras
NLP Processing	NLTK, WordNet Lemmatizer
Data Storage	JSON
Others	Pickle for model serialization, NumPy

🧠 Workflow Overview

Dataset:
The chatbot reads data from data/intents.json containing user input patterns, intents, and responses.

Model Training (train.py):

Tokenizes and lemmatizes text data using NLTK

Builds and trains a neural network using Keras Sequential API

Saves trained model and supporting files (chatbot_model.h5, words.pkl, classes.pkl)

Chatbot Application (AI-chatbot.py):

Loads the trained model and preprocesses new user input

Predicts the intent and generates a relevant response

Renders a simple web chat interface to interact in real time

⚙️ Installation & Setup
1️⃣ Clone the repository
git clone https://github.com/your-username/AI-Chatbot-for-Customer-Support.git
cd AI-Chatbot-for-Customer-Support

2️⃣ Install dependencies
pip install -r requirements.txt

3️⃣ Train the model
python train.py

4️⃣ Run the chatbot
python AI-chatbot.py


The chatbot will automatically open in your browser at:
👉 http://127.0.0.1:5000

📁 Project Structure
AI-Chatbot-for-Customer-Support/
│
├── data/
│   └── intents.json          # Chatbot intents dataset
├── models/
│   ├── chatbot_model.h5      # Trained model
│   ├── words.pkl             # Saved vocabulary
│   └── classes.pkl           # Saved intent classes
├── static/                   # CSS & JS files
├── templates/
│   └── index.html            # Chat UI
├── train.py                  # Model training script
├── AI-chatbot.py             # Flask web app
└── requirements.txt          # Dependencies list

📸 Example Interaction

User: Hello
Bot: Hi there! How can I help you today?

User: What are your working hours?
Bot: Our support is available 24/7 to assist you!

 Future Enhancements

 Voice-based conversation

 Multi-language support

 Integration with live customer service agents

 Chat analytics dashboard

👩‍💻 Author

Usha D D
🎓 BCA Fresher | AI & Full Stack Developer Enthusiast
🔗 [GitHub](https://github.com/ushadd)
 • [LinkedIn](https://www.linkedin.com/in/usha-d-d-261a46363)
