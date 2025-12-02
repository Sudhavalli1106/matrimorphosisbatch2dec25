use food_ordering_app;
CREATE TABLE food_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50),
  price DECIMAL(6,2),
  description TEXT,
  image_url VARCHAR(255)
);
INSERT INTO food_items (name, category, price, description, image_url) VALUES
('Margherita Pizza', 'Pizza', 8.99, 'Classic margherita pizza with mozzarella and basil', 'https://example.com/images/margherita.jpg'),
('Chicken Biryani', 'Rice', 10.50, 'Spicy chicken biryani with raita', 'https://example.com/images/biryani.jpg'),
('Veg Burger', 'Burger', 5.25, 'Crispy veggie patty with lettuce and tomato', 'https://example.com/images/vegburger.jpg'),
('Grilled Sandwich', 'Snacks', 4.75, 'Toasted sandwich with veggies and cheese', 'https://example.com/images/sandwich.jpg'),
('Butter Naan', 'Bread', 2.50, 'Soft butter naan served hot', 'https://example.com/images/naan.jpg'),
('Paneer Tikka', 'Starter', 7.80, 'Grilled paneer cubes with spices', 'https://example.com/images/paneer.jpg'),
('Chocolate Cake', 'Dessert', 6.00, 'Moist chocolate cake with fudge topping', 'https://example.com/images/cake.jpg'),
('Cold Coffee', 'Beverages', 3.50, 'Chilled coffee with ice cream', 'https://example.com/images/coffee.jpg');
