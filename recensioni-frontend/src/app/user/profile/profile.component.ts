import { Component, OnInit } from '@angular/core';
import { UserService } from '../../_services/user.service';
import { UtenteResponseDTO, UtenteUpdateRequestDTO } from '../../_models/auth';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../_services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  currentUser: UtenteResponseDTO | null = null;
  profileForm: FormGroup;
  editMode: boolean = false;
  message: string = '';
  isError: boolean = false;

  constructor(
    private userService: UserService,
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.profileForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      nome: [''],
      cognome: [''],
      newPassword: ['']
    });
  }

  ngOnInit(): void {
    this.loadMyDetails();
  }

  loadMyDetails(): void {
    this.userService.getMyDetails().subscribe({
      next: (data) => {
        this.currentUser = data;
        this.profileForm.patchValue({
          username: data.username,
          email: data.email,
          nome: data.nome,
          cognome: data.cognome
        });
      },
      error: (err) => {
        console.error('Errore nel caricamento del profilo:', err);
        this.message = 'Impossibile caricare i dettagli del profilo.';
        this.isError = true;
      }
    });
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
    if (!this.editMode && this.currentUser) {
      this.profileForm.patchValue({
        username: this.currentUser.username,
        email: this.currentUser.email,
        nome: this.currentUser.nome,
        cognome: this.currentUser.cognome,
        newPassword: ''
      });
    }
  }

  onSubmit(): void {
    if (this.profileForm.valid) {
      const updateRequest: UtenteUpdateRequestDTO = {
        username: this.profileForm.value.username,
        email: this.profileForm.value.email,
        nome: this.profileForm.value.nome,
        cognome: this.profileForm.value.cognome,
        newPassword: this.profileForm.value.newPassword || undefined
      };

      this.userService.updateMyDetails(updateRequest).subscribe({
        next: (data) => {
          this.currentUser = data;
          this.message = 'Profilo aggiornato con successo!';
          this.isError = false;
          this.editMode = false;
          this.profileForm.get('newPassword')?.reset();
          this.authService.updateCurrentUser(this.currentUser);
        },
        error: (err) => {
          console.error('Errore durante l\'aggiornamento:', err);
          this.message = err.error?.message || 'Errore durante l\'aggiornamento del profilo.';
          this.isError = true;
        }
      });
    } else {
      this.message = 'Correggi gli errori nel form.';
      this.isError = true;
    }
  }
}
