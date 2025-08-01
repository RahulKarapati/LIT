# 🎵 LIT (Live in Trance) - Open Source Music Streaming

A beautiful, fully-functional music streaming website built with React, TypeScript, and Tailwind CSS. LIT provides a Spotify-like experience using free music APIs, making it completely open source and ad-free.

## ✨ Features

- **🎧 Real Music Playback**: Integrated with Jamendo API for free, legal music streaming
- **🎨 Beautiful UI**: Spotify-inspired design with dark theme and smooth animations
- **🔍 Smart Search**: Real-time search functionality across tracks and artists
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **🎵 Genre Browsing**: Explore music by genres like Trance, House, Techno, Electronic
- **⚡ Fast Performance**: Built with Vite for lightning-fast development and builds
- **🎛️ Full Player Controls**: Play, pause, seek, volume control, and progress tracking
- **📚 Music Library**: Browse popular tracks, featured playlists, and personal library
- **🆓 100% Free**: No ads, no premium subscriptions, completely open source

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **API**: Jamendo Music API (free music)
- **Audio**: HTML5 Audio API
- **Build Tool**: Vite
- **Package Manager**: npm

## 🛠️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/lit-music-streaming.git
   cd lit-music-streaming
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

## 🎯 Usage

### Basic Features
- **Home Page**: Browse featured playlists, popular tracks, and genre collections
- **Search**: Use the search bar to find specific tracks or artists
- **Library**: Access your personal music collection and playlists
- **Player**: Full-featured music player with standard controls

### Music Playback
- Click any track to start playing
- Use player controls for play/pause, seeking, and volume
- Browse by genre for curated music experiences
- Real-time progress tracking and duration display

## 🔧 Configuration

### API Setup
The app uses Jamendo API for music data. For production use:

1. Get a free API key from [Jamendo Developer](https://developer.jamendo.com/)
2. Add your client ID to `src/services/musicApi.ts`
3. Consider adding environment variables for API keys

### Customization
- **Colors**: Modify Tailwind config for custom color schemes
- **Layout**: Adjust component layouts in respective files
- **Features**: Add new music sources or player features

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── MainContent.tsx  # Main content area
│   ├── Player.tsx       # Music player component
│   ├── Sidebar.tsx      # Navigation sidebar
│   ├── SearchBar.tsx    # Search functionality
│   ├── TrackList.tsx    # Track listing component
│   └── PlaylistCard.tsx # Playlist card component
├── hooks/               # Custom React hooks
│   └── useAudioPlayer.ts # Audio player logic
├── services/            # API services
│   └── musicApi.ts      # Music API integration
├── types/               # TypeScript type definitions
│   └── music.ts         # Music-related types
├── App.tsx              # Main app component
└── main.tsx             # App entry point
```

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Contribution Ideas
- Add more music API integrations
- Implement playlist creation/management
- Add social features (sharing, following)
- Improve mobile responsiveness
- Add keyboard shortcuts
- Implement offline playback
- Add music visualization

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Jamendo** for providing free music API
- **Pexels** for stock images
- **Lucide** for beautiful icons
- **Tailwind CSS** for styling system
- **React** and **Vite** for the development framework

## 🌟 Show Your Support

If you like this project, please consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🤝 Contributing code
- 📢 Sharing with others

## 📞 Contact

- **GitHub**: [@yourusername](https://github.com/yourusername)
- **Email**: your.email@example.com
- **Website**: [your-website.com](https://your-website.com)

---

**Made with ❤️ for the open source community**

*LIT - Where music lives in trance* 🎵