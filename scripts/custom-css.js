const crypto = require('crypto')
const fs = require('fs')
const path = require('path')

// 根据主题版本与样式配置生成稳定版本号，穿透 Cloudflare / 浏览器对 CSS 的长效缓存
function getCssVersion() {
    const hash = crypto.createHash('md5')
    try {
        const keepPkg = require('hexo-theme-keep/package.json')
        hash.update(keepPkg.version || '')
    } catch (_) {}
    try {
        hash.update(fs.readFileSync(path.join(hexo.base_dir, '_config.yml'), 'utf8'))
    } catch (_) {}
    try {
        hash.update(fs.readFileSync(path.join(hexo.source_dir, 'css/custom.css'), 'utf8'))
    } catch (_) {}
    return hash.digest('hex').slice(0, 8)
}

// 注入自定义 CSS 到页面
hexo.extend.injector.register(
    'head_end',
    () => {
        return `
  <link rel="stylesheet" href="/css/custom.css">
  `
    },
    'default'
)

// 为本站样式表附加版本指纹，避免主题切换或修改样式后命中 CDN 旧缓存
hexo.extend.filter.register(
    'after_render:html',
    (html) => {
        const v = getCssVersion()
        return html
            .replace(/href="\/css\/style\.css"/g, `href="/css/style.css?v=${v}"`)
            .replace(/href="\/css\/custom\.css"/g, `href="/css/custom.css?v=${v}"`)
    },
    20
)
