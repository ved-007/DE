// API Integration for EARSTOPEERS
// Using TMDB API for movies/TV shows and mock data for games/anime/tech

class API {
    constructor() {
        // TMDB API Key (free API - you can get your own at themoviedb.org)
        this.TMDB_API_KEY = '4e44d9029b1270a757cddc766a1bcb63'; // Demo key
        this.TMDB_BASE_URL = 'https://api.themoviedb.org/3';
        this.TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
        this.TMDB_BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';
    }

    // Fetch trending movies/TV shows
    async getTrending(mediaType = 'all', timeWindow = 'week') {
        try {
            const response = await fetch(
                `${this.TMDB_BASE_URL}/trending/${mediaType}/${timeWindow}?api_key=${this.TMDB_API_KEY}`
            );
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error fetching trending:', error);
            return this.getMockTrending();
        }
    }

    // Fetch top rated
    async getTopRated(mediaType = 'movie') {
        try {
            const response = await fetch(
                `${this.TMDB_BASE_URL}/${mediaType}/top_rated?api_key=${this.TMDB_API_KEY}`
            );
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error fetching top rated:', error);
            return this.getMockTopRated();
        }
    }

    // Search content
    async search(query, mediaType = 'multi') {
        try {
            const response = await fetch(
                `${this.TMDB_BASE_URL}/search/${mediaType}?api_key=${this.TMDB_API_KEY}&query=${encodeURIComponent(query)}`
            );
            const data = await response.json();
            return data.results;
        } catch (error) {
            console.error('Error searching:', error);
            return [];
        }
    }

    // Get details for a specific item
    async getDetails(id, mediaType = 'movie') {
        try {
            const response = await fetch(
                `${this.TMDB_BASE_URL}/${mediaType}/${id}?api_key=${this.TMDB_API_KEY}&append_to_response=credits,videos`
            );
            return await response.json();
        } catch (error) {
            console.error('Error fetching details:', error);
            return null;
        }
    }

    // Get image URL
    getImageUrl(path, size = 'w500') {
        if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
        return `https://image.tmdb.org/t/p/${size}${path}`;
    }

    // Mock data for tech news
    getTechNews() {
        return [
            {
                id: 1,
                title: 'Apple Announces New M3 Chip with Revolutionary Performance',
                description: 'Apple unveils its latest M3 chip bringing unprecedented performance to Mac lineup.',
                image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
                date: '2025-10-05',
                category: 'Hardware',
                source: 'Tech Today'
            },
            {
                id: 2,
                title: 'AI Breakthrough: New Model Surpasses GPT-4 in Reasoning',
                description: 'Researchers develop advanced AI model with improved reasoning capabilities.',
                image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500',
                date: '2025-10-04',
                category: 'AI',
                source: 'AI Weekly'
            },
            {
                id: 3,
                title: 'SpaceX Successfully Lands Starship After Orbital Flight',
                description: 'Historic achievement as Starship completes full orbital mission.',
                image: 'https://images.unsplash.com/photo-1516849841032-87cbac4d88f7?w=500',
                date: '2025-10-03',
                category: 'Space',
                source: 'Space News'
            },
            {
                id: 4,
                title: 'PlayStation 6 Development Confirmed for 2027 Release',
                description: 'Sony officially confirms next-generation console development.',
                image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500',
                date: '2025-10-02',
                category: 'Gaming',
                source: 'Game Insider'
            }
        ];
    }

    // Mock data for anime
    getAnimeData() {
        return [
            {
                id: 1,
                title: 'Attack on Titan: Final Season',
                image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500',
                rating: 9.2,
                year: 2023,
                category: 'anime',
                description: 'The epic conclusion to the Attack on Titan saga.'
            },
            {
                id: 2,
                title: 'Demon Slayer Season 3',
                image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500',
                rating: 8.9,
                year: 2023,
                category: 'anime',
                description: 'Tanjiro continues his quest against demons.'
            },
            {
                id: 3,
                title: 'Jujutsu Kaisen Season 2',
                image: 'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=500',
                rating: 8.8,
                year: 2023,
                category: 'anime',
                description: 'New adventures in the world of cursed spirits.'
            },
            {
                id: 4,
                title: 'My Hero Academia Season 7',
                image: 'https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=500',
                rating: 8.5,
                year: 2024,
                category: 'anime',
                description: 'Heroes face their greatest challenges yet.'
            }
        ];
    }

    // Mock data for games
    getGamesData() {
        return [
            {
                id: 1,
                title: 'The Legend of Zelda: Tears of the Kingdom',
                image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500',
                rating: 9.5,
                year: 2023,
                category: 'games',
                platform: 'Nintendo Switch',
                description: 'Epic adventure continues in Hyrule.'
            },
            {
                id: 2,
                title: 'Baldur\'s Gate 3',
                image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500',
                rating: 9.4,
                year: 2023,
                category: 'games',
                platform: 'PC, PS5',
                description: 'Definitive RPG experience of the year.'
            },
            {
                id: 3,
                title: 'Spider-Man 2',
                image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500',
                rating: 9.2,
                year: 2023,
                category: 'games',
                platform: 'PS5',
                description: 'Swing through New York as Spider-Man.'
            },
            {
                id: 4,
                title: 'Starfield',
                image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=500',
                rating: 8.5,
                year: 2023,
                category: 'games',
                platform: 'Xbox, PC',
                description: 'Explore the vast reaches of space.'
            }
        ];
    }

    // Get upcoming releases
    getUpcoming() {
        return [
            {
                id: 1,
                title: 'Grand Theft Auto VI',
                date: '2025-12-15',
                category: 'games',
                image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500',
                description: 'The most anticipated game of the decade.'
            },
            {
                id: 2,
                title: 'Dune: Part Three',
                date: '2026-03-20',
                category: 'movies',
                image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500',
                description: 'The epic conclusion to the Dune trilogy.'
            },
            {
                id: 3,
                title: 'The Winds of Winter (Book & Series)',
                date: '2026-07-15',
                category: 'tvshows',
                image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500',
                description: 'Game of Thrones prequel continues.'
            },
            {
                id: 4,
                title: 'One Piece Final Arc',
                date: '2025-11-01',
                category: 'anime',
                image: 'https://images.unsplash.com/photo-1618519764620-7403abdbdfe9?w=500',
                description: 'The legendary anime approaches its conclusion.'
            }
        ];
    }

    // Mock data for fallback
    getMockTrending() {
        return [
            {
                id: 1,
                title: 'Oppenheimer',
                poster_path: '/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
                vote_average: 8.5,
                media_type: 'movie'
            },
            {
                id: 2,
                title: 'The Last of Us',
                poster_path: '/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg',
                vote_average: 8.8,
                media_type: 'tv'
            }
        ];
    }

    getMockTopRated() {
        return [
            {
                id: 1,
                title: 'The Shawshank Redemption',
                poster_path: '/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg',
                vote_average: 9.3
            },
            {
                id: 2,
                title: 'The Godfather',
                poster_path: '/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
                vote_average: 9.2
            }
        ];
    }
}

// Initialize API
const api = new API();
