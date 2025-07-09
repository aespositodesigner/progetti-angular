import { Component, OnInit } from '@angular/core';
import { UserService } from '../../_services/user.service';
import {UtenteResponseDTO, Ruolo, UtenteCreateRequestDTO, UtenteUpdateRequestDTO} from '../../_models/user';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-user-management',
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent implements OnInit {
  users: UtenteResponseDTO[] = [];
  selectedUser: UtenteResponseDTO | null = null;
  userForm: FormGroup;
  isEditMode: boolean = false;
  isLoading: boolean = false;
  ruoli: Ruolo[] = ['ADMIN', 'IMPIEGATO', 'CLIENTE'];

  constructor(
    private userService: UserService,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private router: Router
  ) {
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]],
      nome: ['', Validators.maxLength(50)],
      cognome: ['', Validators.maxLength(50)],
      ruolo: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Errore nel caricamento degli utenti:', err);
        this.toastr.error('Impossibile caricare la lista degli utenti');
        this.isLoading = false;
      }
    });
  }

  cancelAndGoBack(): void
  {
    this.router.navigate(['/admin/users']);
    this.router.navigate(['/products']);
  }

  selectUser(user: UtenteResponseDTO): void {
    this.selectedUser = { ...user };
    this.isEditMode = true;
    this.userForm.patchValue({
      username: user.username,
      email: user.email,
      nome: user.nome,
      cognome: user.cognome,
      ruolo: user.ruolo,
      password: ''
    });
    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.updateValueAndValidity();
  }

  createNewUser(): void {
    this.selectedUser = null;
    this.isEditMode = false;
    this.userForm.reset();
    this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    this.userForm.get('password')?.updateValueAndValidity();
    this.userForm.get('ruolo')?.setValue('CLIENTE');
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      this.toastr.error('Correggi gli errori nel form');
      return;
    }

    this.isLoading = true;

    if (this.isEditMode && this.selectedUser) {
      const updateRequest: UtenteUpdateRequestDTO = {
        username: this.userForm.value.username,
        email: this.userForm.value.email,
        nome: this.userForm.value.nome,
        cognome: this.userForm.value.cognome,
        ruolo: this.userForm.value.ruolo,
        newPassword: this.userForm.value.password || undefined
      };

      this.userService.updateUser(this.selectedUser.id, updateRequest).subscribe({
        next: () => {
          this.toastr.success('Utente aggiornato con successo');
          this.loadUsers();
          this.createNewUser();
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Errore nell\'aggiornamento utente:', err);
          this.toastr.error(err.error?.message || 'Errore durante l\'aggiornamento');
          this.isLoading = false;
        }
      });
    } else {
      const createRequest: UtenteCreateRequestDTO = {
        username: this.userForm.value.username,
        email: this.userForm.value.email,
        password: this.userForm.value.password,
        nome: this.userForm.value.nome,
        cognome: this.userForm.value.cognome,
        ruolo: this.userForm.value.ruolo
      };

      this.userService.createUser(createRequest).subscribe({
        next: () => {
          this.toastr.success('Utente creato con successo');
          this.loadUsers();
          this.createNewUser();
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Errore nella creazione utente:', err);
          this.toastr.error(err.error?.message || 'Errore durante la creazione');
          this.isLoading = false;
        }
      });
    }
  }

  deleteUser(id: number): void {
    if (confirm('Sei sicuro di voler eliminare questo utente?')) {
      this.isLoading = true;
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.toastr.success('Utente eliminato con successo');
          this.loadUsers();
          this.createNewUser();
          this.isLoading = false;
        },
        error: (err) => {
          console.error('Errore nell\'eliminazione utente:', err);
          this.toastr.error(err.error?.message || 'Errore durante l\'eliminazione');
          this.isLoading = false;
        }
      });
    }
  }

  get username() { return this.userForm.get('username'); }
  get email() { return this.userForm.get('email'); }
  get password() { return this.userForm.get('password'); }
  get ruolo() { return this.userForm.get('ruolo'); }
}
