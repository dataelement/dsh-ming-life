import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// 外部字体和地图样式加载缓慢时，先用本地样式显示档案。
for (const link of document.querySelectorAll('link[data-optional-style]')) {
  const enable = () => { link.media = 'all'; };
  if (link.sheet) enable();
  else link.addEventListener('load', enable, { once: true });
}
