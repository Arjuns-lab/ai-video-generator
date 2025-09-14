from flask import Flask, request

app = Flask(__name__)

@app.route('/generate', methods=['POST'])
def generate_video():
    prompt = request.json.get('prompt', '')
    print(f"Received prompt: {prompt}")
    return "This is a test response. If you see this, the server is working!"

if __name__ == '__main__':
    app.run(debug=True, port=5001)