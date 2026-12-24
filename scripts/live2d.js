// 通过纯前端 CDN 注入 Live2D 看板娘（0 npm 依赖，替代已停更的 hexo-helper-live2d）
hexo.extend.injector.register(
    'body_end',
    () => {
        return `
  <script>
    (function () {
      if (window.__l2dInitialized) return;
      window.__l2dInitialized = true;
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/live2d-widget@3.1.4/lib/L2Dwidget.min.js';
      s.async = true;
      s.onload = function () {
        if (window.L2Dwidget) {
          window.L2Dwidget.init({
            model: {
              jsonPath: 'https://cdn.jsdelivr.net/npm/live2d-widget-model-shizuku@1.0.5/assets/shizuku.model.json'
            },
            display: {
              position: 'right',
              width: 150,
              height: 300
            },
            mobile: {
              show: false
            },
            react: {
              opacity: 0.9
            }
          });
        }
      };
      document.body.appendChild(s);
    })();
  </script>
  `
    },
    'default'
)
