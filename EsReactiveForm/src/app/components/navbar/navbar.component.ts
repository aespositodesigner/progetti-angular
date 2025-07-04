import {Component, Inject} from '@angular/core';
import {AuthService} from "@auth0/auth0-angular";
import {DOCUMENT} from "@angular/common";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent
{
  constructor(public _auth: AuthService, @Inject(DOCUMENT) private doc: Document) { }

  get returnToUrl(): string
  {
    return this.doc.location.origin;
  }
}


