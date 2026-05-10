import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-about-us',
  imports: [RouterLink],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {
  private http = inject(HttpClient);

  posts: any[] = [];
  ngOnInit() {
    this.http.get<any>('/posts.json').subscribe({
      next: (res) => {
        console.log(res.posts);
        this.posts = res.posts;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
