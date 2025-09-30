// common.js - 公共函数和数据管理
// 模拟菜品数据
const dishes = [
    {
        id: 1,
        name: "宫保鸡丁",
        price: 28,
        image: "https://picsum.photos/400/300?random=1",
        description: "经典川菜，鸡丁鲜嫩，花生香脆，酸甜可口。",
        category: "中餐",
        specs: ["微辣", "特辣"]
    },
    {
        id: 2,
        name: "红烧肉",
        price: 32,
        image: "https://picsum.photos/400/300?random=2",
        description: "肥瘦相间，入口即化，甜而不腻的经典家常菜。",
        category: "中餐",
        specs: ["正常甜度", "少糖"]
    },
    {
        id: 3,
        name: "麻婆豆腐",
        price: 18,
        image: "https://picsum.photos/400/300?random=3",
        description: "麻辣鲜香，豆腐嫩滑，川菜经典之作。",
        category: "中餐",
        specs: ["微麻", "重麻"]
    },
    {
        id: 4,
        name: "北京烤鸭",
        price: 88,
        image: "https://picsum.photos/400/300?random=4",
        description: "皮脆肉嫩，色泽红润，传统京菜代表。",
        category: "中餐",
        specs: ["半只", "整只"]
    },
    {
        id: 5,
        name: "意大利面",
        price: 35,
        image: "https://picsum.photos/400/300?random=5",
        description: "经典意式风味，面条Q弹，搭配浓郁酱汁。",
        category: "西餐",
        specs: ["番茄肉酱", "奶油蘑菇"]
    },
    {
        id: 6,
        name: "牛排",
        price: 78,
        image: "https://picsum.photos/400/300?random=6",
        description: "优质牛肉，外焦内嫩，口感丰富。",
        category: "西餐",
        specs: ["三分熟", "七分熟", "全熟"]
    },
    {
        id: 7,
        name: "凯撒沙拉",
        price: 25,
        image: "https://picsum.photos/400/300?random=7",
        description: "新鲜蔬菜搭配香脆面包丁，健康美味。",
        category: "西餐",
        specs: ["常规", "加鸡胸肉"]
    },
    {
        id: 8,
        name: "薯条",
        price: 15,
        image: "https://picsum.photos/400/300?random=8",
        description: "金黄酥脆，外焦内软，经典快餐小食。",
        category: "西餐",
        specs: ["正常盐", "少盐"]
    },
    {
        id: 9,
        name: "珍珠奶茶",
        price: 16,
        image: "https://picsum.photos/400/300?random=9",
        description: "经典台式奶茶，珍珠Q弹，甜而不腻。",
        category: "奶茶",
        specs: ["正常糖", "半糖", "无糖"]
    },
    {
        id: 10,
        name: "草莓奶昔",
        price: 22,
        image: "https://picsum.photos/400/300?random=10",
        description: "新鲜草莓制作，口感顺滑，果香浓郁。",
        category: "奶茶",
        specs: ["正常冰", "少冰", "去冰"]
    },
    {
        id: 11,
        name: "柠檬绿茶",
        price: 14,
        image: "https://picsum.photos/400/300?random=11",
        description: "清新茶香搭配柠檬酸甜，解腻佳品。",
        category: "奶茶",
        specs: ["正常糖", "半糖", "无糖"]
    },
    {
        id: 12,
        name: "巧克力奶昔",
        price: 24,
        image: "https://picsum.photos/400/300?random=12",
        description: "浓郁巧克力风味，口感丝滑，甜品首选。",
        category: "奶茶",
        specs: ["正常冰", "少冰", "去冰"]
    },
    {
        id: 13,
        name: "炸鸡套餐",
        price: 38,
        image: "https://picsum.photos/400/300?random=13",
        description: "酥脆炸鸡搭配薯条和可乐，经典快餐组合。",
        category: "快餐",
        specs: ["原味", "香辣"]
    },
    {
        id: 14,
        name: "汉堡套餐",
        price: 35,
        image: "https://picsum.photos/400/300?random=14",
        description: "牛肉汉堡搭配薯条和饮料，营养丰富。",
        category: "快餐",
        specs: ["单层", "双层"]
    },
    {
        id: 15,
        name: "三明治",
        price: 20,
        image: "https://picsum.photos/400/300?random=15",
        description: "新鲜蔬菜搭配火腿，营养均衡，方便快捷。",
        category: "快餐",
        specs: ["正常款", "加煎蛋"]
    },
    {
        id: 16,
        name: "炒面",
        price: 18,
        image: "https://picsum.photos/400/300?random=16",
        description: "手工面条，配菜丰富，家常美味。",
        category: "快餐",
        specs: ["清淡", "重口味"]
    }
];

