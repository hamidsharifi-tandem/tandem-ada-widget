import { WidgetConfig } from './types';
import './index.css';
import './styles/accessibility.css';

declare global {
  interface Window {
    tandemADA: {
      init: (config?: WidgetConfig) => void;
    };
  }
}

const createContainer = () => {
  const container = document.createElement('div');
  container.id = 'tandem-ada-root';
  document.body.appendChild(container);
  return container;
};

const initWidget = async (config?: WidgetConfig) => {
  try {
    const container = createContainer();

    const { createRoot } = await import('react-dom/client');
    const { default: WidgetOnly } = await import('./WidgetOnly');

    const root = createRoot(container);
    root.render(
      <WidgetOnly config={config} />
    );
  } catch (error) {
    console.error('Failed to initialize Tandem ADA widget:', error);
  }
};

// Initialize the global tandemADA object
window.tandemADA = {
  init: initWidget
};