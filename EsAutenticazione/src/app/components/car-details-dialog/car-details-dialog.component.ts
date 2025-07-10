import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AutomobileDTO } from '../../models/automobile.interface';

@Component({
  selector: 'app-car-details-dialog',
  templateUrl: './car-details-dialog.component.html',
  styleUrls: ['./car-details-dialog.component.css']
})
export class CarDetailsDialogComponent implements OnInit {
  car: AutomobileDTO;

  constructor(
    public dialogRef: MatDialogRef<CarDetailsDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AutomobileDTO
  ) {
    this.car = data;
  }

  ngOnInit(): void
  {

  }

  onClose(): void {
    this.dialogRef.close();
  }
}
