// my.js - 我的页面逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 更新购物车数量
    updateCartCount();
    
    // 设置底部导航激活状态
    setActiveNav('my');
});

// 设置底部导航激活状态
function setActiveNav(currentPage) {
    // 移除所有导航项的激活状态
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('text-orange-500');
        item.classList.add('text-gray-500');
    });
    
    // 为当前页面导航项添加激活状态
    const navItems = document.querySelectorAll('.nav-item');
    const navPaths = ['index.html', 'my-orders.html', 'my.html'];
    
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href && href.includes(currentPage)) {
            item.classList.remove('text-gray-500');
            item.classList.add('text-orange-500');
        }
    });
}