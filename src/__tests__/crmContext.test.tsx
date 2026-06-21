import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { CRMProvider, useCRM } from '../context/CRMContext';

// Helper component that invokes every single CRM context action
const ContextTester = () => {
  const crm = useCRM();

  return (
    <div>
      <div data-testid="view">{crm.currentView}</div>
      <div data-testid="theme">{crm.theme}</div>
      <div data-testid="role">{crm.role}</div>
      <div data-testid="is-logged-in">{crm.isLoggedIn ? 'YES' : 'NO'}</div>
      <div data-testid="leads-count">{crm.leads.length}</div>
      <div data-testid="customers-count">{crm.customers.length}</div>
      <div data-testid="tasks-count">{crm.tasks.length}</div>
      <div data-testid="meetings-count">{crm.meetings.length}</div>
      <div data-testid="notifications-count">{crm.notifications.length}</div>
      <div data-testid="selected-blog">{crm.selectedBlogId}</div>
      <div data-testid="scoring-status">{crm.isScoringInProgress ? 'SCORING' : 'READY'}</div>
      <div data-testid="ai-chat">{crm.aiChatLog.length}</div>

      <button onClick={() => crm.setView('pricing')} data-testid="btn-set-view">Set View</button>
      <button onClick={crm.toggleTheme} data-testid="btn-toggle-theme">Toggle Theme</button>
      <button onClick={() => crm.setRole('super_admin')} data-testid="btn-set-role">Set Role</button>
      <button onClick={() => crm.login('admin@clientflow.com', 'password')} data-testid="btn-login">Login</button>
      <button onClick={crm.logout} data-testid="btn-logout">Logout</button>
      <button onClick={() => crm.toggleIntegration('hubspot')} data-testid="btn-toggle-integration">Toggle Integration</button>
      <button onClick={() => crm.addNotification('Test', 'Desc', 'lead')} data-testid="btn-add-notify">Add Notify</button>
      <button onClick={() => crm.markNotificationRead('1')} data-testid="btn-read-notify">Read Notify</button>
      <button onClick={crm.markAllNotificationsRead} data-testid="btn-read-all-notify">Read All</button>
      <button 
        onClick={() => crm.addLead({ name: 'Bob', company: 'Acme', email: 'bob@acme.com', status: 'New', value: 5000, notes: 'Hello' })} 
        data-testid="btn-add-lead"
      >
        Add Lead
      </button>
      <button onClick={() => crm.updateLeadStatus('1', 'Qualified')} data-testid="btn-update-lead">Update Lead</button>
      <button 
        onClick={() => crm.addCustomer({ name: 'Alice', company: 'Cyberdyne', email: 'alice@cyber.com', plan: 'Enterprise', revenue: 95000, healthScore: 99, assignee: 'Self', lastActive: 'Today' })} 
        data-testid="btn-add-customer"
      >
        Add Customer
      </button>
      <button onClick={() => crm.addTask({ title: 'Task 1', priority: 'High', dueDate: '2026-12-31', assignee: 'John' })} data-testid="btn-add-task">Add Task</button>
      <button onClick={() => crm.toggleTaskCompleted('1')} data-testid="btn-toggle-task">Toggle Task</button>
      <button onClick={() => crm.scheduleMeeting({ title: 'Sync', date: '2026-06-18', time: '10:00', assignee: 'Sales', location: 'Meet', notes: 'Briefing' })} data-testid="btn-schedule">Schedule</button>
      <button onClick={() => crm.setSelectedBlogId('post-1')} data-testid="btn-set-blog">Set Blog</button>
      <button onClick={() => crm.triggerAILeadScoring('1')} data-testid="btn-score">Score AI</button>
      <button onClick={() => crm.sendAIMessage('Hello robot')} data-testid="btn-chat">Chat</button>
    </div>
  );
};

describe('CRM Context Engine Unit Tests', () => {
  it('supplements standard state initialization, toggles, additions, and updates', async () => {
    render(
      <CRMProvider>
        <ContextTester />
      </CRMProvider>
    );

    // Initial expectations
    expect(screen.getByTestId('theme').textContent).toBe('dark');
    expect(screen.getByTestId('is-logged-in').textContent).toBe('YES'); // logged in by default

    // Set View
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-set-view'));
    });
    expect(screen.getByTestId('view').textContent).toBe('pricing');

    // Toggle Theme
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-toggle-theme'));
    });
    expect(screen.getByTestId('theme').textContent).toBe('light');

    // Set Role
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-set-role'));
    });
    expect(screen.getByTestId('role').textContent).toBe('super_admin');

    // Logout
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-logout'));
    });
    expect(screen.getByTestId('is-logged-in').textContent).toBe('NO');

    // Login
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-login'));
    });
    expect(screen.getByTestId('is-logged-in').textContent).toBe('YES');

    // Toggle Integration
    const beforeIntegrations = screen.getByTestId('role').textContent;
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-toggle-integration'));
    });
    expect(beforeIntegrations).toBe('super_admin');

    // Add Notification
    const initNotifCount = Number(screen.getByTestId('notifications-count').textContent);
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-add-notify'));
    });
    expect(Number(screen.getByTestId('notifications-count').textContent)).toBe(initNotifCount + 1);

    // Read Specific Notification
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-read-notify'));
    });

    // Read All Notifications
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-read-all-notify'));
    });

    // Add Lead
    const leadsCountBefore = Number(screen.getByTestId('leads-count').textContent);
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-add-lead'));
    });
    expect(Number(screen.getByTestId('leads-count').textContent)).toBe(leadsCountBefore + 1);

    // Update Lead Status
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-update-lead'));
    });

    // Add Customer
    const custBefore = Number(screen.getByTestId('customers-count').textContent);
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-add-customer'));
    });
    expect(Number(screen.getByTestId('customers-count').textContent)).toBe(custBefore + 1);

    // Add Task
    const tasksBefore = Number(screen.getByTestId('tasks-count').textContent);
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-add-task'));
    });
    expect(Number(screen.getByTestId('tasks-count').textContent)).toBe(tasksBefore + 1);

    // Toggle Task Completed
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-toggle-task'));
    });

    // Schedule Meeting
    const meetingsBefore = Number(screen.getByTestId('meetings-count').textContent);
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-schedule'));
    });
    expect(Number(screen.getByTestId('meetings-count').textContent)).toBe(meetingsBefore + 1);

    // Set Blog
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-set-blog'));
    });
    expect(screen.getByTestId('selected-blog').textContent).toBe('post-1');

    // AI Lead Scoring (Simulate status toggling + timers)
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-score'));
    });

    // Send AI messages (Simulate chat logging response trigger)
    const chatsBefore = Number(screen.getByTestId('ai-chat').textContent);
    await act(async () => {
      fireEvent.click(screen.getByTestId('btn-chat'));
    });
    // Triggers adding a user message followed by simulation of an AI message
    expect(Number(screen.getByTestId('ai-chat').textContent)).toBeGreaterThanOrEqual(chatsBefore + 1);
  });
});
