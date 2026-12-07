import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { API_BASE_URL } from '../config/api.config';
import { ShipmentStatus } from '../models/requests';

export const TRACKING_NOT_CONNECTED_MESSAGE =
  'Le suivi est réservé aux clients autorisés et le portail Kyao Nexus n’est pas encore connecté à ce site.';

/** Contrat : GET {API_BASE_URL}/shipments/{reference} → ShipmentStatus. */
@Injectable({ providedIn: 'root' })
export class ShipmentTrackingService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_BASE_URL);

  track(reference: string): Observable<ShipmentStatus> {
    if (!this.baseUrl) {
      return throwError(() => new Error(TRACKING_NOT_CONNECTED_MESSAGE));
    }
    return this.http.get<ShipmentStatus>(
      `${this.baseUrl}/shipments/${encodeURIComponent(reference)}`,
    );
  }
}
