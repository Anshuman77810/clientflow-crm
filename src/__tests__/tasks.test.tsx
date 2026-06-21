import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TasksPage } from '../pages/CRMOperational';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Tasks Planner Page', () => {
  it('renders daily task planner UI', () => {
    render(
      <CRMProvider>
        <TasksPage />
      </CRMProvider>
    );

    expect(screen.getByText('Daily Tasks Planner')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Draft custom contract SLA/i)).toBeInTheDocument();
    expect(screen.getByText('Queue New Assignment')).toBeInTheDocument();
  });

  it('allows user inputs for task definitions', () => {
    render(
      <CRMProvider>
        <TasksPage />
      </CRMProvider>
    );

    const titleInput = screen.getByPlaceholderText(/Draft custom contract SLA/i) as HTMLInputElement;
    fireEvent.change(titleInput, { target: { value: 'Follow up on Enterprise Customer SLA' } });

    expect(titleInput.value).toBe('Follow up on Enterprise Customer SLA');
  });

  it('renders priority status queues correctly', () => {
    render(
      <CRMProvider>
        <TasksPage />
      </CRMProvider>
    );

    expect(screen.getByText('Priority')).toBeInTheDocument();
    expect(screen.getByText('Department')).toBeInTheDocument();
  });
});
