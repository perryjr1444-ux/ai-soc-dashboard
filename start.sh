#!/bin/bash
echo "🚀 Starting AI-SOC..."
echo ""
echo "Building and starting services..."
docker-compose up --build -d

echo ""
echo "Waiting for services to be ready..."
sleep 5

echo ""
echo "✅ AI-SOC is running!"
echo ""
echo "📊 Dashboard: http://localhost:3000"
echo "🔌 API: http://localhost:8000"
echo "📖 API Docs: http://localhost:8000/docs"
echo ""
echo "To view logs:"
echo "  docker-compose logs -f"
echo ""
echo "To stop:"
echo "  docker-compose down"
