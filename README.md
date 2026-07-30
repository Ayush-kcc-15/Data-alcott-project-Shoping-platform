# 🛒 ShopSphere – Django E-Commerce Platform

A full-stack E-Commerce Shopping Platform built using **Python Django** and **MySQL**, featuring secure user authentication, product management, shopping cart, order processing, wishlist functionality, and online payment integration.

This project demonstrates the implementation of a modern online shopping system with a responsive user interface and scalable backend architecture following Django best practices.

---

## 🚀 Features

### 👤 User Authentication
- User Registration
- Secure Login & Logout
- Password Reset
- User Profile Management
- Change Password

### 🛍 Product Catalog
- Browse Products
- Product Categories
- Product Search
- Product Filtering
- Product Sorting
- Product Details Page
- Related Products

### ❤️ Wishlist
- Add Products to Wishlist
- Remove Wishlist Items
- Move Wishlist Items to Cart

### 🛒 Shopping Cart
- Add to Cart
- Remove Items
- Update Quantity
- Automatic Price Calculation
- Order Summary

### 💳 Checkout
- Shipping Address
- Billing Information
- Order Review
- Payment Method Selection
- Order Confirmation

### 📦 Order Management
- Order History
- Order Details
- Order Tracking
- Invoice Generation
- Order Status Updates

### 💰 Payment Integration
- Razorpay Integration
- Secure Payment Processing
- Payment Success & Failure Handling

### 🛠 Admin Dashboard
- Product Management
- Category Management
- Order Management
- User Management
- Inventory Control
- Payment Records

---

# 🏗 Tech Stack

### Backend
- Python 3.x
- Django
- Django REST Framework
- MySQL

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- AJAX

### Database
- MySQL

### Libraries
- Pillow
- Crispy Forms
- Razorpay SDK

---

# 📂 Project Structure

```
ShopSphere/
│
├── accounts/
├── products/
├── cart/
├── orders/
├── payments/
├── wishlist/
├── dashboard/
├── templates/
├── static/
├── media/
├── config/
├── requirements.txt
├── manage.py
└── README.md
```

---

# ⚙ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/yourusername/shopsphere.git
```

```bash
cd shopsphere
```

---

## 2. Create Virtual Environment

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

---

## 3. Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 4. Configure MySQL Database

Create a MySQL database.

Example:

```sql
CREATE DATABASE shopsphere;
```

Update the database settings inside:

```
settings.py
```

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'shopsphere',
        'USER': 'root',
        'PASSWORD': 'yourpassword',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

---

## 5. Run Migrations

```bash
python manage.py makemigrations
```

```bash
python manage.py migrate
```

---

## 6. Create Superuser

```bash
python manage.py createsuperuser
```

---

## 7. Run Development Server

```bash
python manage.py runserver
```

Open your browser and visit:

```
http://127.0.0.1:8000/
```

---

# 📸 Major Modules

- User Authentication
- Product Management
- Categories
- Shopping Cart
- Wishlist
- Checkout
- Payment Gateway
- Order Management
- Admin Dashboard

---

# 📊 Database Models

- User
- Category
- Product
- ProductImage
- Wishlist
- Cart
- CartItem
- Order
- OrderItem
- Payment
- Address
- Coupon
- Review

---

# 🔒 Security Features

- Django Authentication
- Password Hashing
- CSRF Protection
- SQL Injection Protection
- Session Management
- Input Validation
- Role-Based Access Control

---

# 📱 Responsive Design

The application is fully responsive and optimized for:

- Desktop
- Laptop
- Tablet
- Mobile Devices

---

# ✨ Future Enhancements

- Product Recommendation System
- AI-Based Search
- Email Notifications
- Discount Coupons
- Inventory Alerts
- Multi-Vendor Marketplace
- Analytics Dashboard
- Product Comparison
- Live Chat Support

---

# 📌 Learning Outcomes

This project demonstrates practical experience with:

- Django Framework
- MySQL Database Design
- CRUD Operations
- Authentication & Authorization
- MVC Architecture
- Payment Gateway Integration
- RESTful Design Principles
- Responsive Web Development
- Database Relationships
- Backend Development Best Practices

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to your branch
5. Open a Pull Request

---

# 📄 License

This project is developed for educational purposes as part of a Python Full Stack Development internship.

---

# 👨‍💻 Author

**Ayush Kumar**

B.Tech Computer Science & Engineering

GitHub: https://github.com/Ayush-kcc-15

LinkedIn: https://www.linkedin.com/in/ayush-kumar-07b46427b/

---

## ⭐ If you found this project useful, consider giving it a star on GitHub!
