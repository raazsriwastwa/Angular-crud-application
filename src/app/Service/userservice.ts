import { Usermodel } from '../Model/user';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { inject, Inject, Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class Userservice {
  constructor(){}
private API_Url="http://localhost:3000/users";
http = inject(HttpClient);
  getUser(): Observable<Usermodel[]> {
    return this.http.get<Usermodel[]>(this.API_Url);
  }
  addUser(user: Usermodel): Observable<Usermodel> {
    return this.http.post<Usermodel>(this.API_Url, user);

  }
  upadateData(userD: Usermodel): Observable<Usermodel> {
    debugger;
    return this.http.put<Usermodel>(`${this.API_Url}/${userD.id}`, userD);
  }
deleteData(userID:number):Observable<void>{
return this.http.delete<void>(`${this.API_Url}/${userID}`);

}
}
