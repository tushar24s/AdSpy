# AdSpy 🔍

A modern React application for searching and analyzing Facebook Ad Library data. Discover political and issue ads, view funding details, and explore advertising trends across different countries.

![AdSpy Screenshot](https://via.placeholder.com/800x400/1a1a1a/ffffff?text=AdSpy+Interface)

## ✨ Features

- **🔍 Keyword Search**: Search Facebook Ad Library by keywords to find relevant ads across different campaigns
- **🌍 Multi-Country Support**: Filter ads by country to analyze regional advertising trends
- **📊 Ad Analytics**: View detailed ad information including creation dates, funding entities, and page details
- **🔗 Snapshot Access**: Direct access to Facebook ad snapshots for complete transparency
- **⚡ Real-time Data**: Access the latest ad data from Facebook's Ad Library API
- **🎨 Dark Mode**: Comfortable viewing experience with dark and light theme options
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **🔄 Pagination**: Navigate through large result sets with ease

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Facebook Access Token (for live API mode)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/adspy.git
   cd adspy
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application

## 🔧 Usage

### Demo Mode (No Authentication Required)

1. Select "Demo" as your data provider
2. Enter a search keyword (e.g., "sports", "fashion", "tech")
3. Choose your target country
4. Select ad type (Political & Issue Ads or All Ads)
5. Click "Search" to explore demo data

### Live API Mode (Requires Facebook Access Token)

1. **Get a Facebook Access Token**
   - Visit [Facebook Developers](https://developers.facebook.com/)
   - Create a new app or use an existing one
   - Generate an access token with `ads_read` permissions

2. **Configure the Application**
   - Select "Facebook" as your data provider
   - Enter your Facebook access token
   - Set your search parameters
   - Click "Search" to fetch live data

## 📁 Project Structure

```
adspy/
├── public/                 # Static assets
├── src/
│   ├── components/         # React components
│   │   ├── AdsList.jsx     # Ad results display
│   │   ├── Features.jsx    # Features showcase
│   │   ├── Footer.jsx      # Footer component
│   │   ├── Header.jsx      # Navigation header
│   │   ├── Hero.jsx        # Hero section with search
│   │   ├── HowItWorks.jsx  # Usage instructions
│   │   └── SearchBar.jsx   # Search interface
│   ├── data/
│   │   └── demoAds.json    # Demo data for testing
│   ├── services/
│   │   ├── demoProvider.js # Demo data service
│   │   └── facebookAdLibrary.js # Facebook API service
│   ├── App.jsx             # Main application component
│   ├── App.css             # Application styles
│   ├── index.css           # Global styles
│   └── main.jsx            # Application entry point
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.2
- **Styling**: CSS3 with custom design system
- **API Integration**: Facebook Graph API v19.0
- **Development Tools**: ESLint, React Hooks

## 🔌 API Integration

### Facebook Ad Library API

The application integrates with Facebook's Ad Library API to fetch real-time ad data:

```javascript
// Example API call
const ads = await fetchAds({
  accessToken: 'your-access-token',
  searchTerms: 'keyword',
  reachedCountries: ['US'],
  adType: 'POLITICAL_AND_ISSUE_ADS',
  limit: 12
});
```

### Supported Parameters

- **accessToken**: Facebook access token (required)
- **searchTerms**: Keywords to search for (required)
- **reachedCountries**: Array of ISO2 country codes
- **adType**: Type of ads to search (POLITICAL_AND_ISSUE_ADS, ALL)
- **limit**: Number of results per page
- **after/before**: Pagination cursors

## 🎨 Customization

### Styling

The application uses a custom CSS design system. Key style variables can be found in `src/index.css`:

```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --background-color: #ffffff;
  --text-color: #333333;
  /* ... more variables */
}
```

### Adding New Features

1. Create new components in `src/components/`
2. Add services in `src/services/` for API integrations
3. Update the main App component to include new features
4. Add corresponding styles in `src/App.css`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔒 Security Considerations

- **Access Tokens**: Never commit Facebook access tokens to version control
- **API Limits**: Be mindful of Facebook API rate limits
- **Data Privacy**: Respect user privacy and data protection regulations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow React best practices and hooks guidelines
- Maintain consistent code formatting with ESLint
- Write meaningful commit messages
- Test your changes thoroughly

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Facebook for providing the Ad Library API
- React team for the amazing framework
- Vite for the fast build tool
- All contributors who help improve this project

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/adspy/issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce the problem
4. Provide your environment details (OS, Node.js version, etc.)

## 🔄 Changelog

### v0.0.0 (Current)
- Initial release
- Facebook Ad Library integration
- Demo mode for testing
- Responsive design
- Dark/light theme support
- Pagination functionality

---

