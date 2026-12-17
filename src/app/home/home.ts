import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxDatePickerComponent } from '@infragistics/igniteui-angular/date-picker';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxDatePickerComponent],
})
export class Home {}
