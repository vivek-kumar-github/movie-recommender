# 🎬 MovieRecommender

<div align="center">

**An intelligent movie recommendation system powered by machine learning**

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js)](https://nodejs.org/)
[![Python](https://img.shields.io/badge/Python-ML-3776AB?logo=python)](https://www.python.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.17-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

</div>

---

## 📖 Overview

MovieRecommender is a full-stack web application that provides personalized movie recommendations using advanced machine learning techniques. The system analyzes movie content, genres, keywords, and descriptions to suggest similar films based on user preferences.

### ✨ Key Features

- 🎯 **Intelligent Recommendations** - Get personalized movie suggestions based on content similarity
- 🔍 **Smart Search** - Find movies and discover similar titles instantly
- 🎨 **Modern UI** - Beautiful gradient design with glassmorphism effects
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- 🎭 **Movie Details** - View comprehensive information about recommended movies
- ⚡ **Fast Performance** - Optimized with caching and efficient algorithms
- 🖼️ **Poster Integration** - Automatic movie poster fetching from TMDB API

---

## 🛠️ Tech Stack

### Frontend
- **React 19.2.0** - Modern UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS 4.1.17** - Utility-first CSS framework
- **Custom CSS** - Glassmorphism and gradient animations

### Backend
- **Node.js** - Runtime environment
- **Express 5.1.0** - Web framework
- **Cosine Similarity** - Similarity calculation algorithm
- **Custom NPY Loader** - Load NumPy arrays in Node.js

### Machine Learning
- **Python** - ML pipeline
- **scikit-learn** - Machine learning library
- **TF-IDF Vectorization** - Text feature extraction
- **TruncatedSVD** - Dimensionality reduction
- **K-Nearest Neighbors** - Recommendation algorithm
- **Pandas** - Data manipulation

### APIs & Services
- **TMDB API** - Movie poster and metadata

---

## 📁 Project Structure

```
MovieYappa/
│
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── App.jsx          # Main application component
│   │   ├── App.css          # Styling and animations
│   │   ├── index.css        # Global styles
│   │   └── main.jsx         # Application entry point
│   ├── public/              # Static assets
│   ├── package.json         # Frontend dependencies
│   └── vite.config.js       # Vite configuration
│
├── backend/                  # Node.js backend server
│   ├── server.js            # Express server and API routes
│   └── package.json         # Backend dependencies
│
├── python/                   # Machine learning pipeline
│   ├── data_prep.py         # Data preprocessing
│   ├── features_and_model.py # Feature extraction and model training
│   ├── export_model.py      # Model export utilities
│   ├── query.py             # Query interface
│   ├── visualize.py         # Data visualization
│   ├── movies.json          # Processed movie dataset
│   ├── movies_index.csv     # Movie index file
│   ├── movies_content.csv   # Movie content data
│   ├── *.joblib             # Trained ML models
│   └── X_reduced.npy        # Reduced feature matrix
│
└── README.md                # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**
- **Python** (v3.8 or higher)
- **TMDB API Key** ([Get one here](https://www.themoviedb.org/settings/api))

### Installation

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd MovieYappa
```

#### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
TMDB_API_KEY=your_tmdb_api_key_here
```

#### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

#### 4. Python ML Setup (Optional - if training models)

```bash
cd ../python
pip install pandas scikit-learn numpy joblib
```

---

## 💻 Usage

### Running the Application

#### Start the Backend Server

```bash
cd backend
npm start
```

The backend will run on `http://localhost:5000`

#### Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173` (or another port if 5173 is busy)

### Using the Application

1. **Search for a Movie**: Enter a movie title in the search bar
2. **Get Recommendations**: Click "Search" to receive personalized recommendations
3. **View Details**: Click "View Details" on any movie card to see more information
4. **Explore**: Browse through recommended movies and discover new favorites!

---

## 🔌 API Documentation

### Endpoint: `GET /recommend`

Get movie recommendations based on a movie title.

#### Request Parameters

| Parameter | Type   | Required | Description           |
|-----------|--------|----------|-----------------------|
| `title`   | string | Yes      | Movie title to search |

#### Example Request

```bash
GET http://localhost:5000/recommend?title=The%20Dark%20Knight
```

#### Example Response

```json
{
  "query": "The Dark Knight",
  "results": [
    {
      "id": 155,
      "title": "The Dark Knight Rises",
      "description": "Eight years after the Joker's reign of chaos...",
      "poster_url": "https://image.tmdb.org/t/p/w500/..."
    },
    ...
  ]
}
```

#### Response Codes

- `200` - Success
- `400` - Missing title parameter
- `404` - Movie not found

---

## 🧠 How It Works

### Machine Learning Pipeline

1. **Data Preprocessing** (`data_prep.py`)
   - Loads TMDB movie datasets
   - Extracts genres, keywords, cast, and crew information
   - Combines text features into a content string

2. **Feature Extraction** (`features_and_model.py`)
   - Applies TF-IDF vectorization to movie content
   - Reduces dimensionality using TruncatedSVD
   - Trains K-Nearest Neighbors model with cosine similarity

3. **Recommendation Engine** (`server.js`)
   - Loads pre-trained models and embeddings
   - Finds the input movie in the dataset
   - Calculates cosine similarity with all movies
   - Returns top 5 most similar movies

### Algorithm Details

- **TF-IDF Vectorization**: Converts movie descriptions into numerical vectors
- **Dimensionality Reduction**: Reduces feature space from thousands to 50 dimensions
- **Cosine Similarity**: Measures similarity between movie vectors
- **K-Nearest Neighbors**: Finds the most similar movies efficiently

---

## 🎨 Features Showcase

### Modern UI Design
- **Gradient Backgrounds** - Animated multi-color gradients
- **Glassmorphism** - Frosted glass effect on cards and inputs
- **Smooth Animations** - Fade-in, slide-up, and hover effects
- **Responsive Grid** - Adaptive layout for all screen sizes

### User Experience
- **Loading States** - Skeleton screens and spinners
- **Empty States** - Helpful messages when no results found
- **Error Handling** - Graceful error messages
- **Keyboard Support** - Enter key to search

---

## 📊 Dataset

The project uses the **TMDB 5000 Movies Dataset**, which includes:
- Movie titles and descriptions
- Genres and keywords
- Cast and crew information
- Release dates and ratings

---

## 🔧 Development

### Building for Production

```bash
# Frontend
cd frontend
npm run build

# The build output will be in frontend/dist/
```

### Code Style

The project uses ESLint for code quality. Run linting with:

```bash
cd frontend
npm run lint
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- **TMDB** - For providing movie data and poster images
- **scikit-learn** - For machine learning tools
- **React Team** - For the amazing React framework
- **Tailwind CSS** - For the utility-first CSS framework

---

## 📧 Contact

For questions or suggestions, please open an issue on GitHub.

---

<div align="center">

**Made with ❤️ using React, Node.js, and Python**

⭐ Star this repo if you find it helpful!

</div>

