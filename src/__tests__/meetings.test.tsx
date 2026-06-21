import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SalesCalendarPage } from '../pages/CRMOperational';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Meetings/Calendar Page', () => {
  it('renders calendar workspace and scheduling layout', () => {
    render(
      <CRMProvider>
        <SalesCalendarPage />
      </CRMProvider>
    );

    expect(screen.getByText('Advanced Sales Calendar')).toBeInTheDocument();
    expect(screen.getByText('Sync New Session')).toBeInTheDocument();
  });

  it('allows user inputs for booking meetings and submits successfully', async () => {
    render(
      <CRMProvider>
        <SalesCalendarPage />
      </CRMProvider>
    );

    const titleInput = screen.getByPlaceholderText(/Wayne Ent Security Review/i) as HTMLInputElement;
    const clientInput = screen.getByPlaceholderText(/Oliver Queen/i) as HTMLInputElement;

    fireEvent.change(titleInput, { target: { value: 'Acme QBR' } });
    fireEvent.change(clientInput, { target: { value: 'John Doe' } });

    expect(titleInput.value).toBe('Acme QBR');
    expect(clientInput.value).toBe('John Doe');

    // Change date and time inputs
    const form = titleInput.closest('form')!;
    const dateInput = form.querySelector('input[type="date"]') as HTMLInputElement;
    const timeInput = screen.getByPlaceholderText('10:00 AM') as HTMLInputElement;

    fireEvent.change(dateInput, { target: { value: '2026-06-25' } });
    fireEvent.change(timeInput, { target: { value: '02:00 PM' } });

    expect(dateInput.value).toBe('2026-06-25');
    expect(timeInput.value).toBe('02:00 PM');

    // Select hosts and platforms
    const platformSelect = form.querySelector('select') as HTMLSelectElement;
    fireEvent.change(platformSelect, { target: { value: 'Zoom' } });
    expect(platformSelect.value).toBe('Zoom');
    
    // Submit form
    await React.act(async () => {
      fireEvent.submit(form);
    });

    // Verification fields clean up on success
    expect(titleInput.value).toBe('');
    expect(clientInput.value).toBe('');
  });

  it('renders platform types selector options', () => {
    render(
      <CRMProvider>
        <SalesCalendarPage />
      </CRMProvider>
    );

    expect(screen.getByText('Conferencing Platform')).toBeInTheDocument();
  });
});
