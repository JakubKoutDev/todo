import {ComponentFixture, TestBed} from '@angular/core/testing';

import {FiltersComponent} from './filters.component';
import {FilterCriteria} from "../../../core/model/type/filter-criteria.type";
import {signal} from "@angular/core";

describe('FiltersComponent', () => {
    let component: FiltersComponent;
    let fixture: ComponentFixture<FiltersComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FiltersComponent]
        })
            .compileComponents();

        fixture = TestBed.createComponent(FiltersComponent);
        component = fixture.componentInstance;

        // Providing mock of signal inputs
        const filterSignal = signal<FilterCriteria>("All")
        component.filter = filterSignal
        component.filter.set = filterSignal.set

        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should update the filter signal', () => {
        const filter = signal<FilterCriteria>('All');
        component.filter = filter;

        // simulate what Material would emit
        component.filter.set("Active");

        expect(filter()).toBe('Active');
    });
});
