import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Movie } from 'src/app/_models/movie';
import { MovieService } from 'src/app/_services/movie.service';
import { NotiflixService } from 'src/app/_services/notiflix.service';

@Component({
  selector: 'app-movies-details',
  templateUrl: './movies-details.component.html',
  styleUrls: ['./movies-details.component.css']
})
export class MoviesDetailsComponent implements OnInit {
  movie: Movie;
  constructor(private movieservice: MovieService, private route: ActivatedRoute, private notiflixService: NotiflixService) { }

  ngOnInit(): void {
    this.loadMovie();
  }

  loadMovie() {
    this.notiflixService.showLoader();
    this.movieservice.getMovie(this.route.snapshot.paramMap.get('id')).subscribe(movie => {
      this.movie = movie;
      console.log(movie);
      this.notiflixService.success('Movie details fetched successfully');
      this.notiflixService.hideLoader();
    }, error => {
      console.error('Error fetching movie details:', error);
      this.notiflixService.error('Error fetching movie details');
      this.notiflixService.hideLoader();
    });
  }

}
