import { Opening } from '@/models';
import { HttpClient, HttpResourceRef, httpResource } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.development';

@Injectable({
    providedIn: 'root',
})
export class PracticeService {
    private readonly _http = inject(HttpClient);

    getOpeningsResource(): HttpResourceRef<Opening[]> {
        return [] as any;
        return httpResource<Opening[]>(() => ({
            url: `${environment.apiUrl}/opening`,
            defaultValue: [],
        }));
    }

    getOpenings(): Observable<Opening[]> {
        const url = `${environment.apiUrl}/opening`;
        return this._http.get<Opening[]>(url);
    }

    saveOpening(opening: Opening[]): Observable<Opening> {
        const url = `${environment.apiUrl}/opening`;
        return this._http.post<Opening>(url, opening);
    }

    deleteOpening(openingId: number) {
        const url = `${environment.apiUrl}/opening/${openingId}`;
        return this._http.delete<void>(url);
    }
}
