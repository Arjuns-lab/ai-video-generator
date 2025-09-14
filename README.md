# AI Video Generator

A simple web application to generate videos from text prompts using AI.

## Features

*   **Text-to-Video Generation:** Enter a text prompt to generate a video.
*   **Simple Interface:** A clean and easy-to-use interface for generating videos.
*   **Extensible Backend:** The Flask backend can be extended to integrate with any AI video generation model.

## Technologies Used

*   **Frontend:** HTML, CSS, JavaScript
*   **Backend:** Python, Flask

## Getting Started

### Prerequisites

*   Python 3.x
*   pip (Python package installer)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Arjuns-lab/ai-video-generator.git
    cd ai-video-generator
    ```

2.  **Create and activate a virtual environment (recommended):**
    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows, use `venv\Scripts\activate`
    ```

3.  **Install the required Python packages:**
    ```bash
    pip install Flask
    ```

### Running the Application

1.  **Start the Flask backend server:**
    ```bash
    python app.py
    ```
    The server will start on `http://127.0.0.1:5001`.

2.  **Open the application in your web browser:**
    Open the `index.html` file in your web browser.

## Usage

1.  Enter a text prompt in the text area.
2.  Click the "Generate Video" button.
3.  The generated video will be displayed below the button.

**Note:** The current version of the application has a placeholder backend. It does not yet generate actual videos.
