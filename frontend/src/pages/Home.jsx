import { useState, useEffect } from 'react';
import axios from 'axios';
import Row from '../components/Row';
import { tmdb } from '../services/api';

import { FaPlay } from 'react-icons/fa';
import { AiOutlineInfoCircle } from 'react-icons/ai';

const Home = () => {
    const [heroMovie, setHeroMovie] = useState(null);

    // Initial load: Fetch a movie to use as the hero (e.g., from Trending)
    useEffect(() => {
        axios.get(tmdb.fetchTrending).then((response) => {
            const movies = response.data.results;
            const randomMovie = movies[Math.floor(Math.random() * movies.length)];
            setHeroMovie(randomMovie);
        });
    }, []);

    const truncateString = (str, num) => {
        if (str?.length > num) {
            return str.slice(0, num) + '...';
        } else {
            return str;
        }
    };

    return (
        <>
            <div className='w-full h-full'>
                <div className='w-full h-[650px] text-white relative'>
                    <div className='absolute w-full h-[650px] bg-gradient-to-r from-black via-transparent to-transparent z-[1]'></div>
                    <div className='absolute w-full h-[650px] bg-gradient-to-t from-black via-black/40 to-transparent z-[1]'></div>

                    {/* Render the selected hero movie backdrop */}
                    {heroMovie ? (
                        <img
                            className='w-full h-full object-cover absolute top-0 left-0'
                            src={`https://image.tmdb.org/t/p/original/${heroMovie?.backdrop_path}`}
                            alt={heroMovie?.title}
                        />
                    ) : (
                        <div className="w-full h-full bg-black absolute top-0 left-0 animate-pulse"></div>
                    )}

                    <div className='absolute w-full top-[30%] p-8 md:p-12 space-y-6 z-10'>
                        <h1 className='text-4xl md:text-6xl font-bold drop-shadow-lg'>
                            {heroMovie?.title || heroMovie?.name || heroMovie?.original_name}
                        </h1>
                        <div className='flex items-center space-x-4'>
                            <button className='flex items-center bg-white text-black py-2 px-6 rounded font-semibold hover:bg-opacity-80 transition hover:scale-105'>
                                <FaPlay size={20} className="mr-2" />
                                Play
                            </button>
                            <button className='flex items-center bg-gray-500/50 text-white py-2 px-6 rounded font-semibold hover:bg-gray-500/70 transition hover:scale-105'>
                                <AiOutlineInfoCircle size={25} className="mr-2" />
                                More Info
                            </button>
                        </div>
                        <p className='text-gray-400 text-sm font-semibold'>
                            Released: {heroMovie?.release_date || heroMovie?.first_air_date}
                        </p>
                        <p className='w-full md:max-w-[70%] lg:max-w-[50%] xl:max-w-[40%] text-gray-200 drop-shadow-md text-lg md:text-xl'>
                            {truncateString(heroMovie?.overview, 200)}
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative z-10 -mt-32 pb-16">
                {/* Pass setHeroMovie to Row so that clicking a movie updates the Hero section */}
                <Row rowID='1' title='Up Coming' fetchURL={tmdb.fetchTrending} onMovieClick={setHeroMovie} />
                <Row rowID='2' title='Popular' fetchURL={tmdb.fetchNetflixOriginals} onMovieClick={setHeroMovie} />
                <Row rowID='3' title='Trending' fetchURL={tmdb.fetchTrending} onMovieClick={setHeroMovie} />
                <Row rowID='4' title='Top Rated' fetchURL={tmdb.fetchTopRated} onMovieClick={setHeroMovie} />
                <Row rowID='5' title='Horror' fetchURL={tmdb.fetchHorrorMovies} onMovieClick={setHeroMovie} />
            </div>
        </>
    );
};

export default Home;
