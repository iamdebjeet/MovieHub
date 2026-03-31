import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Movie } from '../_models/movie';
import { ResponseApi } from '../_models/responseApi';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private API_URL: string = 'http://www.omdbapi.com/?';
  private API_KEY: string = '&apikey=8d24c1ab';

  constructor(private http : HttpClient) { }

  getMovies(searchString: string): Observable<Movie[]>{
    return this.http.get<ResponseApi>(`${this.API_URL}&s=${searchString}${this.API_KEY}`).pipe(
      map(Response => {
        return Response.Search;
      })
    )
  }

  getMovie(id: string) {
    return this.http.get<Movie>(`${this.API_URL}i=${id}${this.API_KEY}`).pipe(
      map(Response =>{
        return Response;
      })
    )
  }
}
