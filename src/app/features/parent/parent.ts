import { JsonPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { Child } from '../../ui/child/child';

@Component({
  selector: 'app-parent',
  imports: [ReactiveFormsModule, MatInput, MatLabel, MatFormField, Child, JsonPipe],
  templateUrl: './parent.html',
  styleUrl: './parent.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Parent {
  private formBuilder = inject(FormBuilder);
  protected parentForm = this.formBuilder.group({
    name: [''],
    description: [''],
    addressType: this.formBuilder.group({
      value: [null],
      postcode: [''],
    }),
  });
}
