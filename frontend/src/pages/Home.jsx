import Row from '../components/Row';
import { tmdb } from '../services/api';

import { FaPlay } from 'react-icons/fa';
import { AiOutlineInfoCircle } from 'react-icons/ai';

const Home = () => {
    // Picking a random movie logic could go here, but keeping static for now as per previous code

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
                    <div className='absolute w-full h-[650px] bg-gradient-to-r from-black via-transparent to-transparent'></div>
                    <div className='absolute w-full h-[650px] bg-gradient-to-t from-black via-transparent to-transparent'></div>
                    <img
                        className='w-full h-full object-cover'
                        src={`https://image.tmdb.org/t/p/original/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg`}
                        alt="Hero"
                    />
                    <div className='absolute w-full top-[30%] p-8 md:p-12 space-y-6'>
                        <h1 className='text-4xl md:text-6xl font-bold drop-shadow-lg'>The Godfather</h1>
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
                        <p className='text-gray-400 text-sm font-semibold'>Released: 1972-03-14</p>
                        <p className='w-full md:max-w-[70%] lg:max-w-[50%] xl:max-w-[40%] text-gray-200 drop-shadow-md text-lg'>
                            {truncateString("Spanning the years 1945 to 1955, a chronicle of the fictional Italian-American Corleone crime family. When organized crime family patriarch, Vito Corleone barely survives an attempt on his life, his youngest son, Michael steps in to take care of the would-be killers, launching a campaign of bloody revenge.", 200)}
                        </p>
                    </div>
                </div>
            </div>

            <Row rowID='1' title='Up Coming' fetchURL={tmdb.fetchTrending} />
            <Row rowID='2' title='Popular' fetchURL={tmdb.fetchNetflixOriginals} />
            <Row rowID='3' title='Trending' fetchURL={tmdb.fetchTrending} />
            <Row rowID='4' title='Top Rated' fetchURL={tmdb.fetchTopRated} />
            <Row rowID='5' title='Horror' fetchURL={tmdb.fetchHorrorMovies} />
        </>
    );
};

export default Home;
