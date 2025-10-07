# EARSTOPEERS - Entertainment & Tech Hub

## Design Engineering Project

### Overview
EARSTOPEERS is a comprehensive web platform that provides users with information about movies, TV shows, anime, games, and tech news. Think of it as an IMDB clone with additional features for tech enthusiasts.

### Features Implemented

#### 1. **User Authentication**
- Login/Register functionality
- User and Admin roles
- Session management using localStorage
- Demo accounts pre-configured

#### 2. **Content Categories**
- **Movies**: Browse and discover movies with ratings
- **TV Shows**: Explore TV series
- **Anime**: Dedicated anime section
- **Games**: Gaming content across platforms
- **Tech News**: Latest technology news and updates

#### 3. **User Dashboard**
- Personal profile management
- Favorites tracking
- Review management
- Watchlist functionality
- Activity overview with statistics

#### 4. **Admin Panel**
- User management (view, edit, delete)
- Content management interface
- Review moderation
- Tech news management
- Analytics dashboard
- System statistics

#### 5. **API Integration**
- TMDB (The Movie Database) API for movies/TV shows
- Mock data for anime, games, and tech news
- Real-time content fetching

#### 6. **User Reviews & Comments**
- Submit reviews with star ratings
- View community reviews
- Comment system for each content item

#### 7. **Responsive Design**
- Bootstrap 5 framework
- Mobile-friendly interface
- Modern UI with smooth animations
- Font Awesome icons

### Technologies Used
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **CSS Framework**: Bootstrap 5.3
- **Icons**: Font Awesome 6.4
- **API**: TMDB API (The Movie Database)
- **Storage**: localStorage (client-side)

### Project Structure
```
DE/
├── index.html              # Home page
├── login.html              # Login/Register page
├── dashboard.html          # User dashboard
├── admin.html              # Admin panel
├── movies.html             # Movies listing
├── anime.html              # Anime listing
├── games.html              # Games listing
├── tech.html               # Tech news
├── css/
│   └── style.css          # Main stylesheet
└── js/
    ├── auth.js            # Authentication logic
    ├── api.js             # API integration
    └── main.js            # Main JavaScript functions
```

### Demo Accounts

#### Admin Account
- **Email**: admin@earstopeers.com
- **Password**: admin123
- **Access**: Full admin panel access

#### User Account
- **Email**: user@earstopeers.com
- **Password**: user123
- **Access**: User dashboard and features

### How to Run

1. **Open in Browser**
   - Simply open `index.html` in any modern web browser
   - No server installation required
   - Works offline (except API calls)

2. **Using VS Code Live Server** (Recommended)
   - Install "Live Server" extension in VS Code
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Browser will open automatically

3. **Using Python HTTP Server**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Then open http://localhost:8000 in browser
   ```

### Key Features to Test

1. **Home Page** (`index.html`)
   - Browse trending content
   - View top-rated items
   - Check tech news section
   - Navigate between categories

2. **Login System** (`login.html`)
   - Try demo credentials
   - Register new account
   - Test authentication flow

3. **User Dashboard** (`dashboard.html`)
   - View personal statistics
   - Manage favorites
   - See reviews
   - Update profile

4. **Admin Panel** (`admin.html`)
   - Manage users (requires admin login)
   - View system statistics
   - Moderate reviews
   - Manage content

5. **Category Pages**
   - Browse movies, anime, games
   - Filter and sort content
   - View details and ratings

### API Integration Notes

- **TMDB API**: Used for real movie/TV show data
- API Key included is a demo key (get your own at themoviedb.org)
- Fallback mock data provided if API fails
- Anime, Games, and Tech News use mock data

### Design Engineering Project Components

#### IDC Canvas Elements Implemented:
- **Problem Statement**: Centralized entertainment and tech information
- **Target Audience**: Tech enthusiasts, movie/anime fans, gamers
- **Solution**: All-in-one platform with personalized features
- **Technology Stack**: HTML, CSS, JavaScript, Bootstrap
- **Benefits**: Easy access, personalized content, community reviews

#### Features Alignment:
✅ Tech News, Movies, Games, TV Shows, Anime  
✅ User Dashboard and Admin Panel  
✅ API Integration (TMDB)  
✅ Comment and User Review System  
✅ Responsive Design  
✅ Authentication System  
✅ Content Management  

### Future Enhancements (Suggested)

1. **Backend Integration**
   - Node.js/Express server
   - MongoDB/PostgreSQL database
   - Real authentication with JWT
   - Actual API endpoints

2. **Advanced Features**
   - Real-time notifications
   - Email subscriptions
   - Social sharing
   - Advanced search with filters
   - Recommendation engine
   - Video trailers integration

3. **Performance**
   - Image optimization
   - Lazy loading
   - PWA (Progressive Web App)
   - Caching strategies

### Browser Compatibility
- Chrome/Edge: ✅ Fully supported
- Firefox: ✅ Fully supported
- Safari: ✅ Fully supported
- Mobile browsers: ✅ Responsive design

### Notes for Submission

- This is a client-side web application
- Data persists using localStorage
- No backend server required
- All features are functional
- Ready for demonstration and testing

### Credits
- **Project**: EARSTOPEERS
- **Type**: Design Engineering Project
- **API**: The Movie Database (TMDB)
- **Frameworks**: Bootstrap 5, Font Awesome
- **Year**: 2025

### Contact & Support
This is an educational project for Design Engineering coursework.

---

**Quick Start**: Open `index.html` in your browser and login with:
- Admin: admin@earstopeers.com / admin123
- User: user@earstopeers.com / user123

Enjoy exploring EARSTOPEERS! 🎬🎮📺🎯
