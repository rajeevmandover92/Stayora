# 🏡 Stayora

**Stayora** is a full-stack accommodation listing platform that allows users to explore properties, discover destinations, and manage their own property listings. It provides an intuitive interface for searching and filtering accommodations across different categories.

## 🌐 Live Demo

🚀 **Explore Stayora:** [Visit Stayora](https://stayora-tdk3.onrender.com/listings)

Browse available properties, discover destinations, and explore accommodation listings.

## ✨ Features

- **User Authentication:** Secure user registration, login, and logout using Passport.js.
- **Explore Listings:** Browse accommodation listings with detailed property information.
- **Search Functionality:** Search properties by title, location, country, and description.
- **Category Filtering:** Filter properties based on categories such as Rooms, Mountains, Castles, Camping, Farms, and more.
- **Create Listings:** Authenticated users can publish their own property listings.
- **Manage Listings:** Edit and delete listings created by the user.
- **Image Uploads:** Upload and manage property images using Cloudinary.
- **Location Integration:** Mapbox geocoding to identify and display property locations.
- **Reviews:** Users can add reviews to accommodation listings.
- **Welcome Emails:** Automated welcome emails for newly registered users.
- **Flash Notifications:** Instant feedback for successful operations and errors.
- **Responsive Design:** User-friendly interface across desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Client-side functionality |
| Bootstrap 5 | Responsive UI |
| Node.js | Backend runtime |
| Express.js | Server-side framework |
| MongoDB Atlas | Database |
| Mongoose | Database modelling |
| EJS | Dynamic templating |
| EJS-Mate | Template layouts |
| Passport.js | Authentication |
| Cloudinary | Image storage |
| Mapbox | Geocoding and maps |
| Nodemailer | Email functionality |
| Joi | Data validation |


## 📂 Project Structure

```text
Stayora/
│
├── controllers/       # Application logic
├── models/            # Mongoose database models
├── routes/             # Express routes
├── views/              # EJS templates
│   ├── listings/
│   ├── users/
│   └── includes/
│
├── public/             # Static assets
│   ├── css/
│   ├── js/
│   └── images/
│
├── utils/              # Utility functions
├── middleware.js       # Custom middleware
├── cloudConfig.js      # Cloudinary configuration
├── app.js              # Main application file
├── package.json        # Project dependencies
└── .gitignore
```

## 🔐 Security & Validation

- Passport.js for user authentication.
- Protected routes for authenticated users.
- Ownership-based authorization for listing management.
- Joi validation for listing data.
- Environment variables for sensitive configuration.
- Server-side error handling and custom middleware.

## 👨‍💻 Author

**Rajeev Shravan Mandover**

- GitHub: [@rajeevmandover92](https://github.com/rajeevmandover92)
- Project Repository: [Stayora](https://github.com/rajeevmandover92/Stayora)

---

⭐ If you like this project, consider giving the repository a star!
