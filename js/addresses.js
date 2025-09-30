// addresses.js - 地址管理页面逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 加载地址列表
    loadAddressList();
});

// 加载地址列表
function loadAddressList() {
    const addressList = getAddressList();
    const addressesContainer = document.getElementById('addresses-container');
    
    if (addressList.length > 0) {
        let addressesHTML = '';
        
        addressList.forEach((address, index) => {
            addressesHTML += `
                <div class="bg-white rounded-lg p-4 shadow">
                    <div class="flex justify-between items-start">
                        <div>
                            <div class="flex items-center">
                                <span class="font-bold">${address.name}</span>
                                ${address.isDefault ? '<span class="ml-2 bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">默认</span>' : ''}
                            </div>
                            <p class="text-gray-600 mt-1">${address.phone}</p>
                            <p class="text-gray-600">${address.area} ${address.detail}</p>
                        </div>
                        <div class="flex space-x-2">
                            <button onclick="editAddress(${index})" class="text-blue-500">编辑</button>
                            <button onclick="deleteAddress(${index})" class="text-red-500">删除</button>
                        </div>
                    </div>
                </div>
            `;
        });
        
        addressesContainer.innerHTML = addressesHTML;
    } else {
        addressesContainer.innerHTML = `
            <div class="bg-white rounded-lg p-8 text-center">
                <svg class="w-16 h-16 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                </svg>
                <h3 class="text-lg font-medium mt-4">暂无地址</h3>
                <p class="text-gray-500 mt-2">快去添加收货地址吧</p>
            </div>
        `;
    }
}

// 编辑地址
function editAddress(index) {
    // 跳转到地址编辑页，传递地址索引
    window.location.href = `./address-edit.html?index=${index}`;
}

// 删除地址
function deleteAddress(index) {
    // 确认删除
    if (confirm('确定要删除这个地址吗？')) {
        const addressList = getAddressList();
        
        if (addressList[index]) {
            // 如果要删除的是默认地址，需要先设置其他地址为默认地址
            if (addressList[index].isDefault) {
                // 查找其他地址并设置第一个为默认地址
                const otherAddress = addressList.find((addr, i) => i !== index);
                if (otherAddress) {
                    otherAddress.isDefault = true;
                }
            }
            
            // 删除地址
            addressList.splice(index, 1);
            
            // 保存地址列表
            saveAddressList(addressList);
            
            // 重新加载地址列表
            loadAddressList();
        }
    }
}

// 全局函数供HTML使用
window.editAddress = editAddress;
window.deleteAddress = deleteAddress;