import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

describe('Counter Application Tests', () => {

    test('TC-001: should increase counter from 0 to 1', () => {
        render(<App />);

        fireEvent.click(screen.getByRole('button', { name: 'Increment' }));

        expect(screen.getByText('Count: 1')).toBeInTheDocument();
    });

    test('TC-002: should decrease counter from 0 to -1', () => {
        render(<App />);

        fireEvent.click(screen.getByRole('button', { name: 'Decrement' }));

        expect(screen.getByText('Count: -1')).toBeInTheDocument();
    });

    test('TC-003: should reset counter to 0', () => {
        render(<App />);

        const increment = screen.getByRole('button', { name: 'Increment' });

        fireEvent.click(increment);
        fireEvent.click(increment);
        fireEvent.click(increment);

        expect(screen.getByText('Count: 3')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Reset' }));

        expect(screen.getByText('Count: 0')).toBeInTheDocument();
    });

    test('TC-004: should display 2 after multiple actions', () => {
        render(<App />);

        const increment = screen.getByRole('button', { name: 'Increment' });
        const decrement = screen.getByRole('button', { name: 'Decrement' });

        fireEvent.click(increment);
        fireEvent.click(increment);
        fireEvent.click(decrement);
        fireEvent.click(increment);

        expect(screen.getByText('Count: 2')).toBeInTheDocument();
    });

});