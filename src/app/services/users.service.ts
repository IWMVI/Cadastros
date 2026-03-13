import { Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class UsersService {
  private readonly usersList: any = [
    {
      name: "Usuário 1",
      username: "usuario1",
      email: "usuario1@example.com",
      password: "senha1",
      birthDate: "01/12/1990",
      state: 13,
      musics: [
        { title: "Música 1", band: "Banda A", genre: "8", isFavorite: false },
        { title: "Música 2", band: "Banda B", genre: "9", isFavorite: true },
        { title: "Música 3", band: "Banda C", genre: "10", isFavorite: false },
      ],
    },
    {
      name: "Usuário 2",
      username: "usuario2",
      email: "usuario2@example.com",
      password: "senha2",
      birthDate: "01/01/1995",
      state: 5,
      musics: [
        { title: "Música 4", band: "Banda D", genre: "11", isFavorite: true },
        { title: "Música 5", band: "Banda E", genre: "12", isFavorite: false },
        { title: "Música 6", band: "Banda F", genre: "13", isFavorite: true },
      ],
    },
    {
      name: "Usuário 3",
      username: "usuario3",
      email: "usuario3@example.com",
      password: "senha3",
      birthDate: "01/01/1990",
      state: 13,
      musics: [
        { title: "Música 7", band: "Banda G", genre: "14", isFavorite: true },
        { title: "Música 8", band: "Banda H", genre: "15", isFavorite: false },
        { title: "Música 9", band: "Banda I", genre: "16", isFavorite: true },
      ],
    },
  ];

  getUsers(): Observable<any> {
    // Simula uma chamada assíncrona para obter os usuários
    return new Observable((observer) => {
      setTimeout(() => {
        observer.next(this.usersList);
        observer.complete();
      }, 3000);
    });
  }
}
