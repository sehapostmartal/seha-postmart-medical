# Supabase Setup Guide

## Overview

This project is now configured to work with Supabase for production-ready database operations. The setup includes both local development with Supabase CLI and preparation for cloud deployment.

## Prerequisites

1. **Docker** - Required for running Supabase locally
2. **Node.js** - Already installed in your project
3. **Supabase CLI** - Install with: `npm install -g supabase`

## Local Development Setup

### 1. Start Supabase Local Environment

```bash
# Navigate to project directory
cd /home/z/my-project

# Initialize Supabase project (if not already done)
supabase init

# Start Supabase services
supabase start
```

### 2. Verify Services

Check that all services are running:
```bash
supabase status
```

You should see:
- API: running (http://localhost:54321)
- Studio: running (http://localhost:54323)
- Database: running (postgresql://postgres:postgres@localhost:54322/postgres)

### 3. Access Supabase Studio

Open your browser and go to: http://localhost:54323

Use these credentials to login:
- Email: supabase@demo.com
- Password: password

### 4. Apply Database Migrations

The database schema has already been created in `/supabase/migrations/20240101_create_tables.sql`. To apply it:

```bash
supabase db push
```

### 5. Verify Data

In Supabase Studio, you should see:
- Tables: users, categories, products, articles, consultations, orders, order_items, testimonials
- Sample data inserted for testing

## Environment Variables

The project is configured with the following environment variables in `.env`:

```env
# Supabase Configuration - Local Development
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU
SUPABASE_DATABASE_URL=postgresql://postgres:postgres@localhost:54322/postgres

# Admin Authentication
ADMIN_SECRET_KEY=admin-secret-key-123456
```

## Testing the Connection

### 1. Test Database Connection

Use the API endpoint to test the database connection:
```bash
curl http://localhost:3000/api/db-test
```

Expected response:
```json
{
  "success": true,
  "message": "Supabase connection successful"
}
```

### 2. Test API Endpoints

#### Get Products
```bash
curl http://localhost:3000/api/products
```

#### Get Articles
```bash
curl http://localhost:3000/api/articles
```

#### Get Testimonials
```bash
curl http://localhost:3000/api/testimonials
```

### 3. Test Admin APIs (with authentication)

```bash
# Get products (admin)
curl -H "Authorization: Bearer admin-secret-key-123456" \
     http://localhost:3000/api/admin/products

# Create product (admin)
curl -X POST \
     -H "Authorization: Bearer admin-secret-key-123456" \
     -H "Content-Type: application/json" \
     -d '{"name":"Test Product","nameAr":"منتج تجريبي","description":"Test description","descriptionAr":"وصف تجريبي","price":99.99,"categoryId":"CATEGORY_ID"}' \
     http://localhost:3000/api/admin/products
```

## Production Deployment

### 1. Create Supabase Cloud Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up and create a new project
3. Note down your project URL and keys

### 2. Update Environment Variables

Replace the local development values with your production Supabase credentials:

```env
# Production Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-production-service-role-key
SUPABASE_DATABASE_URL=postgresql://postgres.your-project-id:[YOUR-PASSWORD]@aws-0-your-region.pooler.supabase.com:6543/postgres
```

### 3. Deploy Database Schema

1. In your Supabase project dashboard, go to SQL Editor
2. Copy the contents of `/supabase/migrations/20240101_create_tables.sql`
3. Run the SQL to create tables and insert sample data

### 4. Update Row Level Security

The SQL script includes Row Level Security (RLS) policies. Make sure they are enabled in your production project.

## Database Schema

### Tables Created:
- **users** - User accounts and information
- **categories** - Product and article categories
- **products** - DXN products with pricing and inventory
- **articles** - Medical articles with SEO metadata
- **consultations** - AI consultation requests
- **orders** - Customer orders
- **order_items** - Order line items
- **testimonials** - Customer reviews and testimonials

### Key Features:
- UUID primary keys for security
- Row Level Security (RLS) enabled
- Automatic timestamps with triggers
- Proper indexing for performance
- Foreign key relationships
- Sample data for testing

## Troubleshooting

### Common Issues:

1. **Docker not running**: Start Docker Desktop or Docker service
2. **Port conflicts**: Ensure ports 54321-54323 are available
3. **Connection errors**: Verify environment variables and service status
4. **Migration errors**: Check SQL syntax and constraints

### Useful Commands:

```bash
# Check Supabase status
supabase status

# View logs
supabase logs

# Reset database
supabase db reset

# Stop services
supabase stop

# Generate types
supabase gen types typescript --local > types/supabase.ts
```

## Next Steps

1. ✅ Complete local Supabase setup
2. ✅ Test all API endpoints
3. ✅ Verify data operations
4. 🔄 Create production Supabase project
5. 🔄 Deploy to production
6. 🔄 Set up CI/CD pipeline
7. 🔄 Add monitoring and logging