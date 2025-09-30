// dish-detail.js - 菜品详情页逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取URL参数中的菜品ID
    const urlParams = new URLSearchParams(window.location.search);
    const dishId = parseInt(urlParams.get('id'));
    
    if (dishId) {
        // 加载菜品详情
        loadDishDetail(dishId);
        
        // 绑定事件
        bindEvents(dishId);
    } else {
        // 如果没有菜品ID，跳转回首页
        window.location.href = './index.html';
    }
});

// 加载菜品详情
function loadDishDetail(dishId) {
    const dish = dishes.find(d => d.id === dishId);
    
    if (dish) {
        // 填充菜品基本信息
        document.getElementById('dish-image').src = dish.image;
        document.getElementById('dish-image').alt = dish.name;
        document.getElementById('dish-name').textContent = dish.name;
        document.getElementById('dish-price').textContent = dish.price;
        document.getElementById('dish-description').textContent = dish.description;
        
        // 生成规格选择
        const specsContainer = document.getElementById('specifications');
        let specsHTML = '';
        
        dish.specs.forEach((spec, index) => {
            specsHTML += `
                <label class="flex items-center p-3 border border-gray-200 rounded-lg ${index === 0 ? 'bg-orange-50 border-orange-300' : ''}">
                    <input type="radio" name="spec" value="${spec}" class="mr-3" ${index === 0 ? 'checked' : ''}>
                    <span>${spec}</span>
                </label>
            `;
        });
        
        specsContainer.innerHTML = specsHTML;
        
        // 生成评价
        const reviewsContainer = document.getElementById('reviews');
        let reviewsHTML = '';
        
        reviews.forEach(review => {
            reviewsHTML += `
                <div class="flex items-start">
                    <img src="${review.avatar}" alt="${review.username}" class="w-10 h-10 rounded-full mr-3">
                    <div class="flex-1">
                        <div class="flex justify-between">
                            <span class="font-medium">${review.username}</span>
                            <span class="text-gray-500 text-sm">${review.date}</span>
                        </div>
                        <div class="flex items-center mt-1">
                            ${generateStars(review.rating)}
                        </div>
                        <p class="text-gray-700 mt-2">${review.content}</p>
                    </div>
                </div>
            `;
        });
        
        reviewsContainer.innerHTML = reviewsHTML;
    } else {
        // 如果菜品不存在，跳转回首页
        window.location.href = './index.html';
    }
}

// 生成星星评分
function generateStars(rating) {
    let starsHTML = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHTML += '<svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>';
        } else {
            starsHTML += '<svg class="w-5 h-5 text-gray-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>';
        }
    }
    return starsHTML;
}

// 绑定事件
function bindEvents(dishId) {
    // 数量调整
    let quantity = 1;
    document.getElementById('quantity').textContent = quantity;
    
    document.getElementById('decrease-quantity').addEventListener('click', function() {
        if (quantity > 1) {
            quantity--;
            document.getElementById('quantity').textContent = quantity;
        }
    });
    
    document.getElementById('increase-quantity').addEventListener('click', function() {
        quantity++;
        document.getElementById('quantity').textContent = quantity;
    });
    
    // 添加到购物车
    document.getElementById('add-to-cart').addEventListener('click', function() {
        // 获取选中的规格
        const selectedSpec = document.querySelector('input[name="spec"]:checked').value;
        
        // 获取购物车列表
        const cartList = getCartList();
        
        // 查找菜品是否已存在（相同ID和规格）
        const existingItem = cartList.find(item => item.id === dishId && item.spec === selectedSpec);
        
        if (existingItem) {
            // 如果存在，增加数量
            existingItem.quantity += quantity;
        } else {
            // 如果不存在，添加新项
            const dish = dishes.find(d => d.id === dishId);
            if (dish) {
                cartList.push({
                    id: dish.id,
                    name: dish.name,
                    price: dish.price,
                    image: dish.image,
                    spec: selectedSpec,
                    quantity: quantity
                });
            }
        }
        
        // 保存购物车列表
        saveCartList(cartList);
        
        // 显示提示
        showNotification('添加成功');
        
        // 更新购物车数量
        updateCartCount();
        
        // 重置数量
        quantity = 1;
        document.getElementById('quantity').textContent = quantity;
    });
}