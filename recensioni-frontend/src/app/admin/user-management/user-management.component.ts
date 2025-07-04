import { Component, OnInit } from '@angular/core';
import { UserService } from '../../_services/user.service';
import {UtenteCreateRequestDTO, UtenteUpdateRequestDTO } from '../../_models/auth';
import {UtenteResponseDTO} from '../../_models/user';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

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
  message: string = '';
  isError: boolean = false;

  constructor(
    private userService: UserService,
    private fb: FormBuilder
  ) {
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      password: [''],
      nome: [''],
      cognome: [''],
      ruolo: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        console.error('Errore nel caricamento degli utenti:', err);
        this.message = 'Impossibile caricare la lista degli utenti.';
        this.isError = true;
      }
    });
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
    this.userForm.get('password')?.setValidators(Validators.required);
    this.userForm.get('password')?.updateValueAndValidity();
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      this.message = 'Correggi gli errori nel form.';
      this.isError = true;
      return;
    }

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
        next: (res) => {
          this.message = 'Utente aggiornato con successo!';
          this.isError = false;
          this.loadUsers();
          this.createNewUser();
        },
        error: (err) => {
          console.error('Errore nell\'aggiornamento utente:', err);
          this.message = err.error?.message || 'Errore durante l\'aggiornamento dell\'utente.';
          this.isError = true;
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
        next: (res) => {
          this.message = 'Utente creato con successo!';
          this.isError = false;
          this.loadUsers();
          this.createNewUser();
        },
        error: (err) => {
          console.error('Errore nella creazione utente:', err);
          this.message = err.error?.message || 'Errore durante la creazione dell\'utente.';
          this.isError = true;
        }
      });
    }
  }

  deleteUser(id: number): void {
    if (confirm('Sei sicuro di voler eliminare questo utente?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.message = 'Utente eliminato con successo!';
          this.isError = false;
          this.loadUsers();
          this.createNewUser();
        },
        error: (err) => {
          console.error('Errore nell\'eliminazione utente:', err);
          this.message = err.error?.message || 'Errore durante l\'eliminazione dell\'utente.';
          this.isError = true;
        }
      });
    }
  }
}
