import React, { useState } from 'react'
import { movieData } from './data'
import './App.css'

function App() {
    const [selectedMovie, setselectedMovie] = useState(movieData.data[0]);
  return (
      <div className='container'>
        <nav className='header'>
          <div className='logo'>Anonime</div>
          <ul className='menu'>
            <li>Home</li>
            <li>List anime</li>
          </ul>
          <input type="text" placeholder='Search anime or movie' className='searchBar' />
        </nav>
        
        <section className='explore'>
          <h2>Explore</h2>
          <p className='title'>What are you gonna watch today?</p>
          <div className='banner'>
            <img src={selectedMovie.image} alt={selectedMovie.movieName} />
              <div className='banner-info'>
                <h1>{selectedMovie.movieName}</h1>
                <p>{selectedMovie.description}</p>          
              </div>
          </div>
        </section>

        <section className='new-release'>
          <h3>New Release</h3>
          <div className='movie-grid'>
            {movieData.data.map((movie) => (
              <div 
              key={movie.id}
              className='movie-card'
              onClick={() => setselectedMovie(movie)}
              >
                <div className='movie-poster'>
                <img src={movie.image} alt={movie.movieName} />
                <div className='card-overlay'>
                  <p>Episode {movie.episode}</p>
                </div> 
              </div> 
              
              <h4 className='movie-title'>{movie.movieName}</h4>
              </div>
            ))}
          </div>
        </section>
      </div>
  )
}

export default App
