# ReFresh 🥤

ReFresh is an AI-powered smoothie recipe generator that helps you create delicious shakes based on the ingredients you have at home. Powered by Google's Gemini API, it crafts the perfect recipe tailored to your sweetness and thickness preferences.

> **Note**: The majority of this project's code, design, and documentation was created on Google's Antigravity IDE.

## Features ✨

- **AI Recipe Generation**: Select your ingredients, and let Gemini create a unique smoothie recipe for you.
- **Customizable Preferences**: Adjust sweetness and thickness levels to your liking.
- **Smart Suggestions**: The AI suggests missing ingredients to balance flavor and texture.
- **Save Favorites**: Save your best creations to your personal "Saved Shakes" list.
- **Share Recipes**: Generate a unique link to share your recipes with friends.
- **Ingredient Management**: Add custom ingredients or remove unwanted ones.

## Tech Stack 🛠️

- **Framework**: [Next.js 15](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI**: [Google Gemini API](https://ai.google.dev/)
- **Icons**: Lucide React

## Getting Started 🚀

### Prerequisites

- Node.js 18+ installed.
- A Google Gemini API Key.

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/yourusername/refresh.git
    cd refresh
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    Create a `.env.local` file in the root directory and add your Gemini API key:
    ```env
    NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
    ```

4.  Run the development server:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage 📖

1.  **Pick Ingredients**: Tap on the ingredients you have available. Long-press to delete custom ones.
2.  **Customize**: Use the sliders to set your desired sweetness and thickness.
3.  **Shake!**: Click "Shake Shake!" to generate your recipe.
4.  **View & Save**: See your recipe, including AI suggestions. Click "Save" to keep it for later.
5.  **Share**: Click the "Share" button to send the recipe to a friend.

## License 📄

This project is licensed under the MIT License.
