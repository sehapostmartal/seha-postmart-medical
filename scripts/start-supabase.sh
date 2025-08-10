#!/bin/bash

echo "Starting Supabase local development environment..."

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "Docker is not running. Please start Docker and try again."
    exit 1
fi

# Start Supabase
echo "Starting Supabase services..."
supabase start

# Wait for services to be ready
echo "Waiting for services to be ready..."
sleep 10

# Check if services are running
if supabase status | grep -q "running"; then
    echo "✅ Supabase started successfully!"
    echo ""
    echo "🔗 Supabase Studio: http://localhost:54323"
    echo "🔗 API URL: http://localhost:54321"
    echo "🔗 Database: postgresql://postgres:postgres@localhost:54322/postgres"
    echo ""
    echo "To stop Supabase, run: supabase stop"
else
    echo "❌ Failed to start Supabase"
    exit 1
fi