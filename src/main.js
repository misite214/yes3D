import './style.css'
import javascriptLogo from './javascript.svg'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

// 设置默认Vite界面（可选显示）
document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${javascriptLogo}" class="logo vanilla" alt="JavaScript logo" />
    </a>
    <h1>3D Art Science Museum</h1>
    <div class="card">
      <button id="counter" type="button"></button>
    </div>
    <p class="read-the-docs">
      点击3D场景可播放背景音乐，使用鼠标拖拽旋转视角，滚轮缩放
    </p>
  </div>
`

setupCounter(document.querySelector('#counter'))

// 等待DOM和所有库加载完成后初始化场景
window.addEventListener('load', () => {
  // 检查必要的库是否加载成功
  if (typeof THREE === 'undefined') {
    showError('Three.js库加载失败');
    return;
  }
  
  if (typeof Howl === 'undefined') {
    showError('Howler音频库加载失败');
    return;
  }
  
  // 开始初始化场景
  initMuseumScene();
});


