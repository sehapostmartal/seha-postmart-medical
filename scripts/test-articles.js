const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL || 'file:./db/custom.db'
    }
  }
});

async function testArticles() {
  try {
    console.log('Testing articles database...');
    
    // Test getting all articles
    const articles = await prisma.article.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    });
    
    console.log(`Found ${articles.length} articles:`);
    articles.forEach((article, index) => {
      console.log(`${index + 1}. ${article.titleAr} - ${article.category?.nameAr || 'No category'}`);
    });
    
    // Test getting categories
    const categories = await prisma.category.findMany({
      where: { type: 'ARTICLE' },
      orderBy: { name: 'asc' }
    });
    
    console.log(`\nFound ${categories.length} categories:`);
    categories.forEach((category, index) => {
      console.log(`${index + 1}. ${category.nameAr}`);
    });
    
    // Test getting featured articles
    const featuredArticles = await prisma.article.findMany({
      where: { isFeatured: true },
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    });
    
    console.log(`\nFound ${featuredArticles.length} featured articles:`);
    featuredArticles.forEach((article, index) => {
      console.log(`${index + 1}. ${article.titleAr}`);
    });
    
    console.log('\nAll tests passed successfully!');
    
  } catch (error) {
    console.error('Error testing articles:', error);
  } finally {
    await prisma.$disconnect();
  }
}

testArticles();