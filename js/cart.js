// cart.js - 购物车页面逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 加载购物车列表
    loadCartList();
    
    // 绑定事件
    bindCartEvents();
});

// 加载购物车列表
function loadCartList() {
    const cartList = getCartList();
    
    if (cartList.length > 0) {
        // 显示购物车项目
        const cartItemsContainer = document.getElementById('cart-items');
        
        let cartHTML = '';
        cartList.forEach((item, index) => {
            cartHTML += `
                <div class="bg-white rounded-lg p-4 shadow flex items-center" data-index="${index}">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-md mr-4">
                    <div class="flex-1">
                        <h3 class="font-bold">${item.name}</h3>
                        <p class="text-gray-600 text-sm">规格: ${item.spec}</p>
                        <p class="text-orange-500 font-bold">¥${item.price}</p>
                    </div>
                    <div class="flex items-center">
                        <button class="decrease-btn bg-gray-200 text-gray-700 w-8 h-8 rounded-full">-</button>
                        <span class="mx-2 text-lg">${item.quantity}</span>
                        <button class="increase-btn bg-gray-200 text-gray-700 w-8 h-8 rounded-full">+</button>
                    </div>
                    <button class="delete-btn ml-4 text-red-500">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                        </svg>
                    </button>
                </div>
            `;
        });
        
        cartItemsContainer.innerHTML = cartHTML;
        
        // 显示操作栏
        document.getElementById('cart-actions').classList.remove('hidden');
        
        // 绑定购物车项目事件
        bindCartItemEvents();
        
        // 计算并显示总价格
        updateTotalPrice();
    } else {
        // 显示空购物车状态
        document.getElementById('cart-items').innerHTML = '';
        document.getElementById('empty-cart').classList.remove('hidden');
        document.getElementById('cart-actions').classList.add('hidden');
    }
}

// 绑定购物车项目事件
function bindCartItemEvents() {
    // 数量减少按钮
    document.querySelectorAll('.decrease-btn').forEach(button => {
        button.addEventListener('click', function() {
            const itemIndex = parseInt(this.closest('[data-index]').getAttribute('data-index'));
            updateItemQuantity(itemIndex, -1);
        });
    });
    
    // 数量增加按钮
    document.querySelectorAll('.increase-btn').forEach(button => {
        button.addEventListener('click', function() {
            const itemIndex = parseInt(this.closest('[data-index]').getAttribute('data-index'));
            updateItemQuantity(itemIndex, 1);
        });
    });
    
    // 删除按钮
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            const itemIndex = parseInt(this.closest('[data-index]').getAttribute('data-index'));
            deleteCartItem(itemIndex);
        });
    });
}

// 更新商品数量
function updateItemQuantity(itemIndex, change) {
    const cartList = getCartList();
    
    if (cartList[itemIndex]) {
        const newQuantity = cartList[itemIndex].quantity + change;
        
        if (newQuantity <= 0) {
            // 如果数量小于等于0，删除商品
            deleteCartItem(itemIndex);
        } else {
            // 更新数量
            cartList[itemIndex].quantity = newQuantity;
            
            // 保存购物车列表
            saveCartList(cartList);
            
            // 重新加载购物车列表
            loadCartList();
        }
    }
}

// 删除购物车商品
function deleteCartItem(itemIndex) {
    // 确认删除
    if (confirm('确定要删除该商品吗？')) {
        const cartList = getCartList();
        
        if (cartList[itemIndex]) {
            // 移除商品
            cartList.splice(itemIndex, 1);
            
            // 保存购物车列表
            saveCartList(cartList);
            
            // 重新加载购物车列表
            loadCartList();
            
            // 更新购物车数量
            updateCartCount();
        }
    }
}

// 计算并更新总价格
function updateTotalPrice() {
    const cartList = getCartList();
    let totalPrice = 0;
    
    cartList.forEach(item => {
        totalPrice += item.price * item.quantity;
    });
    
    // 模拟满减优惠：满30减5
    const discount = totalPrice >= 30 ? 5 : 0;
    const finalPrice = totalPrice - discount;
    
    document.getElementById('total-price').textContent = formatPrice(finalPrice);
}

// 绑定购物车页面事件
function bindCartEvents() {
    // 清空购物车
    document.getElementById('clear-cart').addEventListener('click', function() {
        if (confirm('确定要清空购物车吗？')) {
            // 清空购物车
            saveCartList([]);
            
            // 重新加载购物车列表
            loadCartList();
            
            // 更新购物车数量
            updateCartCount();
        }
    });
    
    // 去结算
    document.getElementById('checkout').addEventListener('click', function() {
        // 检查购物车是否为空
        const cartList = getCartList();
        if (cartList.length === 0) {
            alert('购物车为空，请先添加商品');
            return;
        }
        
        // 跳转到订单确认页
        window.location.href = './order.html';
    });
}