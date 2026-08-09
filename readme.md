# 🍴 Foodie - Food Ordering Website

Foodie is a full-stack food ordering web application where users can
browse food items, create an account, login, add food to cart, and place
orders.

## 🚀 Features

- User Registration / Sign Up
- User Login / Logout
- Food Menu
- Food Search
- Category Filtering
- Add to Cart
- Update Cart Quantity
- Remove Items from Cart
- Checkout
- Place Orders
- Order History
- MongoDB Database
- Responsive Design

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js

### Database
- MongoDB Atlas
- Mongoose

### Authentication
- bcrypt
- JWT

## 📁 Project Structure

Foodie/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   ├── main.js
│   └── images/
│
├── backend/
│   ├── server.js
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── middleware/
│
├── .env
├── .gitignore
├── package.json
└── README.md

## ⚙️ Installation

Clone the project:

git clone YOUR_GITHUB_REPOSITORY_URL

Go to the project folder:

cd "Foodie website"

Install dependencies:

npm install

## 🔐 Environment Variables

Create a `.env` file in the root directory.

Example:

MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key

Do not upload `.env` to GitHub.

## ▶️ Run the Project

Start the development server:

npm run dev

The application will run at:

http://localhost:5000

## 🌱 Seed Food Data

To import food data into MongoDB:

npm run seed

## 🔑 Authentication Flow

1. User creates an account.
2. User information is stored in MongoDB.
3. Password is securely hashed using bcrypt.
4. User logs in using registered email and password.
5. Authentication token is generated.
6. User can access cart and checkout features.

## 🛒 Order Flow

Browse Food
↓
Add to Cart
↓
Checkout
↓
Enter Delivery Details
↓
Place Order
↓
Order Saved in MongoDB

## 🗄️ Database Collections

### Users
Stores registered user information.

### Foods
Stores food item information.

### Orders
Stores customer orders and order status.

## 📌 API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

### Foods

GET /api/foods

### Orders

POST /api/orders

GET /api/orders/my-orders

## 🔒 Security

- Passwords are hashed using bcrypt.
- MongoDB credentials are stored in `.env`.
- `.env` is excluded using `.gitignore`.
- Protected routes require authentication.
- User input is validated.

## 👨‍💻 Author

Adarsh Kamate

## 📄 License

This project is created for educational and project purposes.