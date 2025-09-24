from app import create_app

app = create_app()

if __name__ == '__main__':
    print("Starting Issue Tracker Backend...")
    print("API will be available at: http://localhost:5000")
    print("Health check: http://localhost:5000/api/health")
    print("Issues endpoint: http://localhost:5000/api/issues")
    app.run(debug=True, host='0.0.0.0', port=5000)
