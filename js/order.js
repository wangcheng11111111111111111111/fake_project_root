// order.js - 订单确认页逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 加载订单商品列表
    loadOrderItems();
    
    // 加载地址信息
    loadAddress();
    
    // 绑定事件
    bindOrderEvents();
});

// 加载订单商品列表
function loadOrderItems() {
    const cartList = getCartList();
    const orderItemsContainer = document.getElementById('order-items');
    
    if (cartList.length > 0) {
        let orderHTML = '';
        let totalPrice = 0;
        
        cartList.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;
            
            orderHTML += `
                <div class="flex items-center justify-between p-3 border-b border-gray-200">
                    <div>
                        <h3 class="font-medium">${item.name}</h3>
                        <p class="text-gray-600 text-sm">规格: ${item.spec} × ${item.quantity}</p>
                    </div>
                    <span>¥${formatPrice(itemTotal)}</span>
                </div>
            `;
        });
        
        // 添加总计
        orderHTML += `
            <div class="flex justify-between p-3 border-t border-gray-200 font-bold">
                <span>小计</span>
                <span>¥${formatPrice(totalPrice)}</span>
            </div>
        `;
        
        orderItemsContainer.innerHTML = orderHTML;
        
        // 应用满减优惠：满30减5
        const discount = totalPrice >= 30 ? 5 : 0;
        const finalPrice = totalPrice - discount;
        
        document.getElementById('order-total').textContent = formatPrice(finalPrice);
    } else {
        // 如果购物车为空，跳转回购物车页面
        window.location.href = './cart.html';
    }
}

// 加载地址信息
function loadAddress() {
    const defaultAddress = getDefaultAddress();
    const addressElement = document.getElementById('selected-address');
    
    if (defaultAddress) {
        addressElement.innerHTML = `
            <p class="font-medium">${defaultAddress.name} <span class="text-orange-500 ml-2">默认</span></p>
            <p class="text-gray-600 text-sm mt-1">${defaultAddress.phone}</p>
            <p class="text-gray-600 text-sm">${defaultAddress.area} ${defaultAddress.detail}</p>
        `;
    } else {
        addressElement.innerHTML = `
            <p class="font-medium">选择收货地址</p>
            <p class="text-gray-600 text-sm mt-1">请添加收货地址</p>
        `;
    }
}

// 绑定订单页面事件
function bindOrderEvents() {
    // 提交订单
    document.getElementById('submit-order').addEventListener('click', function() {
        // 检查是否有收货地址
        const defaultAddress = getDefaultAddress();
        if (!defaultAddress) {
            alert('请先添加收货地址');
            return;
        }
        
        // 获取支付方式
        const paymentType = document.querySelector('input[name="payment"]:checked').value;
        
        // 获取购物车列表和计算总价
        const cartList = getCartList();
        let totalPrice = 0;
        cartList.forEach(item => {
            totalPrice += item.price * item.quantity;
        });
        
        // 应用满减优惠：满30减5
        const discount = totalPrice >= 30 ? 5 : 0;
        const finalPrice = totalPrice - discount;
        
        // 创建订单对象
        const newOrder = {
            orderId: generateOrderId(),
            createTime: getCurrentTimeString(),
            address: defaultAddress,
            paymentType: paymentType,
            goodsList: cartList,
            totalPrice: finalPrice,
            status: '已完成'
        };
        
        // 获取现有订单列表
        const orderList = getOrderList();
        
        // 添加新订单
        orderList.push(newOrder);
        
        // 保存订单列表
        saveOrderList(orderList);
        
        // 清空购物车
        saveCartList([]);
        
        // 跳转到订单成功页
        window.location.href = './order-success.html?orderId=' + newOrder.orderId;
    });
}