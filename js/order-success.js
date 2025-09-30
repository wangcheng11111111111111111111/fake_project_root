// order-success.js - 订单成功页逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 显示订单号
    displayOrderId();
});

// 显示订单号
function displayOrderId() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId');
    
    if (orderId) {
        document.getElementById('order-id').textContent = orderId;
    } else {
        // 如果没有订单号，跳转回首页
        window.location.href = './index.html';
    }
}