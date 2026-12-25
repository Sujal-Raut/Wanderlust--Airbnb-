# Wanderlust – Airbnb-Inspired Listing Platform

A full-stack web application inspired by Airbnb that allows users to explore property listings, create and manage their own listings, upload images, and share reviews.

🔗 **Live Demo:** [Wanderlust](https://wanderlust-cnel.onrender.com/listings)

## 📌 About the Project

Wanderlust is a full-stack web application developed to provide a platform for discovering and managing property listings. The application follows the Model-View-Controller (MVC) architecture and provides user authentication, authorization, database management, image uploads, and location-based mapping.

This project helped me gain hands-on experience in backend development, RESTful APIs, database relationships, authentication, and third-party service integration.

## ✨ Features

- **User Authentication:** User registration and login using Passport.js Local Strategy.
- **Session Management:** Persistent user sessions using Express Session and Connect-Mongo.
- **Property Listings:** Create, view, update, and delete property listings.
- **Review Management:** Users can create and manage reviews.
- **Authorization:** Owner-based access control for listing modifications and protected review actions.
- **Database Relationships:** MongoDB document references for users, listings, and reviews.
- **Input Validation:** Server-side validation using Joi.
- **Image Uploads:** Integrated Multer and Cloudinary for image uploads and cloud storage.
- **Location Mapping:** Integrated Mapbox Geocoding to convert location names into geographical coordinates.
- **Error Handling:** Centralized error handling and flash messages.
- **Reusable Layouts:** EJS templates and EJS-Mate for reusable page layouts.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, Bootstrap, EJS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose, MongoDB Atlas |
| Authentication | Passport.js, Express Session, Connect-Mongo |
| Validation | Joi |
| Image Uploads | Multer, Cloudinary |
| Maps & Geocoding | Mapbox |
| Architecture | MVC, RESTful APIs |
| Deployment | Render |
| Version Control | Git, GitHub |

## 🏗️ Application Architecture

The application follows the Model-View-Controller (MVC) architecture:

- **Model:** Manages application data and database operations using Mongoose.
- **View:** Renders dynamic user interfaces using EJS templates.
- **Controller:** Handles application logic, requests, and responses through Express routes.

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/Sujal-Raut/Wanderlust--Airbnb-.git
```

### 2. Navigate to the project directory

```bash
cd Wanderlust--Airbnb-
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and configure the required credentials.

Example configuration (use the exact variable names expected by your application):

```env
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
MAP_TOKEN=your_mapbox_token

CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Never commit your `.env` file or expose private API credentials.

### 5. Start the application

```bash
node app.js
```

If your project uses a different start script, use the command configured in `package.json`.

Open your browser and visit:

```text
http://localhost:8080
```

## 🔐 Security and Validation

- Authentication implemented using Passport.js.
- Authorization middleware protects restricted operations.
- Joi validates incoming user data.
- Express Session and Connect-Mongo manage persistent sessions.
- Environment variables are used for sensitive configuration.

## 🚀 Deployment

The application is deployed on Render, with MongoDB Atlas used for cloud database hosting.

**Live Application:**  
https://wanderlust-cnel.onrender.com/listings

## 📚 Key Learnings

Through this project, I gained practical experience in:

- Developing full-stack web applications.
- Building RESTful routes and implementing CRUD operations.
- Implementing authentication and authorization.
- Designing MongoDB schemas and document relationships.
- Integrating third-party services such as Cloudinary and Mapbox.
- Implementing server-side validation and error handling.
- Deploying web applications using Render and MongoDB Atlas.

## 👨‍💻 Developer

**Sujal Raut**

- GitHub: [Sujal-Raut](https://github.com/Sujal-Raut)
- LinkedIn: [LinkedIn Profile](https://www.linkedin.com/in/sujal-raut-4676792b9/)

---

⭐ If you find this project interesting, feel free to explore the repository!
