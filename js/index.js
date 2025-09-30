// index.js - 首页逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 加载菜品列表
    loadDishList();
    
    // 绑定分类按钮事件
    bindCategoryEvents();
    
    // 更新购物车数量
    updateCartCount();
});

// 加载菜品列表
function loadDishList(category = 'all') {
    const dishesContainer = document.getElementById('dishes-container');
    let filteredDishes;
    
    if (category === 'all') {
        filteredDishes = dishes;
    } else {
        filteredDishes = dishes.filter(dish => dish.category === category);
    }
    
    // 生成菜品卡片HTML
    let dishesHTML = '';
    filteredDishes.forEach(dish => {
        dishesHTML += `
            <div class="dish-card bg-white rounded-lg shadow overflow-hidden">
                <div class="relative">
                    <img src="${dish.image}" alt="${dish.name}" class="w-full h-48 object-cover">
                    <div class="discount-tag">推荐</div>
                </div>
                <div class="p-4">
                    <h3 class="font-bold text-lg mb-1">${dish.name}</h3>
                    <p class="text-gray-600 text-sm mb-2">${dish.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-orange-500 font-bold">¥${dish.price}</span>
                        <button onclick="addToCart(${dish.id}, '${dish.specs[0]}')" class="bg-orange-500 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-600 transition duration-300">
                            加入购物车
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
    
    dishesContainer.innerHTML = dishesHTML;
}

// 绑定分类按钮事件
function bindCategoryEvents() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的激活状态
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // 为当前按钮添加激活状态
            this.classList.add('active');
            
            // 加载对应分类的菜品
            const category = this.getAttribute('data-category');
            loadDishList(category);
        });
    });
}

// 添加到购物车
function addToCart(dishId, spec) {
    // 获取购物车列表
    const cartList = getCartList();
    
    // 查找菜品是否已存在
    const existingItem = cartList.find(item => item.id === dishId && item.spec === spec);
    
    if (existingItem) {
        // 如果存在，增加数量
        existingItem.quantity += 1;
    } else {
        // 如果不存在，添加新项
        const dish = dishes.find(d => d.id === dishId);
        if (dish) {
            cartList.push({
                id: dish.id,
                name: dish.name,
                price: dish.price,
                image: dish.image,
                spec: spec,
                quantity: 1
            });
        }
    }
    
    // 保存购物车列表
    saveCartList(cartList);
    
    // 显示提示
    showNotification('添加成功');
    
    // 更新购物车数量
    updateCartCount();
}

// 全局函数供HTML使用
window.addToCart = addToCart;