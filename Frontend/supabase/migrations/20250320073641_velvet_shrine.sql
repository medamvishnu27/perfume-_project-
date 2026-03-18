/*
  # Add Products Data

  1. New Products
    - Add 30 perfume products across different categories
    - Each product has:
      - Name
      - Description
      - Short description
      - Price
      - Images
      - Sizes
      - Category
      - Status (regular/new/sale)
      - Discount price (for sale items)

  2. Categories
    - Floral
    - Woody
    - Oriental
    - Fresh
*/

-- Insert regular products
INSERT INTO products (name, description, short_description, price, images, sizes, category, status) VALUES
('Rose Garden', 'A luxurious blend of Bulgarian rose, peony, and jasmine creates an enchanting floral masterpiece that captures the essence of a blooming garden at dawn.', 'Elegant rose and peony blend', 129.99, ARRAY['https://images.unsplash.com/photo-1588405748880-515d2dcf0862', 'https://images.unsplash.com/photo-1557170334-a9632e77c6e4'], ARRAY['30ml', '50ml', '100ml'], 'floral', 'regular'),
('Cedar & Sage', 'Deep woody notes of cedar combined with fresh sage and a hint of amber create a sophisticated and grounding fragrance perfect for any occasion.', 'Sophisticated woody fragrance', 149.99, ARRAY['https://images.unsplash.com/photo-1594035910387-fea47794261f', 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6f'], ARRAY['50ml', '100ml'], 'woody', 'regular'),
('Midnight Oud', 'An intoxicating oriental fragrance featuring rare oud wood, vanilla, and spices that create a mysterious and alluring scent perfect for evening wear.', 'Mysterious oriental blend', 199.99, ARRAY['https://images.unsplash.com/photo-1615093826418-b2c92f60c9ac', 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63'], ARRAY['50ml', '100ml'], 'oriental', 'regular'),
('Ocean Breeze', 'A fresh and invigorating scent combining marine notes with citrus and light musk, evoking memories of a peaceful day by the sea.', 'Fresh marine fragrance', 89.99, ARRAY['https://images.unsplash.com/photo-1595425275120-5f10c93dff75', 'https://images.unsplash.com/photo-1594035910387-fea47794261f'], ARRAY['30ml', '50ml', '100ml'], 'fresh', 'regular'),
('Vanilla Dreams', 'A warm and comforting blend of Madagascar vanilla, tonka bean, and soft musk creates an irresistible sweet fragrance.', 'Sweet vanilla comfort', 119.99, ARRAY['https://images.unsplash.com/photo-1615093826418-b2c92f60c9ac', 'https://images.unsplash.com/photo-1594035910387-fea47794261f'], ARRAY['50ml', '100ml'], 'oriental', 'regular');

-- Insert new arrivals
INSERT INTO products (name, description, short_description, price, images, sizes, category, status) VALUES
('Golden Iris', 'A modern interpretation of iris combined with golden amber and precious woods, creating an elegant and sophisticated scent.', 'Modern iris elegance', 159.99, ARRAY['https://images.unsplash.com/photo-1541643600914-78b084683601', 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6f'], ARRAY['50ml', '100ml'], 'floral', 'new'),
('Velvet Woods', 'An intense woody fragrance featuring rare sandalwood, vetiver, and cedar, perfect for those who appreciate deep, natural scents.', 'Intense woody blend', 179.99, ARRAY['https://images.unsplash.com/photo-1615093826418-b2c92f60c9ac', 'https://images.unsplash.com/photo-1594035910387-fea47794261f'], ARRAY['50ml', '100ml'], 'woody', 'new'),
('Spice Market', 'An exotic journey through ancient spice markets with notes of cardamom, saffron, and warm amber.', 'Exotic spice journey', 189.99, ARRAY['https://images.unsplash.com/photo-1595425275120-5f10c93dff75', 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63'], ARRAY['50ml', '100ml'], 'oriental', 'new'),
('Mediterranean Citrus', 'A bright and energizing blend of Italian citrus, herbs, and sea salt that captures the essence of the Mediterranean coast.', 'Energizing citrus blend', 129.99, ARRAY['https://images.unsplash.com/photo-1594035910387-fea47794261f', 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6f'], ARRAY['30ml', '50ml', '100ml'], 'fresh', 'new'),
('Cherry Blossom Dream', 'A delicate floral arrangement of Japanese cherry blossom, white tea, and soft musks that embodies spring renewal.', 'Delicate cherry blossom', 149.99, ARRAY['https://images.unsplash.com/photo-1588405748880-515d2dcf0862', 'https://images.unsplash.com/photo-1557170334-a9632e77c6e4'], ARRAY['50ml', '100ml'], 'floral', 'new');

-- Insert sale items with discount prices
INSERT INTO products (name, description, short_description, price, discount_price, images, sizes, category, status) VALUES
('Amber Nights', 'A seductive blend of amber, vanilla, and exotic spices that creates an unforgettable oriental fragrance.', 'Seductive amber blend', 199.99, 149.99, ARRAY['https://images.unsplash.com/photo-1615093826418-b2c92f60c9ac', 'https://images.unsplash.com/photo-1594035910387-fea47794261f'], ARRAY['50ml', '100ml'], 'oriental', 'sale'),
('Wild Lavender', 'Fresh lavender combined with bergamot and white musk creates a clean and calming scent perfect for daily wear.', 'Fresh lavender calm', 129.99, 89.99, ARRAY['https://images.unsplash.com/photo-1595425275120-5f10c93dff75', 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63'], ARRAY['30ml', '50ml', '100ml'], 'fresh', 'sale'),
('Royal Jasmine', 'An opulent floral fragrance featuring night-blooming jasmine, tuberose, and precious woods.', 'Opulent jasmine luxury', 179.99, 129.99, ARRAY['https://images.unsplash.com/photo-1588405748880-515d2dcf0862', 'https://images.unsplash.com/photo-1557170334-a9632e77c6e4'], ARRAY['50ml', '100ml'], 'floral', 'sale'),
('Dark Leather', 'A sophisticated combination of leather, tobacco, and vanilla creates a bold and masculine fragrance.', 'Bold leather essence', 169.99, 119.99, ARRAY['https://images.unsplash.com/photo-1594035910387-fea47794261f', 'https://images.unsplash.com/photo-1595425970377-c9703cf48b6f'], ARRAY['50ml', '100ml'], 'woody', 'sale'),
('Citrus Splash', 'An energizing blend of Italian lemon, lime, and fresh mint perfect for hot summer days.', 'Energizing citrus mix', 99.99, 69.99, ARRAY['https://images.unsplash.com/photo-1595425275120-5f10c93dff75', 'https://images.unsplash.com/photo-1619994403073-2cec844b8e63'], ARRAY['30ml', '50ml', '100ml'], 'fresh', 'sale');