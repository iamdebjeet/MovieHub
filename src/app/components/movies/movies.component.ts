import { Component, OnInit } from '@angular/core';
import { Movie } from 'src/app/_models/movie';
import { MovieService } from 'src/app/_services/movie.service';
import { NotiflixService } from 'src/app/_services/notiflix.service';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.css']
})
export class MoviesComponent implements OnInit {
  movies: Movie[] = [];
  constructor(private movieService: MovieService, private notiflixService: NotiflixService) { }

  ngOnInit(): void {
  }

  getMovies(searchString: string){
    this.notiflixService.showLoader();
    this.movieService.getMovies(searchString).subscribe((movie: Movie[]) => {
      console.log(movie);
      if (movie == undefined || movie.length == 0) {
        this.notiflixService.showReport('No Movies Found', 'No movies found for the given search string.', 'info');
      }
      this.movies = movie;
      this.notiflixService.success('Movies fetched successfully');
      this.notiflixService.hideLoader();
    }, (error) => {
      this.notiflixService.hideLoader();
      this.notiflixService.error('Error fetching movies');
    });
  }

}
