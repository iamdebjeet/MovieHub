import { Injectable } from '@angular/core';
import * as Notiflix from 'notiflix';

@Injectable({
  providedIn: 'root'
})
export class NotiflixService {

  constructor() {
    this.initConfig();
  }

  private initConfig() {
    Notiflix.Notify.init({
      position: 'right-top',
      timeout: 3000,
      clickToClose: true
    });

    Notiflix.Loading.init({
      svgSize: '80px',
      svgColor: '#FFD700',
      messageColor: '#FFD700',
      backgroundColor: 'rgba(0,0,0,0.8)'
    });
  }

  // 🔔 Notify Methods
  success(message: string) {
    Notiflix.Notify.success(message);
  }

  error(message: string) {
    Notiflix.Notify.failure(message);
  }

  warning(message: string) {
    Notiflix.Notify.warning(message);
  }

  info(message: string) {
    Notiflix.Notify.info(message);
  }

  // ⏳ Loader Methods
  showLoader(message: string = 'Loading...') {
    Notiflix.Loading.standard(message);
  }

  hideLoader() {
    Notiflix.Loading.remove();
  }

  showReport(title: string, message: string, type: 'success' | 'error' | 'warning' | 'info') {
    Notiflix.Report[type](title, message);
  }
}