// 模拟用户评价数据
const reviews = [
    {
        id: 1,
        avatar: "https://picsum.photos/50/50?random=101",
        username: "美食达人",
        content: "味道很棒，分量也很足，下次还会再点！",
        rating: 5,
        date: "2025-09-25"
    },
    {
        id: 2,
        avatar: "https://picsum.photos/50/50?random=102",
        username: "吃货小王",
        content: "配送很快，包装也很用心，推荐！",
        rating: 4,
        date: "2025-09-26"
    },
    {
        id: 3,
        avatar: "https://picsum.photos/50/50?random=103",
        username: "美食家李",
        content: "食材很新鲜，口感不错，就是稍微有点咸。",
        rating: 4,
        date: "2025-09-27"
    }
];

// 从LocalStorage获取数据
function getCartList() {
    const cartList = localStorage.getItem('cartList');
    return cartList ? JSON.parse(cartList) : [];
}

function getOrderList() {
    const orderList = localStorage.getItem('orderList');
    return orderList ? JSON.parse(orderList) : [];
}

function getAddressList() {
    const addressList = localStorage.getItem('addressList');
    return addressList ? JSON.parse(addressList) : [];
}

// 保存数据到LocalStorage
function saveCartList(cartList) {
    localStorage.setItem('cartList', JSON.stringify(cartList));
    updateCartCount();
}

function saveOrderList(orderList) {
    localStorage.setItem('orderList', JSON.stringify(orderList));
}

function saveAddressList(addressList) {
    localStorage.setItem('addressList', JSON.stringify(addressList));
}

// 更新购物车数量
function updateCartCount() {
    const cartList = getCartList();
    let totalCount = 0;
    
    cartList.forEach(item => {
        totalCount += item.quantity;
    });
    
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalCount;
        cartCountElement.style.display = totalCount > 0 ? 'flex' : 'none';
    }
}

// 格式化价格
function formatPrice(price) {
    return price.toFixed(2);
}

// 显示提示消息
function showNotification(message) {
    // 创建提示元素
    const notification = document.createElement('div');
    notification.className = 'fixed top-20 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 fade-in';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // 2秒后自动移除
    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// 生成订单号（OD+年份后4位+月份2位+日期2位+6位随机数）
function generateOrderId() {
    const now = new Date();
    const year = now.getFullYear().toString().substr(-4);
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = Math.floor(100000 + Math.random() * 900000).toString();
    
    return `OD${year}${month}${day}${random}`;
}

// 获取当前时间字符串（格式：YYYY-MM-DD HH:mm:ss）
function getCurrentTimeString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// 获取默认地址
function getDefaultAddress() {
    const addresses = getAddressList();
    return addresses.find(addr => addr.isDefault) || addresses[0] || null;
}

// 页面加载完成后更新购物车数量
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        dishes,
        reviews,
        getCartList,
        getOrderList,
        getAddressList,
        saveCartList,
        saveOrderList,
        saveAddressList,
        updateCartCount,
        formatPrice,
        showNotification,
        generateOrderId,
        getCurrentTimeString,
        getDefaultAddress
    };
}