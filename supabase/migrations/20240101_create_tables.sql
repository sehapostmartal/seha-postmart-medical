-- Create users table
CREATE TABLE users (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    name TEXT,
    phone TEXT,
    is_member BOOLEAN DEFAULT false,
    member_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create categories table
CREATE TABLE categories (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    name_ar TEXT NOT NULL,
    description TEXT,
    slug TEXT UNIQUE NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('PRODUCT', 'ARTICLE')),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create products table
CREATE TABLE products (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    name_ar TEXT NOT NULL,
    description TEXT NOT NULL,
    description_ar TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image TEXT,
    images TEXT, -- JSON array
    sku TEXT,
    in_stock BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    is_bestseller BOOLEAN DEFAULT false,
    category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create articles table
CREATE TABLE articles (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    title TEXT NOT NULL,
    title_ar TEXT NOT NULL,
    content TEXT NOT NULL,
    content_ar TEXT NOT NULL,
    excerpt TEXT,
    excerpt_ar TEXT,
    image TEXT,
    slug TEXT UNIQUE NOT NULL,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    is_featured BOOLEAN DEFAULT false,
    is_popular BOOLEAN DEFAULT false,
    views INTEGER DEFAULT 0,
    meta_title TEXT,
    meta_description TEXT,
    meta_keywords TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create consultations table
CREATE TABLE consultations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    age INTEGER,
    gender TEXT,
    health_description TEXT NOT NULL,
    ai_recommendation TEXT,
    status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'COMPLETED', 'CANCELLED')),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE orders (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    order_number TEXT UNIQUE NOT NULL,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED')),
    total DECIMAL(10,2) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create order_items table
CREATE TABLE order_items (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create testimonials table
CREATE TABLE testimonials (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    location TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    content TEXT NOT NULL,
    date DATE,
    verified BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_categories_slug ON categories(slug);
CREATE INDEX idx_categories_type ON categories(type);
CREATE INDEX idx_products_category_id ON products(category_id);
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_articles_slug ON articles(slug);
CREATE INDEX idx_articles_category_id ON articles(category_id);
CREATE INDEX idx_articles_featured ON articles(is_featured);
CREATE INDEX idx_articles_popular ON articles(is_popular);
CREATE INDEX idx_consultations_status ON consultations(status);
CREATE INDEX idx_consultations_user_id ON consultations(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
CREATE INDEX idx_testimonials_verified ON testimonials(verified);

-- Create updated_at function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON articles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_consultations_updated_at BEFORE UPDATE ON consultations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- Users table policies
CREATE POLICY "Users can view own data" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert own data" ON users FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own data" ON users FOR UPDATE USING (auth.uid() = id);

-- Public tables policies (read-only for public)
CREATE POLICY "Public can view categories" ON categories FOR SELECT USING (true);
CREATE POLICY "Public can view products" ON products FOR SELECT USING (true);
CREATE POLICY "Public can view articles" ON articles FOR SELECT USING (true);
CREATE POLICY "Public can view testimonials" ON testimonials FOR SELECT USING (true);

-- Authenticated users can create consultations and orders
CREATE POLICY "Authenticated users can create consultations" ON consultations FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can create orders" ON orders FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can create order items" ON order_items FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Users can view their own consultations and orders
CREATE POLICY "Users can view own consultations" ON consultations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own orders" ON orders FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view own order items" ON orders FOR SELECT USING (auth.uid() = user_id);

-- Insert sample categories
INSERT INTO categories (name, name_ar, description, slug, type) VALUES
('Supplements', 'مكملات', 'Dietary supplements and vitamins', 'supplements', 'PRODUCT'),
('Beverages', 'مشروبات', 'Healthy drinks and beverages', 'beverages', 'PRODUCT'),
('Personal Care', 'عناية شخصية', 'Personal care and hygiene products', 'personal-care', 'PRODUCT'),
('Nutrition', 'تغذية', 'Articles about nutrition and diet', 'nutrition', 'ARTICLE'),
('Health', 'صحة', 'General health and wellness articles', 'health', 'ARTICLE'),
('Personal Care', 'عناية شخصية', 'Personal care and beauty articles', 'personal-care-articles', 'ARTICLE');

-- Insert sample products
INSERT INTO products (name, name_ar, description, description_ar, price, sku, in_stock, is_featured, is_bestseller, category_id) VALUES
('Healthy Coffee', 'مشروب القهوة الصحية', 'Rich in antioxidants and supports natural energy', 'غني بمضادات الأكسدة ويدعم الطاقة الطبيعية', 120.00, 'DXN-COFFEE-001', true, true, true,
 (SELECT id FROM categories WHERE slug = 'beverages')),
('Multivitamin C', 'فيتامين سي متعدد', 'Boosts immunity and disease resistance', 'يعزز المناعة ومقاومة الأمراض', 75.00, 'DXN-VITC-002', true, true, true,
 (SELECT id FROM categories WHERE slug = 'supplements')),
('Tea Tree Oil', 'زيت شجرة الشاي', 'For skin and hair care', 'للعناية بالبشرة والشعر', 65.00, 'DXN-TEA-003', true, false, false,
 (SELECT id FROM categories WHERE slug = 'personal-care')),
('Ginkgo Supplement', 'مكمل غذائي جينكو', 'Supports blood circulation and memory', 'يدعم الدورة الدموية والذاكرة', 85.00, 'DXN-GINK-004', true, true, false,
 (SELECT id FROM categories WHERE slug = 'supplements')),
('Aloe Vera Juice', 'عصير الصبار', 'Natural digestive system booster', 'منشط طبيعي للجهاز الهضمي', 95.00, 'DXN-ALOE-005', false, false, true,
 (SELECT id FROM categories WHERE slug = 'beverages')),
('Organic Face Wash', 'غسول الوجه العضوي', 'Gently and deeply cleanses skin', 'ينظف البشرة بلطف وعمق', 55.00, 'DXN-FACE-006', true, false, false,
 (SELECT id FROM categories WHERE slug = 'personal-care'));

-- Insert sample articles
INSERT INTO articles (title, title_ar, content, content_ar, excerpt, excerpt_ar, slug, is_featured, is_popular, views, category_id) VALUES
('Benefits of Antioxidants', 'فوائد مضادات الأكسدة', 'Learn how antioxidants protect your body from chronic diseases and support overall health.', 'تعرف على كيفية حماية جسمك من الأمراض المزمنة من خلال مضادات الأكسدة الطبيعية.', 'Discover the power of antioxidants for disease prevention', 'اكتشف قوة مضادات الأكسدة للوقاية من الأمراض', 'benefits-of-antioxidants', true, true, 150,
 (SELECT id FROM categories WHERE slug = 'nutrition')),
('Natural Immunity Boost', 'تعزيز المناعة الطبيعية', 'Natural ways to strengthen your immune system and prevent diseases.', 'طرق طبيعية لتقوية جهاز المناعة والوقاية من الأمراض.', 'Strengthen your defenses naturally', 'قوّي دفاعاتك بشكل طبيعي', 'natural-immunity-boost', true, true, 200,
 (SELECT id FROM categories WHERE slug = 'health')),
('Natural Skin Care', 'العناية الطبيعية بالبشرة', 'Your complete guide to skin care using natural ingredients.', 'دليلك الشامل للعناية بالبشرة باستخدام المكونات الطبيعية.', 'Achieve radiant skin the natural way', 'احصل على بشرة مشرقة بالطريقة الطبيعية', 'natural-skin-care', false, true, 120,
 (SELECT id FROM categories WHERE slug = 'personal-care-articles')),
('The Power of Medicinal Mushrooms', 'قوة الفطر الطبي', 'Explore the health benefits of medicinal mushrooms like Reishi and Lion''s Mane.', 'استكشف الفوائد الصحية للفطر الطبي مثل الريشي وليون مين.', 'Ancient wisdom meets modern science', 'الحكمة القديمة تلتقي بالعلم الحديث', 'medicinal-mushrooms', false, false, 80,
 (SELECT id FROM categories WHERE slug = 'health')),
('Understanding Probiotics', 'فهم البروبيوتيك', 'Learn about probiotics and their role in digestive health.', 'تعرف على البروبيوتيك ودورها في صحة الجهاز الهضمي.', 'Gut health for overall wellness', 'صحة الأمعاء للصحة العامة', 'understanding-probiotics', false, false, 60,
 (SELECT id FROM categories WHERE slug = 'nutrition')),
('Herbal Remedies for Stress', 'العلاجات العشبية للتوتر', 'Natural herbs and supplements that help manage stress and anxiety.', 'أعشاب ومكملات طبيعية تساعد في إدارة التوتر والقلق.', 'Find calm in nature''s pharmacy', 'اجد الهدوء في صيدلية الطبيعة', 'herbal-remedies-stress', true, false, 90,
 (SELECT id FROM categories WHERE slug = 'health'));

-- Insert sample testimonials
INSERT INTO testimonials (name, location, rating, content, date, verified) VALUES
('أحمد محمد', 'الرياض', 5, 'منتجات رائعة وخدمة ممتازة. لاحظت تحسناً كبيراً في صحتي منذ أن بدأت استخدام منتجات DXN.', '2024-01-15', true),
('فاطمة علي', 'جدة', 5, 'المقالات الطبية مفيدة جداً ومبنية على أسس علمية. ساعدتني في فهم الكثير عن التغذية الصحية.', '2024-01-10', true),
('محمد سعيد', 'الدمام', 4, 'استشارة ذكية ومفيدة، أعطتني توجيهاً جيداً لاختيار المكملات الغذائية المناسبة لي.', '2024-01-05', true),
('سارة أحمد', 'القصيم', 5, 'جودة المنتجات ممتازة والأسعار معقولة. أنصح بشدة بتجربة منتجات العناية بالبشرة.', '2024-01-01', true),
('خالد عبدالله', 'مكة', 4, 'الموقع سهل الاستخدام والمعلومات دقيقة. خدمة العملاء سريعة الاستجابة.', '2023-12-28', true);