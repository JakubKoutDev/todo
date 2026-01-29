import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DialogComponent} from './dialog.component';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {IDialogData} from '../../../core/model/interface/dialog-data.interface';

const MAT_DIALOG_MOCK_CONTENT: IDialogData = {title: "Name already exists", message: "Test message", confirmText: "OK", cancelText: "Cancel"}

describe('DialogComponent', () => {
  let component: DialogComponent;
  let fixture: ComponentFixture<DialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DialogComponent],
      providers: [
        {provide: MatDialogRef, useValue: {close: jasmine.createSpy("close")}},
        {provide: MAT_DIALOG_DATA, useValue: MAT_DIALOG_MOCK_CONTENT},
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(DialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title, message and buttons from dialog data', () => {
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.mat-mdc-dialog-title')?.textContent?.trim()).toBe(MAT_DIALOG_MOCK_CONTENT.title);

    expect(compiled.querySelector('mat-dialog-content')?.textContent?.trim())
      .toBe(MAT_DIALOG_MOCK_CONTENT.message);

    expect(compiled.querySelector('#cancel-button')?.textContent?.trim())
      .toBe(MAT_DIALOG_MOCK_CONTENT.cancelText);

    expect(compiled.querySelector('#confirm-button')?.textContent?.trim())
      .toBe(MAT_DIALOG_MOCK_CONTENT.confirmText);
  });

  it('should not render cancel button when cancelText is not provided via dialog data', async () => {
    TestBed.resetTestingModule();

    await TestBed.configureTestingModule({
      imports: [DialogComponent],
      providers: [
        {provide: MatDialogRef, useValue: {close: jasmine.createSpy('close')}},
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            title: 'Test',
            message: 'Test',
            confirmText: 'OK',
          }
        }
      ]
    }).compileComponents();

    const noCancelButtonfixture = TestBed.createComponent(DialogComponent);
    noCancelButtonfixture.detectChanges();

    expect(noCancelButtonfixture.nativeElement.querySelector('#cancel-button'))
      .toBeNull();
  });

  it('should close dialog with true on confirm', () => {
    component.confirm()
    expect(component.dialogRef.close).toHaveBeenCalledWith(true);
  });

  it('should close dialog with false on cancel', () => {
    component.cancel()
    expect(component.dialogRef.close).toHaveBeenCalledWith(false);
  });

});

