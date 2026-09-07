const projects = [
    {
        id: "message-spam-detection",

        title: "Message Spam Detection System",

        shortDescription:
            "A web-based spam classification system that uses a BiLSTM model and NLP techniques to identify spam messages in real time.",

        technologies: [
            "Python",
            "Flask",
            "TensorFlow",
            "BiLSTM"
        ],

        detailedTechnologies: [
            { category: "Languages", items: ["Python", "HTML", "CSS (Jinja Templates)"] },
            { category: "Frameworks & Libraries", items: ["Flask", "TensorFlow", "Keras"] },
            { category: "Machine Learning & NLP", items: ["Bidirectional LSTM", "Tokenization", "Sequence Padding"] },
            { category: "Utilities", items: ["Pickle", "Regular Expressions (RegEx)"] }
        ],

        github: "https://github.com/Dhairya-Gohil/spam-detection",

        overview:
            `The Spam Detection System is a robust web-based application designed to classify user-input
            messages as either "Spam" or "Legitimate". At its core, the system utilizes a powerful Bidirectional
            Long Short-Term Memory (LSTM) neural network, trained on text data to understand context and sequence
            in natural language. Alongside the deep learning model, the application features an intelligent
            rule-based layer that adjusts predictions for trusted brands, minimizing false positives often
            associated with promotional messages.`,

        features: [
            "Real-Time Classification: Users can input text via a web interface and instantly receive predictions on whether the message is spam or legitimate.",
            "Deep Learning Accuracy: Leverages a pre-trained Bidirectional LSTM model capable of understanding complex sequential dependencies in text data.",
            "Confidence Score Display: Provides users with a normalized confidence percentage based on the model's prediction probability.",
            "Smart Brand-Aware Correction: Custom logic using regex and keyword tracking prevents highly promotional but legitimate messages from trusted brands (e.g., Amazon, Netflix, Zomato) from being misclassified as spam.",
            "Seamless Web Integration: A modular and lightweight backend powered by Flask to serve the machine learning model securely.",
        ],

        architecture: [
            "Frontend (User Interface): A responsive web interface styled with HTML, CSS, and Jinja templates, allowing users to easily input messages.",
            "Backend (Web Server): A lightweight Flask application serves as the central hub, routing user requests and handling the business logic.",
            "Data Preprocessing Layer: An NLP pipeline that uses a Pickled Tokenizer to convert the raw text user input into padded numerical sequences.",
            "Deep Learning Model: A pre-trained Bidirectional LSTM neural network built with TensorFlow/Keras that processes the sequential data and predicts the spam probability.",
            "Heuristic Correction Engine: A custom rule-based layer utilizing regex and keyword matching (brand-aware correction) that intercepts the model's raw probability to adjust confidence scores and mitigate false positives.",
        ],

        challenges: [
            "Mitigating False Positives: Highly promotional legitimate messages often look identical to spam (e.g., \"Win a reward\" from Amazon). This required developing a supplementary rule-based correction algorithm on top of the deep learning predictions.",
            "Consistent Text Preprocessing: Ensuring that user inputs via the Flask application perfectly match the tokenization and sequence padding steps (e.g., capping max length to 100) applied during model training.",
            "Handling Ambiguity: Dealing with inputs that yield mid-range probabilities (40% - 70%) required implementing custom fallback strategies to deliver realistic confidence scores.",
            "Model Deployment: Safely loading the Keras model (.keras format) and Pickled tokenizer (.pkl) into a Flask environment without overhead delays during prediction.",
        ],

        learnings: [
            "Practical Deep Learning Deployment: Gained hands-on experience in bridging the gap between training an ML model and deploying it into a functional web application.",
            "Enhancing AI with Heuristics: Learned that statistical neural networks often perform better in real-world scenarios when combined with domain-specific rules and logic (smart brand awareness).",
            "Sequence Processing Pipeline: Improved skills in Natural Language Processing (NLP) techniques such as tokenizing strings and padding sequences to fixed dimensions.",
            "User-Centric Validation: Realized the importance of providing both a classification (Spam/Legit) and a Confidence Score to give end-users better explainability for AI outcomes.",
        ],
    },
    {
        id: "medi-rx",
        title: "Medi-RX",
        shortDescription:
            "A comprehensive AI-driven medical suite featuring symptom-based disease prediction and a Retrieval-Augmented Generation (RAG) drug information assistant.",
        technologies: [
            "Python",
            "PyTorch",
            "LangChain",
            "Streamlit",
            "OpenAI GPT-4o-mini"
        ],
        detailedTechnologies: [
            { category: "Machine Learning & AI", items: ["PyTorch", "Scikit-Learn", "OpenAI GPT-4o-mini", "HuggingFace Embeddings"] },
            { category: "Data Engineering & RAG", items: ["LangChain", "ChromaDB", "PyPDF", "Pandas", "NumPy"] },
            { category: "Frontend & App Development", items: ["Streamlit", "Python"] }
        ],
        github: "https://github.com/Dhairya-Gohil/Medi-RX",
        overview:
            `Medi-RX is an advanced health-tech project split into two primary paradigms: an ML-based disease predictor and an AI-powered drug formulary assistant. The suite is aimed at exploring and creating practical, intelligent tools for healthcare workflows. The Symptom-to-Disease Predictor evaluates patient symptoms and leverages a PyTorch-trained common-first classifier to predict potential diseases. The NFI 2011 RAG System is an intelligent, document-grounded chatbot capable of accurately answering natural-language queries against the 800-page National Formulary of India 2011 handbook using Retrieval-Augmented Generation integrations.`,
        features: [
            "Symptom-to-Disease Predictor: Command-line and interactive Streamlit UI to input symptoms and reliably gauge top-K disease probabilities.",
            "Priority-Biased Classification: Integrates a \"common-disease first\" bias in training so the model predicts familiar conditions more rationally compared to highly rare diseases.",
            "AI-Powered Drug Assistant: Perform smart Q&A using RAG to consult large-scale medical records (NFI 2011) instantly.",
            "Local Embedding Infrastructure: Implements sentence-transformers/all-MiniLM-L6-v2 to vectorize PDF chunk strings entirely locally without API costs, storing them query-ready in ChromaDB.",
            "Streamlit Dashboards: Both independent components incorporate clean, user-friendly interactive Streamlit portals, negating the need for complex frontend environments."
        ],
        architecture: [
            "Disease Prediction UI: An interactive Streamlit dashboard that collects patient symptoms.",
            "Disease Prediction Engine: A custom classification model built with PyTorch and Scikit-Learn that evaluates the input data to predict potential diseases, featuring a custom heuristic bias focusing on frequent ailments.",
            "RAG Document Ingestion Pipeline: The NFI 2011 handbook (an 800-page PDF) is parsed, cleaned, and chunked using PyPDF and LangChain.",
            "RAG Local Embedding & Vector Store: The text chunks are mapped to numerical vectors using the HuggingFace all-MiniLM-L6-v2 embedding model and stored locally in ChromaDB for high-speed semantic retrieval.",
            "RAG Generative AI Core: When a query is made, ChromaDB retrieves the most relevant context, which is then passed to the OpenAI GPT-4o-mini API to synthesize a grounded, human-like response.",
            "RAG Chat Interface: A dedicated Streamlit chat interface that seamlessly routes prompts and displays responses."
        ],
        challenges: [
            "Data Refining & Validation: Cleaning and standardizing the symptom-to-disease combinations while assuring no bleeding features impacted model predictability.",
            "Model Bias Implementation: Developing custom learning heuristics so the classifier reliably favors common ailments prior to suggesting anomalies.",
            "Massive PDF Parsing: Architecting an efficient ingestion pipeline for an 800-page comprehensive medical document where chunk sizing and chunk overlaps with LangChain were tricky for maximizing LLM context relevance.",
            "Context Handling in RAG: Balancing context ingestion (Top-K parameter) while managing ChatGPT inference cost efficiency and retrieving highly deterministic pharmaceutical data."
        ],
        learnings: [
            "Retrieval-Augmented Generation (RAG): Gained exceptional practical experience building local persistent vector stores (ChromaDB) and marrying them with language models (OpenAI) to extract knowledge accurately from dense textbooks.",
            "Predictive ML Modeling: Enhanced ability to script, train, and test custom checkpoints in PyTorch, focusing on priority-oriented adjustments.",
            "Data Wrangling: Solidified Pandas usage to parse CSV structures meticulously before pipelining them to the AI models.",
            "Rapid Prototyping: Maximized the utility of Streamlit to spin up professional, model-connected UI dashboards rapidly for both generative AI and predictive ML backends."
        ],
    },
    {
        id: "sudoku",
        title: "Sudoku Web Game",
        shortDescription:
            "A modern, responsive Sudoku game with Firebase integration for user authentication and stats tracking.",
        technologies: [
            "HTML5",
            "CSS3",
            "JavaScript",
            "Firebase"
        ],
        detailedTechnologies: [
            { category: "Frontend", items: ["HTML5", "CSS3", "Vanilla JavaScript"] },
            { category: "Backend/BaaS", items: ["Firebase Authentication", "Cloud Firestore"] },
            { category: "UI & Styling", items: ["Responsive Design", "CSS Gradients", "Glassmorphism", "Font Awesome Icons"] }
        ],
        github: "https://github.com/Dhairya-Gohil/Sudoku",
        overview:
            `This project is a classic Sudoku puzzle game built as a modern, interactive web application. It features five distinct difficulty levels ranging from "Easy" to "Legend", ensuring an engaging experience for players of all skill tiers. The application is integrated with Firebase, offering secure sign-in via Email/Password and Google, as well as an anonymous Guest mode. Registered users benefit from having their game completion times and difficulty-based points securely tracked and saved in Firestore, allowing them to review their puzzle-solving statistics over time.`,
        features: [
            "Multiple Difficulty Levels: Choose from Easy, Medium, Hard, Expert, and Legend modes with dynamic sudoku generation logic.",
            "Secure Authentication: Users can log in using Google, Email/Password, or continue as a Guest using Firebase Auth.",
            "Tracking & Statistics: Cloud Firestore integration dynamically stores data like puzzle completion time, difficulty level, date, and points for registered users.",
            "Smart Game Tools: Includes a built-in game timer and custom tools permitting users to mark cells as 'Suspicious' (for review) or 'Safe' (confirmed).",
            "Responsive UI/UX: Designed using beautiful backdrop filters, blur effects, gradients, and custom animations, adapting seamlessly to both desktop and mobile devices.",
            "Real-time Validation: Limits in-grid inputs strictly to digits 1-9, preventing accidental invalid keystrokes."
        ],
        architecture: [
            "Frontend Layer: Developed using HTML5, CSS3, and Vanilla JavaScript. The interface handles dynamic grid rendering, user interaction, timer state, and styling through native DOM manipulation without heavy frameworks.",
            "Firebase Authentication: Secures the application, managing user sign-ups and logins (OAuth/Email) while protecting restricted game routes.",
            "Cloud Firestore: Acts as the NoSQL database layer to store, document, and fetch user-specific gameplay statistics—such as point accumulations and solve times.",
            "Game Engine: Custom JavaScript handles the core Sudoku logic. This logic is responsible for parsing difficulty algorithms, validating numerical bounds on the grid, and evaluating the player's real-time progression against the puzzle solution."
        ],
        challenges: [
            "Firebase State Management: Ensuring authentication persistence and correct user redirection seamlessly across different HTML pages.",
            "Data Structuring: Implementing scalable Firestore documents to securely map varying point systems and time scores based on the chosen difficulty without backend server dependencies.",
            "Responsive Board Layouts: Structuring the HTML table matrix for the Sudoku board to maintain visual integrity (borders and cell sizes) across different mobile screen widths.",
            "Game Validation Logic: Managing input extraction from the generated Sudoku grid, matching it against the solution matrix, and controlling interactive states once the game is won."
        ],
        learnings: [
            "BaaS Integration: Gained robust hands-on experience configuring and implementing Firebase Auth (including OAuth) and Cloud Firestore within a vanilla web setup.",
            "DOM Manipulation: Enhanced skills in writing dynamic, responsive JavaScript to generate puzzles, manage interval timers, and toggle UI states reflecting user actions.",
            "Modern CSS Styling: Deepened understanding of creating polished, \"glassmorphism\" style interfaces utilizing CSS features like backdrop-filter, linear-gradient, and keyframe animations.",
            "Client-side Session Handling: Learned how to correctly leverage onAuthStateChanged to guard routes and ensure unauthenticated users cannot access restricted gameplay pages."
        ],
    },
    {
        id: "kenken",
        title: "Kenken Puzzle Game",
        shortDescription:
            "A web-based implementation of the popular Kenken math and logic puzzle game.",
        technologies: [
            "HTML5",
            "CSS",
            "JavaScript",
            "Firebase"
        ],
        detailedTechnologies: [
            { category: "Frontend Development", items: ["HTML5", "CSS", "Vanilla JavaScript"] },
            { category: "Backend & Hosting", items: ["Firebase Authentication", "Firebase Hosting"] },
            { category: "Logics & Algorithms", items: ["Puzzle generation", "Rule validation"] }
        ],
        github: "https://github.com/Dhairya-Gohil/Kenken",
        overview:
            `Kenken is an arithmetic and logic puzzle game. This project brings the classic Kenken experience to the web, offering various difficulty levels ranging from Easy to Legend. Players can sign up, log in, track their puzzle-solving stats, and challenge themselves with different grid sizes and complexities. The application is built using core web technologies and integrated with Firebase.`,
        features: [
            "Multiple Difficulties: Includes Easy, Medium, Hard, Expert, and Legend levels.",
            "User Authentication: Secure Sign Up and Log In functionality.",
            "Stats Tracking: A dedicated statistics page to monitor player progress and performance.",
            "Interactive Gameplay: Dynamic grid logic validation in real-time.",
            "Cloud Hosting: Deployed and managed via Firebase."
        ],
        architecture: [
            "Frontend (Client Layer): Built entirely with plain HTML5, CSS3, and vanilla JavaScript. Contains multiple distinct views for the home screen, different game difficulties, authentication, and performance tracking.",
            "Core Game Logic: The puzzle generation, mathematical cage validation, and grid-handling algorithms are processed completely on the client side. This eliminates server latency, ensuring instantaneous feedback during gameplay.",
            "Firebase Authentication: Manages user onboarding (Sign Up) and session management (Log In) securely.",
            "Firebase Hosting: Serves the static application files directly to clients through a managed content delivery network (CDN)."
        ],
        challenges: [
            "Puzzle Generation Logic: Designing an efficient algorithm to generate and validate Kenken puzzles dynamically.",
            "Input Validation: Ensuring mathematical operations within cages are correctly evaluated based on user inputs.",
            "State Management: Maintaining user session states and synchronizing stats across different difficulty pages.",
            "Responsive Design: Creating grids that elegantly scale and interact properly on different device screens."
        ],
        learnings: [
            "Firebase Integration: Gained practical experience in integrating Firebase Authentication and Firebase Hosting into a web project.",
            "Algorithmic Logic: Enhanced problem-solving skills by translating complex game rules (Arithmetic Cages, Latin Square constraints) into JavaScript logic.",
            "DOM Manipulation: Improved proficiency in standard DOM manipulation and organizing frontend assets over multiple HTML pages.",
            "UI/UX Design: Learned the importance of a clean UI/UX for logic-based games to keep users focused on solving the puzzles."
        ],
    },
    {
        id: "movie-recommendation",
        title: "Movie Recommendation System (In Progress)",
        shortDescription:
            "A full-stack application leveraging AI to suggest movies, featuring a React frontend, Node.js backend, and a dedicated Python microservice.",
        technologies: [
            "React",
            "Node.js",
            "Express",
            "MySQL",
            "Python"
        ],
        detailedTechnologies: [
            { category: "Frontend", items: ["React", "Tailwind CSS", "Vite"] },
            { category: "Backend", items: ["Node.js", "Express", "JWT Auth", "Bcrypt"] },
            { category: "Database", items: ["MySQL"] },
            { category: "AI / Microservice", items: ["Python", "Machine Learning (Planned)"] }
        ],
        github: "https://github.com/Dhairya-Gohil/movie-recommendation",
        overview:
            `This project is currently under active development. It is envisioned as a robust movie recommendation platform utilizing a scalable architecture. The application separates concerns into three distinct layers: a responsive React-based client interface, a Node.js/Express API server handling user authentication (JWT) and MySQL database interactions, and a dedicated Python AI service destined to house the machine learning logic for personalized movie suggestions.`,
        features: [
            "Modular Architecture: Independent client, server, and AI service layers.",
            "Secure User Authentication: JWT and Bcrypt integration for safe registration and login flows.",
            "Relational Database: MySQL schemas for structured data management, including users and movie catalogs.",
            "Modern UI: A fast, responsive frontend powered by React and styled with Tailwind CSS.",
            "AI Integration (Planned): A Python-based recommendation engine to analyze and correlate user preferences."
        ],
        architecture: [
            "Client (React + Vite): Handles the user interface, styled with Tailwind CSS.",
            "Server (Node.js + Express): Acts as the main API gateway, managing user authentication and MySQL database operations.",
            "AI Service (Python): A dedicated service designed to evaluate datasets and generate movie recommendations.",
            "Database (MySQL): A structured relational database to securely store user credentials and application data."
        ],
        challenges: [
            "Project Setup: Structuring a monorepo-style architecture with distinct client, server, and AI directories.",
            "Cross-Origin Resource Sharing (CORS): Configuring secure communication between the frontend React app and the backend Node.js API.",
            "Authentication Flow: Setting up encrypted passwords and JWT persistence for seamless user sessions (Completed)."
        ],
        learnings: [
            "Full-Stack Integration: Enhancing skills in wiring up a React frontend to an Express-based REST API.",
            "Relational Data Modeling: Designing effective schemas using MySQL.",
            "Scalable Architectures: Learning the foundational principles of separating logic into multiple independent services for modular scalability."
        ],
    }
];

export default projects;