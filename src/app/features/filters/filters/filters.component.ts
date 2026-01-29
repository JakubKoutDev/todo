import { Component } from '@angular/core';
import {MatChip, MatChipListbox, MatChipOption, MatChipSet} from '@angular/material/chips';

@Component({
  selector: 'app-filters',
  imports: [
    MatChipOption,
    MatChipListbox
  ],
  templateUrl: './filters.component.html',
  styleUrl: './filters.component.scss'
})
export class FiltersComponent {
  readonly filterOptions: string[] = ['All', 'Active', 'Completed'];
  selectedFilter = 'All'
}
