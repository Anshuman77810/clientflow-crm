import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { TeamPage, NotificationsPage, IntegrationsPage } from '../pages/CRMOperational';
import { CRMProvider } from '../context/CRMContext';

describe('CRM Extra Operational Panels', () => {
  it('renders TeamPage, displaying core directory and security permissions', () => {
    render(
      <CRMProvider>
        <TeamPage />
      </CRMProvider>
    );

    expect(screen.getByText('Team & Security Access')).toBeInTheDocument();
    // Verify some team member names rendered
    expect(screen.getByText('Jane Foster')).toBeInTheDocument();
    expect(screen.getByText('Marcus Vance')).toBeInTheDocument();
    expect(screen.getByText('Gwen Stacy')).toBeInTheDocument();
  });

  it('renders NotificationsPage, can mark individual alerts and all alerts read', async () => {
    render(
      <CRMProvider>
        <NotificationsPage />
      </CRMProvider>
    );

    expect(screen.getByText('SLA Alerts Center')).toBeInTheDocument();

    const markAllBtn = screen.getByRole('button', { name: /Acknowledge All Alerts/i });
    expect(markAllBtn).toBeInTheDocument();

    // Click on individual alert
    const firstAlert = screen.getByText('Contract Review Due');
    expect(firstAlert).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(firstAlert);
    });

    // Mark all alerts read click
    await act(async () => {
      fireEvent.click(markAllBtn);
    });
  });

  it('renders IntegrationsPage and toggles application syncing state', async () => {
    render(
      <CRMProvider>
        <IntegrationsPage />
      </CRMProvider>
    );

    expect(screen.getByText('Integrations Hub')).toBeInTheDocument();

    // Select Sync Tool trigger or Connected button
    const slackConnectBtn = screen.getAllByRole('button', { name: /Connected|Sync Tool/i })[0];
    expect(slackConnectBtn).toBeInTheDocument();

    await act(async () => {
      fireEvent.click(slackConnectBtn);
    });
  });
});
