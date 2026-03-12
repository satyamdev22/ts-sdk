import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { PostService } from '../../services/post.service';
import { Post } from '../../models/post.model';

@Component({
  selector: 'app-post-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.scss'
})
export class PostFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private postService = inject(PostService);

  postForm!: FormGroup;
  isEditMode = false;
  postId: number | null = null;
  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      body: ['', [Validators.required, Validators.minLength(10)]],
      userId: [1, [Validators.required, Validators.min(1)]]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.postId = +id;
      this.loadPost(+id);
    }
  }

  loadPost(id: number): void {
    this.loading = true;
    this.postService.getById(id).subscribe({
      next: (post) => {
        this.postForm.patchValue({
          title: post.title,
          body: post.body,
          userId: post.userId
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load post';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onSubmit(): void {
    if (this.postForm.valid) {
      this.loading = true;
      this.error = null;

      if (this.isEditMode && this.postId) {
        this.postService.update(this.postId, this.postForm.value).subscribe({
          next: () => {
            this.router.navigate(['/posts']);
          },
          error: (err) => {
            this.error = 'Failed to update post';
            this.loading = false;
            console.error(err);
          }
        });
      } else {
        this.postService.create(this.postForm.value).subscribe({
          next: () => {
            this.router.navigate(['/posts']);
          },
          error: (err) => {
            this.error = 'Failed to create post';
            this.loading = false;
            console.error(err);
          }
        });
      }
    }
  }

  cancel(): void {
    this.router.navigate(['/posts']);
  }
}

