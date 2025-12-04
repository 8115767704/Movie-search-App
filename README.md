# 🎬 Movie Search App

A beautiful and simple movie search application built with vanilla HTML, CSS, and JavaScript. Perfect for B.Tech students learning web development!

## ✨ Features

- 🔍 **Real-time Search** - Search movies as you type with debouncing
- 🎨 **Modern UI** - Beautiful dark theme with glassmorphism effects
- 📱 **Responsive Design** - Works perfectly on all devices
- ⚡ **Fast & Lightweight** - No frameworks, just vanilla JavaScript
- 🎭 **Movie Details** - View movie posters, ratings, and release years
- 🌟 **Smooth Animations** - Engaging hover effects and transitions

## 🚀 Quick Start

### Option 1: Use Demo API Key (Ready to Use!)
The app comes with a demo API key pre-configured. Simply open `index.html` in your browser and start searching!

### Option 2: Get Your Own API Key (Recommended for Production)

1. Visit [TMDB API](https://www.themoviedb.org/settings/api)
2. Create a free account
3. Request an API key (free tier: 1000 requests/day)
4. Open `script.js` and replace the `API_KEY` constant with your key:
   ```javascript
   const API_KEY = 'your_api_key_here';
   ```

## 📂 Project Structure

```
Movie search web/
├── index.html      # Main HTML structure
├── style.css       # Styling and animations
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## 🎯 How to Use

1. **Open the App**
   - Double-click `index.html` to open in your default browser
   - Or right-click → Open with → Choose your browser

2. **Search for Movies**
   - Type any movie name in the search box
   - Results appear automatically as you type
   - Click on any movie card to see more details

3. **Explore**
   - Hover over movie cards for cool effects
   - View ratings, release years, and posters
   - Try different search terms!

## 🛠️ Technologies Used

- **HTML5** - Semantic structure
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Async/await, Fetch API
- **TMDB API** - Movie database
- **Google Fonts** - Inter font family

## 📚 Learning Points for Students

This project demonstrates:

1. **API Integration** - How to fetch data from external APIs
2. **Async Programming** - Using async/await for API calls
3. **DOM Manipulation** - Creating elements dynamically
4. **Event Handling** - Input events with debouncing
5. **Responsive Design** - CSS Grid and media queries
6. **Modern CSS** - Custom properties, animations, glassmorphism
7. **Error Handling** - Try-catch blocks and user feedback
8. **Code Organization** - Clean, commented, modular code

## 🎨 Customization Ideas

Want to enhance the app? Try these:

- Add a modal popup for detailed movie information
- Implement pagination for more results
- Add filters (genre, year, rating)
- Create a favorites/watchlist feature
- Add movie trailers using YouTube API
- Implement dark/light theme toggle
- Add loading skeletons instead of spinner

## 🐛 Troubleshooting

**Movies not loading?**
- Check your internet connection
- Verify the API key is correct
- Open browser console (F12) to see error messages

**Styling looks broken?**
- Make sure all files are in the same folder
- Check that `style.css` is properly linked in `index.html`

**Search not working?**
- Ensure `script.js` is properly linked
- Check browser console for JavaScript errors

## 📝 API Usage Notes

- **Demo Key**: Limited to 1000 requests/day (shared)
- **Free Tier**: 1000 requests/day (personal)
- **Rate Limiting**: API has rate limits, avoid excessive requests

## 🌟 Credits

- Movie data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/)
- Icons: SVG inline icons
- Fonts: [Google Fonts - Inter](https://fonts.google.com/specimen/Inter)

## 📄 License

This project is free to use for educational purposes. Feel free to modify and enhance it!

## 🤝 Contributing

This is a student project, but suggestions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Share your enhanced versions

---

**Happy Coding! 🚀**

Made with ❤️ for B.Tech students learning web development
