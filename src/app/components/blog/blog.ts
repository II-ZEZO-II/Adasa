import { NgClass } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

export interface Author {
  name: string;
  avatar: string;
  role: string;
}
export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: Author;
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

@Component({
  selector: 'app-blog',
  imports: [NgClass, FormsModule],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  private http = inject(HttpClient);

  posts: Post[] = [];
  filteredPosts: Post[] = [];
  selectedCategory: string = 'all';
  ngOnInit() {
    this.http.get<any>('/posts.json').subscribe({
      next: (res) => {
        this.posts = res.posts;
        this.filteredPosts = res.posts;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  filterPosts(category: string) {
    this.selectedCategory = category;

    if (category === 'all') {
      this.filteredPosts = this.posts;
    } else {
      this.filteredPosts = this.posts.filter(
        (post) => post.category === category,
      );
    }
  }

  searchTerm: string = '';
  searchPosts() {
    let filtered = this.posts;

    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(
        (post) => post.category === this.selectedCategory,
      );
    }
    if (this.searchTerm.trim()) {
      filtered = filtered.filter(
        (post) =>
          post.title.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }

    this.filteredPosts = filtered;
  }

  viewMode: 'grid' | 'list' = 'grid';
  setGrid() {
    this.viewMode = 'grid';
  }
  setList() {
    this.viewMode = 'list';
  }
}