import { Component, OnInit } from '@angular/core';
import { UserService } from '../../_services/user.service';
import { UtenteResponseDTO, UtenteUpdateRequestDTO } from '../../_models/user';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../_services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  currentUser: UtenteResponseDTO | null = null;
  profileForm: FormGroup;
  editMode: boolean = false;
  isLoading: boolean = false;

  constructor(
    private userService: UserService,
    private fb: FormBuilder,
    private authService: AuthService,
    private toastr: ToastrService
  ) {
    this.profileForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      nome: ['', Validators.maxLength(50)],
      cognome: ['', Validators.maxLength(50)],
      newPassword: ['', Validators.minLength(6)]
    });
  }

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    this.isLoading = true;
    this.userService.getMyDetails().subscribe({
      next: (data) => {
        this.currentUser = data;
        this.profileForm.patchValue({
          username: data.username,
          email: data.email,
          nome: data.nome || '',
          cognome: data.cognome || ''
        });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading profile:', err);
        this.toastr.error('Impossibile caricare il profilo');
        this.isLoading = false;
      }
    });
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
    if (!this.editMode) {
      this.resetForm();
    }
  }

  resetForm(): void {
    if (this.currentUser) {
      this.profileForm.reset({
        username: this.currentUser.username,
        email: this.currentUser.email,
        nome: this.currentUser.nome || '',
        cognome: this.currentUser.cognome || '',
        newPassword: ''
      });
    }
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      this.isLoading = true;
      const updateRequest: UtenteUpdateRequestDTO = {
        username: this.profileForm.value.username,
        email: this.profileForm.value.email,
        nome: this.profileForm.value.nome || undefined,
        cognome: this.profileForm.value.cognome || undefined,
        newPassword: this.profileForm.value.newPassword || undefined
      };

      this.userService.updateMyDetails(updateRequest).subscribe({
        next: (data) => {
          this.currentUser = data;
          this.editMode = false;
          this.authService.updateCurrentUser(data);
          this.toastr.success('Profilo aggiornato con successo!');
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Error updating profile:', err);
          this.toastr.error(err.error?.message || 'Errore durante l\'aggiornamento');
          this.isLoading = false;
        }
      });
    } else {
      this.profileForm.markAllAsTouched();
    }
  }

  get username() { return this.profileForm.get('username'); }
  get email() { return this.profileForm.get('email'); }
  get nome() { return this.profileForm.get('nome'); }
  get cognome() { return this.profileForm.get('cognome'); }
  get newPassword() { return this.profileForm.get('newPassword'); }
}
