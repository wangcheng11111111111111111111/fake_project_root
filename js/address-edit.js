// address-edit.js - 地址编辑页面逻辑

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 检查是添加还是编辑地址
    const urlParams = new URLSearchParams(window.location.search);
    const addressIndex = urlParams.get('index');
    
    if (addressIndex !== null) {
        // 编辑地址
        document.getElementById('page-title').textContent = '编辑地址';
        loadAddressData(parseInt(addressIndex));
    } else {
        // 添加地址
        document.getElementById('page-title').textContent = '添加地址';
    }
    
    // 绑定保存事件
    bindSaveEvent(addressIndex);
});

// 加载地址数据（编辑模式）
function loadAddressData(index) {
    const addressList = getAddressList();
    const address = addressList[index];
    
    if (address) {
        // 填充表单数据
        document.getElementById('name').value = address.name;
        document.getElementById('phone').value = address.phone;
        document.getElementById('area').value = address.area;
        document.getElementById('detail').value = address.detail;
        document.getElementById('set-default').checked = address.isDefault;
    }
}

// 绑定保存事件
function bindSaveEvent(addressIndex) {
    document.getElementById('save-address').addEventListener('click', function() {
        // 获取表单数据
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const area = document.getElementById('area').value.trim();
        const detail = document.getElementById('detail').value.trim();
        const isDefault = document.getElementById('set-default').checked;
        
        // 验证表单数据
        if (!name) {
            alert('请输入收货人姓名');
            return;
        }
        
        if (!phone) {
            alert('请输入联系电话');
            return;
        }
        
        // 验证手机号格式（11位数字）
        if (!/^[0-9]{11}$/.test(phone)) {
            alert('请输入正确的11位手机号码');
            return;
        }
        
        if (!area) {
            alert('请输入所在地区');
            return;
        }
        
        if (!detail) {
            alert('请输入详细地址');
            return;
        }
        
        // 创建地址对象
        const address = {
            name: name,
            phone: phone,
            area: area,
            detail: detail,
            isDefault: isDefault
        };
        
        if (addressIndex === null) {
            // 添加新地址
            addNewAddress(address);
        } else {
            // 更新现有地址
            updateAddress(parseInt(addressIndex), address);
        }
    });
}

// 添加新地址
function addNewAddress(address) {
    const addressList = getAddressList();
    
    // 如果设置为默认地址，需要将其他地址的默认状态取消
    if (address.isDefault) {
        addressList.forEach(addr => {
            addr.isDefault = false;
        });
    } else if (addressList.length === 0) {
        // 如果是第一个地址，自动设为默认地址
        address.isDefault = true;
    }
    
    // 添加新地址
    addressList.push(address);
    
    // 保存地址列表
    saveAddressList(addressList);
    
    // 返回地址管理页面
    window.location.href = './addresses.html';
}

// 更新现有地址
function updateAddress(index, address) {
    const addressList = getAddressList();
    
    if (addressList[index]) {
        // 如果设置为默认地址，需要将其他地址的默认状态取消
        if (address.isDefault) {
            addressList.forEach((addr, i) => {
                if (i !== index) {
                    addr.isDefault = false;
                }
            });
        }
        
        // 更新地址
        addressList[index] = address;
        
        // 保存地址列表
        saveAddressList(addressList);
        
        // 返回地址管理页面
        window.location.href = './addresses.html';
    }
}