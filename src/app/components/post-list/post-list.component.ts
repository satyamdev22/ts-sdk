import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.scss'
})
export class PostListComponent implements OnInit {
  private postService = inject(PostService);
  posts: Post[] = [];
  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.loading = true;
    this.error = null;
    this.postService.getAll().subscribe({
      next: (data) => {
        this.posts = data.slice(0, 20); // Limit to 20 for demo
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load posts';
        this.loading = false;
        console.error(err);
      }
    });
  }

  deletePost(id: number): void {
    if (confirm('Are you sure you want to delete this post?')) {
      this.postService.delete(id).subscribe({
        next: () => {
          this.posts = this.posts.filter(p => p.id !== id);
        },
        error: (err) => {
          this.error = 'Failed to delete post';
          console.error(err);
        }
      });
    }
  }
}

