import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { ContactRequest, QuoteRequest, SubmissionReceipt } from '../models/requests';

export const NOT_CONNECTED_MESSAGE =
  'Aucun service d’envoi n’est encore connecté à ce site.';

@Injectable({ providedIn: 'root' })
export class InquiryService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  submitContact(request: ContactRequest): Observable<SubmissionReceipt> {
    return this.post('/contact-requests', request);
  }

  submitQuote(request: QuoteRequest): Observable<SubmissionReceipt> {
    return this.post('/quote-requests', request);
  }

  private post(path: string, body: unknown): Observable<SubmissionReceipt> {
    if (!this.baseUrl) {
      return throwError(() => new Error(NOT_CONNECTED_MESSAGE));
    }
    return this.http.post<SubmissionReceipt>(`${this.baseUrl}${path}`, body);
  }
}
