// my-orders.js - 我的订单页面逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 加载订单列表
    loadOrderList();
});

// 加载订单列表
function loadOrderList() {
    const orderList = getOrderList();
    const ordersContainer = document.getElementById('orders-container');
    
    if (orderList.length > 0) {
        // 按时间倒序排列订单
        const sortedOrders = orderList.sort((a, b) => new Date(b.createTime) - new Date(a.createTime));
        
        let ordersHTML = '';
        sortedOrders.forEach(order => {
            ordersHTML += `
                <div class="bg-white rounded-lg p-4 shadow">
                    <div class="flex justify-between items-center mb-3">
                        <div>
                            <span class="font-bold">订单号: ${order.orderId}</span>
                            <span class="order-status status-completed ml-2">已完成</span>
                        </div>
                        <span class="text-gray-500">${order.createTime.split(' ')[0]}</span>
                    </div>
                    <div class="flex justify-between items-center">
                        <div>
                            <p class="text-gray-600">${order.goodsList.length} 件商品</p>
                            <p class="text-gray-500 text-sm mt-1">${order.address.name} ${order.address.phone}</p>
                            <p class="text-gray-500 text-sm">${order.address.area} ${order.address.detail}</p>
                        </div>
                        <div class="text-right">
                            <p class="font-bold">¥${formatPrice(order.totalPrice)}</p>
                            <p class="text-gray-500 text-sm">${order.paymentType === 'wechat' ? '微信支付' : '支付宝支付'}</p>
                        </div>
                    </div>
                </div>
            `;
        });
        
        ordersContainer.innerHTML = ordersHTML;
        
        // 隐藏空订单状态
        document.getElementById('empty-orders').classList.add('hidden');
    } else {
        // 显示空订单状态
        ordersContainer.innerHTML = '';
        document.getElementById('empty-orders').classList.remove('hidden');
    }
}