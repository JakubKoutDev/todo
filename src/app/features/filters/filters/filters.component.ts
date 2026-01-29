import {Component, Input, } from '@angular/core';
import {MatChipListbox, MatChipOption} from '@angular/material/chips';
import {FilterCriteria} from "../../../core/model/type/filter-criteria.type";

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
  readonly filterOptions: FilterCriteria[] = ['All', 'Active', 'Completed'];

  @Input({ required: true })
  filter!: () => FilterCriteria;

  @Input({ required: true })
  setFilter!: (value: FilterCriteria) => void;
}
