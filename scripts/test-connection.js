const { createClient } = require('@supabase/supabase-js');

// Test configuration
const supabaseUrl = 'http://localhost:54321';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0';

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
  console.log('🔍 Testing Supabase connection...\n');

  try {
    // Test 1: Basic connection
    console.log('1. Testing basic connection...');
    const { data, error } = await supabase.from('categories').select('count', { count: 'exact', head: true });
    
    if (error) {
      console.error('❌ Connection failed:', error.message);
      return false;
    }
    
    console.log('✅ Connection successful!');
    console.log(`📊 Found ${data.count} categories\n`);

    // Test 2: Get categories
    console.log('2. Testing categories query...');
    const { data: categories, error: categoriesError } = await supabase
      .from('categories')
      .select('*')
      .limit(5);

    if (categoriesError) {
      console.error('❌ Categories query failed:', categoriesError.message);
      return false;
    }

    console.log('✅ Categories query successful!');
    console.log('📝 Sample categories:');
    categories.forEach(cat => {
      console.log(`   - ${cat.name_ar} (${cat.type})`);
    });
    console.log('');

    // Test 3: Get products
    console.log('3. Testing products query...');
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select(`
        *,
        category:categories(name_ar)
      `)
      .limit(3);

    if (productsError) {
      console.error('❌ Products query failed:', productsError.message);
      return false;
    }

    console.log('✅ Products query successful!');
    console.log('📦 Sample products:');
    products.forEach(product => {
      console.log(`   - ${product.name_ar} (${product.price} SAR)`);
    });
    console.log('');

    // Test 4: Get articles
    console.log('4. Testing articles query...');
    const { data: articles, error: articlesError } = await supabase
      .from('articles')
      .select('*')
      .limit(3);

    if (articlesError) {
      console.error('❌ Articles query failed:', articlesError.message);
      return false;
    }

    console.log('✅ Articles query successful!');
    console.log('📰 Sample articles:');
    articles.forEach(article => {
      console.log(`   - ${article.title_ar}`);
    });
    console.log('');

    // Test 5: Get testimonials
    console.log('5. Testing testimonials query...');
    const { data: testimonials, error: testimonialsError } = await supabase
      .from('testimonials')
      .select('*')
      .eq('verified', true)
      .limit(3);

    if (testimonialsError) {
      console.error('❌ Testimonials query failed:', testimonialsError.message);
      return false;
    }

    console.log('✅ Testimonials query successful!');
    console.log('💬 Sample testimonials:');
    testimonials.forEach(testimonial => {
      console.log(`   - ${testimonial.name}: ${testimonial.content.substring(0, 50)}...`);
    });
    console.log('');

    console.log('🎉 All tests passed! Supabase connection is working correctly.');
    return true;

  } catch (error) {
    console.error('❌ Unexpected error:', error.message);
    return false;
  }
}

// Run the test
testConnection().then(success => {
  if (success) {
    console.log('\n✨ Database connection test completed successfully!');
    process.exit(0);
  } else {
    console.log('\n💥 Database connection test failed!');
    process.exit(1);
  }
});