import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { FormGroup, FormGroupDirective, ReactiveFormsModule } from '@angular/forms';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

export type SelectType = {
  value: string;
  viewValue: string;
};

@Component({
  selector: 'app-child',
  imports: [ReactiveFormsModule, MatFormField, MatLabel, MatInputModule, MatSelectModule],
  templateUrl: './child.html',
  styleUrl: './child.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Child {
  readonly formGroupName = input<string>('');
  childForm!: FormGroup;
  rootFormGroup = inject(FormGroupDirective);

  // get list of addressTypes
  addressTypes: SelectType[] = [
    { value: '0', viewValue: 'Primary' },
    { value: '1', viewValue: 'Billing' },
    { value: '2', viewValue: 'Shipping' },
  ];

  ngOnInit(): void {
    this.childForm = this.rootFormGroup.control.get(this.formGroupName()) as FormGroup;
  }
}
