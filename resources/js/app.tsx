import '../css/app.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import Index from './pages/Desktop/Index';

const root = document.getElementById('root');
if (root) {
    createRoot(root).render(
        <StrictMode>
            <Index />
        </StrictMode>,
    );
}
