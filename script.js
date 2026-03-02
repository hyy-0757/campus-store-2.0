// script.js - 校园便利店（完整版 - 带用户登录和订单归属显示）
document.addEventListener('DOMContentLoaded', function() {
    "use strict";
    
    // ========== DOM元素获取 ==========
    const pages = {
        home: document.getElementById('home-page'),
        checkout: document.getElementById('checkout-page'),
        admin: document.getElementById('admin-page'),
        myOrders: document.getElementById('my-orders-page')
    };
    
    const toast = document.getElementById('toast');
    
    // 购物车相关DOM
    const cartPage = document.getElementById('cart-page');
    const cartIcon = document.getElementById('cart-icon');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsList = document.getElementById('cart-items-list');
    const cartBadge = document.getElementById('cart-badge');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartPageTotal = document.getElementById('cart-page-total');
    const cartCheckoutBtn = document.getElementById('cart-checkout-btn');
    const cartPageCheckoutBtn = document.getElementById('cart-page-checkout-btn');
    const clearCartBtn = document.getElementById('clear-cart-btn');
    
    // 结算页面相关DOM
    const dormBuilding = document.getElementById('dorm-building');
    const dormNumber = document.getElementById('dorm-number');
    const phoneNumber = document.getElementById('phone-number');
    const checkoutRemarks = document.getElementById('checkout-remarks');
    const checkoutTotalPrice = document.getElementById('checkout-total-price');
    const confirmPaymentBtn = document.getElementById('confirm-payment-btn');
    const wechatPay = document.getElementById('wechat-pay');
    const alipayPay = document.getElementById('alipay-pay');
    const backToCartBtn = document.getElementById('back-to-cart-btn');
    const backToHomeFromCheckout = document.getElementById('back-to-home-from-checkout');
    
    // 支付成功弹窗
    const paymentSuccessModal = document.getElementById('payment-success-modal');
    const paymentSuccessClose = document.getElementById('payment-success-close');
    
    // 商品弹窗相关DOM
    const addGoodsModal = document.getElementById('add-goods-modal');
    const cancelAddGoodsBtn = document.getElementById('cancel-add-goods');
    const confirmAddGoodsBtn = document.getElementById('confirm-add-goods');
    const modalTitle = document.getElementById('modal-title');
    const editProductId = document.getElementById('edit-product-id');
    const newGoodsName = document.getElementById('new-goods-name');
    const newGoodsPrice = document.getElementById('new-goods-price');
    const newGoodsStock = document.getElementById('new-goods-stock');
    const newGoodsCategoryLevel1 = document.getElementById('new-goods-category-level1');
    const newGoodsCategoryLevel2 = document.getElementById('new-goods-category-level2');
    const newGoodsImage = document.getElementById('new-goods-image');
    
    // 分类管理相关DOM
    const addCategoryModal = document.getElementById('add-category-modal');
    const categoryModalTitle = document.getElementById('category-modal-title');
    const editCategoryId = document.getElementById('edit-category-id');
    const categoryName = document.getElementById('category-name');
    const cancelAddCategory = document.getElementById('cancel-add-category');
    const confirmAddCategory = document.getElementById('confirm-add-category');
    const addCategoryBtn = document.getElementById('add-category-btn');
    const categoryManagementList = document.getElementById('category-management-list');
    
    // 子分类管理弹窗DOM
    const subcategoryModal = document.getElementById('subcategory-modal');
    const closeSubcategoryModal = document.getElementById('close-subcategory-modal');
    const closeSubcategoryModalBtn = document.getElementById('close-subcategory-modal-btn');
    const subcategoryModalTitle = document.getElementById('subcategory-modal-title');
    const currentParentCategoryId = document.getElementById('current-parent-category-id');
    const currentParentCategoryName = document.getElementById('current-parent-category-name');
    const newSubcategoryName = document.getElementById('new-subcategory-name');
    const addSubcategoryBtn = document.getElementById('add-subcategory-btn');
    const subcategoryList = document.getElementById('subcategory-list');
    
    // 首页相关DOM
    const categoryList = document.getElementById('category-list');
    const productSection = document.getElementById('product-section');
    const productCategoriesContainer = document.getElementById('product-categories-container');
    
    // 管理员页面相关DOM
    const orderList = document.getElementById('order-list');
    const adminProductList = document.getElementById('admin-product-list');
    const logoutAdminBtn = document.getElementById('logout-admin-btn');
    const addProductBtn = document.getElementById('add-product-btn');
    
    // 底部导航相关DOM
    const navItems = document.querySelectorAll('.nav-item');
    
    // 我的订单页面相关DOM
    const customerOrderList = document.getElementById('customer-order-list');
    const ordersMain = document.getElementById('orders-main');
    
    // 管理员导航按钮
    const navOrder = document.getElementById('nav-order');
    const navCategory = document.getElementById('nav-category');
    const navProduct = document.getElementById('nav-product');
    const moduleOrder = document.getElementById('module-order');
    const moduleCategory = document.getElementById('module-category');
    const moduleProduct = document.getElementById('module-product');
    
    // ========== 用户相关变量 ==========
    let currentUser = null;
    let users = [];
    
    // ========== 数据定义 ==========
    let categories = [
        { 
            id: 1, 
            name: '零食速食', 
            children: [
                { id: 11, name: '薯片' },
                { id: 12, name: '饼干' },
                { id: 13, name: '膨化食品' }
            ]
        },
        { 
            id: 2, 
            name: '饮品', 
            children: [
                { id: 21, name: '碳酸饮料' },
                { id: 22, name: '奶茶' },
                { id: 23, name: '果汁' }
            ]
        },
        { 
            id: 3, 
            name: '日用便利', 
            children: [
                { id: 31, name: '洗护用品' },
                { id: 32, name: '纸品' },
                { id: 33, name: '居家小物' }
            ]
        },
        { 
            id: 4, 
            name: '宿舍小物', 
            children: [
                { id: 41, name: '收纳用品' },
                { id: 42, name: '文具' },
                { id: 43, name: '装饰品' }
            ]
        }
    ];
    
    let flatCategories = [];
    let products = [
        { id: 1, name: '薯片', price: 5, stock: 100, category_id: 11, image: 'https://images.pexels.com/photos/1295573/pexels-photo-1295573.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 2, name: '可口可乐经典美味汽水', price: 3.5, stock: 80, category_id: 21, image: 'https://images.pexels.com/photos/2252588/pexels-photo-2252588.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 3, name: '毛巾', price: 10, stock: 50, category_id: 31, image: 'https://images.pexels.com/photos/1106456/pexels-photo-1106456.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 4, name: '台灯', price: 25, stock: 30, category_id: 42, image: 'https://images.pexels.com/photos/303383/pexels-photo-303383.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 5, name: '饼干', price: 4, stock: 120, category_id: 12, image: 'https://images.pexels.com/photos/2928549/pexels-photo-2928549.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
        { id: 6, name: '阿萨姆奶茶', price: 4, stock: 60, category_id: 22, image: 'https://images.pexels.com/photos/4342547/pexels-photo-4342547.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1' },
    ];
    
    let orders = [];
    let selectedProducts = [];
    let isAdmin = false;
    let currentDateFilter = { start: '', end: '' };
    let customerFilter = { status: '全部', date: '' };
    let selectedPayment = '';
    let currentActiveChildId = null;
    let categoryPositions = [];
    let scrollListener = null;
    let isProgrammaticScroll = false;
    
    // ========== 初始化数据 ==========
    function initData() {
        // 加载用户
        loadUsers();
        
        // 加载分类
        const savedCategories = localStorage.getItem('categories');
        if (savedCategories) {
            try {
                categories = JSON.parse(savedCategories);
            } catch (e) {
                console.error('加载分类失败:', e);
            }
        }
        flattenCategories();
        
        // 加载商品
        const savedProducts = localStorage.getItem('products');
        if (savedProducts) {
            try {
                products = JSON.parse(savedProducts);
            } catch (e) {
                console.error('加载商品失败:', e);
            }
        }
        
        // 加载订单
        const savedOrders = localStorage.getItem('orders');
        if (savedOrders) {
            try {
                orders = JSON.parse(savedOrders);
            } catch (e) {
                console.error('加载订单失败:', e);
                orders = [];
            }
        }
    }
    
    function loadUsers() {
        const savedUsers = localStorage.getItem('users');
        if (savedUsers) {
            try {
                users = JSON.parse(savedUsers);
            } catch (e) {
                console.error('解析用户数据失败:', e);
                users = [];
            }
        } else {
            // 默认测试账号
            users = [{ id: 1, username: 'test', password: '123456' }];
            localStorage.setItem('users', JSON.stringify(users));
        }
        console.log('当前用户数据:', users);
    }
    
    function saveUsers() {
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    function checkLoginStatus() {
        const user = localStorage.getItem('currentUser');
        if (user) {
            try {
                currentUser = JSON.parse(user);
                updateUIForLogin();
                return true;
            } catch (e) {
                currentUser = null;
            }
        }
        updateUIForLogout();
        return false;
    }
    
    function updateUIForLogin() {
        const authButtons = document.getElementById('auth-buttons');
        const userInfo = document.getElementById('user-info');
        const usernameDisplay = document.getElementById('username-display');
        const ordersUserInfo = document.getElementById('orders-user-info');
        const ordersUsername = document.getElementById('orders-username');
        
        if (authButtons) {
            authButtons.classList.add('hidden');
            authButtons.style.display = 'none';
        }
        if (userInfo) {
            userInfo.classList.remove('hidden');
            userInfo.style.display = 'flex';
            if (usernameDisplay && currentUser) usernameDisplay.textContent = currentUser.username;
        }
        if (ordersUserInfo) {
            ordersUserInfo.classList.remove('hidden');
            ordersUserInfo.style.display = 'flex';
            if (ordersUsername && currentUser) ordersUsername.textContent = currentUser.username;
        }
    }

    function updateUIForLogout() {
        const authButtons = document.getElementById('auth-buttons');
        const userInfo = document.getElementById('user-info');
        const ordersUserInfo = document.getElementById('orders-user-info');
        
        if (authButtons) {
            authButtons.classList.remove('hidden');
            authButtons.style.display = 'flex';
        }
        if (userInfo) {
            userInfo.classList.add('hidden');
            userInfo.style.display = 'none';
        }
        if (ordersUserInfo) {
            ordersUserInfo.classList.add('hidden');
            ordersUserInfo.style.display = 'none';
        }
    }
    
    function showLoginTip() {
        const loginTip = document.getElementById('login-tip');
        if (loginTip) {
            loginTip.style.display = 'block';
            setTimeout(() => {
                loginTip.style.display = 'none';
            }, 2000);
        }
        const loginModal = document.getElementById('login-modal');
        if (loginModal) loginModal.style.display = 'block';
    }
    
    function flattenCategories() {
        flatCategories = [];
        categories.forEach(cat => {
            flatCategories.push({ id: cat.id, name: cat.name, parent_id: null });
            if (cat.children) {
                cat.children.forEach(child => {
                    flatCategories.push({ id: child.id, name: child.name, parent_id: cat.id });
                });
            }
        });
    }
    
    // ========== 工具函数 ==========
    function showToast(message, duration = 1000) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    }
    
    function getImageBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
        });
    }
    
    function saveAllToStorage() {
        localStorage.setItem('categories', JSON.stringify(categories));
        localStorage.setItem('products', JSON.stringify(products));
    }
    
    function loadOrdersFromStorage() {
        const savedOrders = localStorage.getItem('orders');
        if (savedOrders) {
            try {
                orders = JSON.parse(savedOrders);
            } catch (e) {
                console.error('Failed to parse orders:', e);
                orders = [];
            }
        }
        localStorage.setItem('orders', JSON.stringify(orders));
    }
    
    // ========== 购物车函数 ==========
    function calculateTotalPrice() {
        return selectedProducts.reduce((sum, p) => sum + p.price, 0);
    }
    
    function updateCartDisplay() {
        const total = calculateTotalPrice();
        
        if (cartTotalPrice) {
            cartTotalPrice.textContent = `¥${total.toFixed(2)}`;
        }
        
        if (cartBadge) {
            if (selectedProducts.length > 0) {
                cartBadge.classList.remove('hidden');
                cartBadge.textContent = selectedProducts.length;
            } else {
                cartBadge.classList.add('hidden');
            }
        }
        
        // 更新底部结算按钮状态
        const bottomBtn = document.getElementById('cart-checkout-btn');
        if (bottomBtn) {
            bottomBtn.disabled = selectedProducts.length === 0;
        }
        
        // 更新购物车弹窗结算按钮状态
        const modalBtn = document.getElementById('cart-page-checkout-btn');
        if (modalBtn) {
            modalBtn.disabled = selectedProducts.length === 0;
        }
        
        if (cartPage && !cartPage.classList.contains('hidden')) {
            renderCartItems();
        }
    }
    
    function renderCartItems() {
        if (!cartItemsList) return;
        
        if (selectedProducts.length === 0) {
            cartItemsList.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <div class="text-6xl mb-4">🛒</div>
                    <p>购物车还是空的</p>
                    <p class="text-sm mt-2">快去首页选购商品吧~</p>
                </div>
            `;
            if (cartPageTotal) cartPageTotal.textContent = '¥0.00';
            return;
        }
        
        const productMap = new Map();
        selectedProducts.forEach(product => {
            const key = product.id;
            if (productMap.has(key)) {
                productMap.get(key).quantity += 1;
            } else {
                productMap.set(key, { ...product, quantity: 1 });
            }
        });
        
        const productList = Array.from(productMap.values());
        let total = 0;
        
        let html = '';
        productList.forEach(product => {
            const subtotal = product.price * product.quantity;
            total += subtotal;
            html += `
                <div class="cart-item flex items-center justify-between py-3 border-b" data-product-id="${product.id}">
                    <div class="flex-1">
                        <div class="font-medium">${product.name}</div>
                        <div class="text-pink-500 font-bold">¥${product.price}</div>
                    </div>
                    <div class="flex items-center gap-3">
                        <button class="cart-decrease w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100" data-id="${product.id}" ${product.quantity <= 1 ? 'disabled' : ''}>-</button>
                        <span class="w-8 text-center">${product.quantity}</span>
                        <button class="cart-increase w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100" data-id="${product.id}">+</button>
                    </div>
                    <div class="w-20 text-right text-pink-500 font-bold">¥${subtotal.toFixed(2)}</div>
                    <button class="cart-remove ml-2 w-8 h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center hover:bg-red-200" data-id="${product.id}" title="删除商品">×</button>
                </div>
            `;
        });
        
        cartItemsList.innerHTML = html;
        if (cartPageTotal) cartPageTotal.textContent = `¥${total.toFixed(2)}`;
    }
    
    function handleCartItemChange(productId, action) {
        const productIndex = selectedProducts.findIndex(p => p.id == productId);
        if (productIndex === -1) return;
        
        if (action === 'increase') {
            const product = { ...selectedProducts[productIndex] };
            selectedProducts.push(product);
            showToast('已增加商品数量');
        } else if (action === 'decrease') {
            const indexToRemove = selectedProducts.findIndex(p => p.id == productId);
            if (indexToRemove !== -1) {
                selectedProducts.splice(indexToRemove, 1);
                if (selectedProducts.filter(p => p.id == productId).length === 0) {
                    showToast('商品已移除');
                } else {
                    showToast('已减少商品数量');
                }
            }
        }
        
        updateCartDisplay();
        if (cartPage && !cartPage.classList.contains('hidden')) {
            renderCartItems();
        }
    }
    
    function handleCartRemove(productId) {
        const itemsToRemove = selectedProducts.filter(p => p.id == productId);
        const removeCount = itemsToRemove.length;
        
        selectedProducts = selectedProducts.filter(p => p.id != productId);
        
        const originalProduct = products.find(p => p.id == productId);
        if (originalProduct) {
            originalProduct.stock += removeCount;
        }
        
        saveAllToStorage();
        showToast('商品已移除，库存已恢复');
        
        updateCartDisplay();
        
        if (cartPage && !cartPage.classList.contains('hidden')) {
            renderCartItems();
        }
        
        renderCategorySections();
    }
    
    function handleClearCart() {
        if (selectedProducts.length === 0) return;
        
        if (confirm('确定要清空购物车吗？')) {
            const stockMap = new Map();
            selectedProducts.forEach(item => {
                if (stockMap.has(item.id)) {
                    stockMap.set(item.id, stockMap.get(item.id) + 1);
                } else {
                    stockMap.set(item.id, 1);
                }
            });
            
            stockMap.forEach((count, productId) => {
                const originalProduct = products.find(p => p.id == productId);
                if (originalProduct) {
                    originalProduct.stock += count;
                }
            });
            
            selectedProducts = [];
            saveAllToStorage();
            showToast('购物车已清空，所有库存已恢复');
            
            updateCartDisplay();
            
            if (cartPage && !cartPage.classList.contains('hidden')) {
                renderCartItems();
            }
            
            renderCategorySections();
        }
    }
    
    function openCart() {
        cartPage.classList.remove('hidden');
        renderCartItems();
    }
    
    function closeCart() {
        cartPage.classList.add('hidden');
    }
    
    function goToCheckout() {
        console.log('goToCheckout 函数被调用');
        
        if (selectedProducts.length === 0) {
            showToast('购物车是空的');
            return;
        }
        
        // 检查登录状态
        if (!currentUser) {
            showLoginTip();
            return;
        }
        
        // 1. 强制隐藏购物车弹窗
        if (cartPage) {
            cartPage.classList.add('hidden');
        }
        
        // 2. 隐藏所有主要页面
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
            page.classList.add('hidden');
        });
        
        // 3. 显示结算页面
        if (pages.checkout) {
            pages.checkout.classList.remove('hidden');
            pages.checkout.classList.add('active');
            console.log('结算页面已显示');
        } else {
            console.error('结算页面不存在');
        }
        
        // 4. 隐藏底部导航
        document.querySelectorAll('.front-footer').forEach(footer => {
            footer.style.display = 'none';
        });
        
        // 5. 设置结算页面数据
        const total = calculateTotalPrice();
        if (checkoutTotalPrice) {
            checkoutTotalPrice.textContent = `¥${total.toFixed(2)}`;
        }
        
        // 清空表单
        if (dormBuilding) dormBuilding.value = '';
        if (dormNumber) dormNumber.value = '';
        if (phoneNumber) phoneNumber.value = '';
        if (checkoutRemarks) checkoutRemarks.value = '';
        
        // 重置支付方式
        selectedPayment = '';
        if (wechatPay) wechatPay.classList.remove('border-indigo-600', 'bg-indigo-50');
        if (alipayPay) alipayPay.classList.remove('border-indigo-600', 'bg-indigo-50');
        if (confirmPaymentBtn) confirmPaymentBtn.disabled = true;
    }
    
    function checkCheckoutForm() {
        const building = dormBuilding ? dormBuilding.value.trim() : '';
        const number = dormNumber ? dormNumber.value.trim() : '';
        const phone = phoneNumber ? phoneNumber.value.trim() : '';
        
        const isValid = building && number && phone && selectedPayment;
        if (confirmPaymentBtn) {
            confirmPaymentBtn.disabled = !isValid;
        }
    }
    
    // ========== 导航函数 ==========
    function navigateTo(pageName) {
        console.log('Navigating to:', pageName);
        
        // 隐藏所有页面
        Object.values(pages).forEach(page => {
            if (page) {
                page.classList.remove('active');
                page.classList.add('hidden');
            }
        });
        
        // 显示目标页面
        if (pages[pageName]) {
            pages[pageName].classList.remove('hidden');
            pages[pageName].classList.add('active');
        }
        
        if (cartPage) cartPage.classList.add('hidden');
        
        // 处理底部导航显示
        const frontFooters = document.querySelectorAll('.front-footer');
        if (pageName === 'admin') {
            frontFooters.forEach(footer => {
                footer.style.display = 'none';
            });
        } else {
            frontFooters.forEach(footer => {
                footer.style.display = 'block';
            });
            
            // 更新底部导航激活状态
            navItems.forEach(item => {
                item.classList.remove('active');
                const targetPageId = pageName === 'myOrders' ? 'my-orders-page' : pageName + '-page';
                if (item.dataset.page === targetPageId) {
                    item.classList.add('active');
                }
            });
        }
        
        // 根据页面执行相应的渲染
        if (pageName === 'home') {
            renderCategoryTree();
            renderCategorySections();
        } else if (pageName === 'admin' && isAdmin) {
            const startInput = document.getElementById('start-date');
            const endInput = document.getElementById('end-date');
            if (startInput) startInput.value = '';
            if (endInput) endInput.value = '';
            currentDateFilter = { start: '', end: '' };
            renderOrders();
            renderCategoryManagement();
            renderAdminProducts();
        } else if (pageName === 'myOrders') {
            setTimeout(() => {
                rebuildCustomerOrderFilters();
                renderCustomerOrders();
            }, 100);
        }
    }
    
    // ========== 前台分类渲染 ==========
    function renderCategoryTree() {
        if (!categoryList) return;
        
        categoryList.innerHTML = '';
        
        categories.forEach(cat => {
            const li = document.createElement('li');
            li.className = 'mb-1';
            
            const categoryHeader = document.createElement('div');
            categoryHeader.className = 'category-header';
            categoryHeader.dataset.categoryId = cat.id;
            categoryHeader.innerHTML = `
                <span class="font-medium">${cat.name}</span>
                <span class="category-arrow">▼</span>
            `;
            
            const childrenContainer = document.createElement('ul');
            childrenContainer.className = 'category-children hidden';
            
            if (cat.children && cat.children.length > 0) {
                cat.children.forEach(child => {
                    const childLi = document.createElement('li');
                    childLi.className = 'category-child';
                    childLi.textContent = child.name;
                    childLi.dataset.category = child.id;
                    
                    childLi.addEventListener('click', (e) => {
                        e.stopPropagation();
                        highlightChildCategory(child.id);
                        
                        const firstProduct = document.querySelector(`.product-item[data-category-id="${child.id}"]`);
                        if (firstProduct && productSection) {
                            const categorySection = firstProduct.closest('.category-section');
                            if (categorySection) {
                                isProgrammaticScroll = true;
                                
                                const targetPosition = categorySection.offsetTop - 10;
                                
                                productSection.scrollTo({
                                    top: targetPosition,
                                    behavior: 'smooth'
                                });
                                
                                setTimeout(() => {
                                    highlightProduct(firstProduct);
                                }, 300);
                                
                                setTimeout(() => {
                                    isProgrammaticScroll = false;
                                }, 500);
                            }
                        }
                    });
                    
                    childrenContainer.appendChild(childLi);
                });
            }
            
            categoryHeader.addEventListener('click', (e) => {
                e.stopPropagation();
                childrenContainer.classList.toggle('hidden');
                const arrow = categoryHeader.querySelector('.category-arrow');
                if (childrenContainer.classList.contains('hidden')) {
                    arrow.textContent = '▼';
                } else {
                    arrow.textContent = '▲';
                }
            });
            
            li.appendChild(categoryHeader);
            li.appendChild(childrenContainer);
            categoryList.appendChild(li);
        });
        
        const firstHeader = document.querySelector('.category-header');
        const firstChildren = document.querySelector('.category-children');
        if (firstHeader && firstChildren) {
            firstChildren.classList.remove('hidden');
            const arrow = firstHeader.querySelector('.category-arrow');
            if (arrow) arrow.textContent = '▲';
        }
    }
    
    function renderCategorySections() {
        if (!productCategoriesContainer) return;
        
        productCategoriesContainer.innerHTML = '';
        
        categories.forEach(cat => {
            const categoryProducts = products.filter(p => {
                const category = flatCategories.find(c => c.id == p.category_id);
                return category && category.parent_id == cat.id;
            });
            
            if (categoryProducts.length === 0) return;
            
            const section = document.createElement('div');
            section.className = 'category-section';
            section.id = `category-section-${cat.id}`;
            
            const title = document.createElement('h3');
            title.className = 'category-section-title';
            title.textContent = cat.name;
            section.appendChild(title);
            
            const list = document.createElement('div');
            list.className = 'category-products-list';
            
            categoryProducts.forEach(product => {
                const category = flatCategories.find(c => c.id == product.category_id);
                const subCategoryName = category ? category.name : '';
                
                const productItem = document.createElement('div');
                productItem.className = 'product-item';
                productItem.dataset.productId = product.id;
                productItem.dataset.categoryId = product.category_id;
                
                productItem.innerHTML = `
                    <div class="product-image-container">
                        <img src="${product.image}" alt="${product.name}" class="product-image">
                    </div>
                    <div class="product-info">
                        <div class="product-details">
                            <div class="product-name">${product.name}</div>
                            <div class="product-meta">${subCategoryName}</div>
                            <div class="product-price">
                                ¥${product.price}
                                ${product.stock <= 10 ? '<span class="stock-warning">仅剩' + product.stock + '件</span>' : ''}
                            </div>
                        </div>
                        <div class="product-actions">
                            <button data-id="${product.id}" class="add-to-cart-btn ${product.stock === 0 ? 'disabled' : ''}" ${product.stock === 0 ? 'disabled' : ''}>
                                ${product.stock === 0 ? '已售罄' : '加入购物车'}
                            </button>
                        </div>
                    </div>
                `;
                
                list.appendChild(productItem);
            });
            
            section.appendChild(list);
            productCategoriesContainer.appendChild(section);
        });
        
        setTimeout(() => {
            updateCategoryPositions();
            setupScrollListener();
            
            if (categories.length > 0 && categories[0].children && categories[0].children.length > 0) {
                highlightChildCategory(categories[0].children[0].id);
            }
        }, 100);
    }
    
    function removeAllHighlights() {
        document.querySelectorAll('#category-list .category-child').forEach(el => {
            el.classList.remove('active');
        });
        document.querySelectorAll('#category-list .category-header').forEach(el => {
            el.classList.remove('has-active-child');
        });
    }
    
    function highlightChildCategory(childId) {
        removeAllHighlights();
        
        const childElement = document.querySelector(`#category-list .category-child[data-category="${childId}"]`);
        if (childElement) {
            childElement.classList.add('active');
            
            const parentLi = childElement.closest('li').parentElement?.closest('li');
            if (parentLi) {
                const header = parentLi.querySelector('.category-header');
                if (header) {
                    header.classList.add('has-active-child');
                    
                    const childrenContainer = parentLi.querySelector('.category-children');
                    if (childrenContainer && childrenContainer.classList.contains('hidden')) {
                        childrenContainer.classList.remove('hidden');
                        const arrow = header.querySelector('.category-arrow');
                        if (arrow) arrow.textContent = '▲';
                    }
                }
            }
            
            currentActiveChildId = childId;
        }
    }
    
    function updateCategoryPositions() {
        categoryPositions = [];
        
        categories.forEach(cat => {
            if (cat.children && cat.children.length > 0) {
                cat.children.forEach(child => {
                    const firstProduct = document.querySelector(`.product-item[data-category-id="${child.id}"]`);
                    if (firstProduct) {
                        const categorySection = firstProduct.closest('.category-section');
                        if (categorySection) {
                            categoryPositions.push({
                                id: child.id,
                                top: categorySection.offsetTop,
                                element: categorySection
                            });
                        }
                    }
                });
            }
        });
        
        categoryPositions.sort((a, b) => a.top - b.top);
    }
    
    function setupScrollListener() {
        if (scrollListener) {
            productSection.removeEventListener('scroll', scrollListener);
        }
        
        scrollListener = () => {
            if (isProgrammaticScroll) return;
            
            const scrollTop = productSection.scrollTop;
            
            let activeChildId = null;
            
            for (let i = 0; i < categoryPositions.length; i++) {
                const pos = categoryPositions[i];
                if (scrollTop >= pos.top - 50 && scrollTop < pos.top + 50) {
                    activeChildId = pos.id;
                    break;
                }
            }
            
            if (!activeChildId && categoryPositions.length > 0) {
                if (scrollTop < categoryPositions[0].top) {
                    activeChildId = categoryPositions[0].id;
                }
            }
            
            if (activeChildId && activeChildId !== currentActiveChildId) {
                highlightChildCategory(activeChildId);
            }
        };
        
        productSection.addEventListener('scroll', scrollListener);
    }
    
    function highlightProduct(productElement) {
        if (!productElement) return;
        
        productElement.classList.add('product-highlight');
        
        setTimeout(() => {
            productElement.classList.remove('product-highlight');
        }, 300);
    }
    
    // ========== 管理员订单管理（修复用户名显示） ==========
    function renderOrders() {
        if (!orderList) return;
        orderList.innerHTML = '';
        
        loadOrdersFromStorage();
        loadUsers(); // 重新加载用户数据
        
        let filteredOrders = [...orders];
        if (currentDateFilter.start && currentDateFilter.end) {
            const start = new Date(currentDateFilter.start);
            const end = new Date(currentDateFilter.end);
            end.setHours(23, 59, 59, 999);
            filteredOrders = filteredOrders.filter(order => {
                const orderDate = new Date(order.time.split(' ')[0].replace(/\//g, '-'));
                return orderDate >= start && orderDate <= end;
            });
        } else if (currentDateFilter.start) {
            const start = new Date(currentDateFilter.start);
            filteredOrders = filteredOrders.filter(order => {
                const orderDate = new Date(order.time.split(' ')[0].replace(/\//g, '-'));
                return orderDate.toDateString() === start.toDateString();
            });
        }
        
        if (filteredOrders.length === 0) {
            orderList.innerHTML = '<p class="text-gray-500 text-center py-8">暂无符合条件的订单</p>';
            return;
        }
        
        filteredOrders.forEach(order => {
            const li = document.createElement('li');
            li.className = 'order-item p-4 border rounded-lg mb-3 bg-white flex flex-col md:flex-row md:items-start justify-between gap-3';
            li.dataset.orderId = order.id;
            
            const productNames = order.products.map(p => p.name).join(', ');
            
            // 查找订单对应的用户名 - 确保类型匹配
            let username = '未知用户';
            if (order.userId) {
                // 使用严格相等进行比较
                const user = users.find(u => u.id === order.userId);
                if (user) {
                    username = user.username;
                } else {
                    console.log('订单用户ID:', order.userId, '类型:', typeof order.userId);
                    console.log('可用用户:', users.map(u => ({ id: u.id, type: typeof u.id, username: u.username })));
                }
            }
            
            const contactInfo = order.contact ? `
                <div class="mb-2 text-sm text-gray-600">
                    <span class="font-medium">📞 联系电话:</span> ${order.contact.phone || '无'}
                </div>
            ` : '';
            
            const contentDiv = document.createElement('div');
            contentDiv.className = 'flex-1';
            contentDiv.innerHTML = `
                <div class="flex justify-between items-center mb-2">
                    <p class="font-bold text-sm">订单号: ${order.id}</p>
                    <span class="text-xs text-gray-500">${order.time || ''}</span>
                </div>
                <div class="mb-2 text-sm text-indigo-600 font-medium">
                    👤 用户名: ${username}
                </div>
                <p class="text-sm"><span class="font-medium">商品:</span> ${productNames}</p>
                <p class="text-sm"><span class="font-medium">配送信息:</span> ${order.remarks || '无'}</p>
                ${contactInfo}
                <p class="text-pink-500 font-bold mt-2">¥${(order.amount || 0).toFixed(2)}</p>
            `;
            
            const actionDiv = document.createElement('div');
            actionDiv.className = 'flex flex-col items-end gap-2';
            actionDiv.innerHTML = `
                <select data-id="${order.id}" class="status-select bg-gray-100 border-0 rounded-lg px-3 py-2 text-sm focus:ring-indigo-500 focus:ring-2 w-28">
                    <option value="已接单" ${order.status === '已接单' ? 'selected' : ''}>已接单</option>
                    <option value="配送中" ${order.status === '配送中' ? 'selected' : ''}>配送中</option>
                    <option value="已完成" ${order.status === '已完成' ? 'selected' : ''}>已完成</option>
                </select>
                <button data-id="${order.id}" class="order-delete-btn bg-red-100 text-red-700 px-4 py-1.5 rounded-full text-xs hover:bg-red-200 transition-colors flex items-center gap-1">
                    🗑️ 删除
                </button>
            `;
            
            const checkboxDiv = document.createElement('div');
            checkboxDiv.className = 'flex items-start mr-2 mt-1';
            checkboxDiv.innerHTML = `<input type="checkbox" class="batch-checkbox order-checkbox" data-id="${order.id}">`;
            
            li.appendChild(checkboxDiv);
            li.appendChild(contentDiv);
            li.appendChild(actionDiv);
            
            orderList.appendChild(li);
        });
        
        bindSelectAll();
    }
    
    function bindSelectAll() {
        const selectAllCheckbox = document.getElementById('select-all-checkbox');
        if (!selectAllCheckbox) return;
        
        const newCheckbox = selectAllCheckbox.cloneNode(true);
        selectAllCheckbox.parentNode.replaceChild(newCheckbox, selectAllCheckbox);
        
        newCheckbox.addEventListener('change', function(e) {
            const isChecked = e.target.checked;
            document.querySelectorAll('#order-list .order-checkbox').forEach(cb => {
                cb.checked = isChecked;
            });
        });
        
        document.getElementById('order-list')?.addEventListener('change', (e) => {
            if (e.target.classList.contains('order-checkbox')) {
                const allCbs = document.querySelectorAll('#order-list .order-checkbox');
                const checkedCbs = document.querySelectorAll('#order-list .order-checkbox:checked');
                const selectAll = document.getElementById('select-all-checkbox');
                if (selectAll) {
                    selectAll.checked = allCbs.length > 0 && allCbs.length === checkedCbs.length;
                }
            }
        });
    }
    
    function bindDateFilterEvents() {
        const filterBtn = document.getElementById('filter-date-btn');
        const clearBtn = document.getElementById('clear-date-filter');
        const startInput = document.getElementById('start-date');
        const endInput = document.getElementById('end-date');
        
        if (filterBtn) {
            filterBtn.addEventListener('click', () => {
                currentDateFilter = {
                    start: startInput?.value || '',
                    end: endInput?.value || ''
                };
                renderOrders();
                const selectAll = document.getElementById('select-all-checkbox');
                if (selectAll) selectAll.checked = false;
            });
        }
        
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                if (startInput) startInput.value = '';
                if (endInput) endInput.value = '';
                currentDateFilter = { start: '', end: '' };
                renderOrders();
                const selectAll = document.getElementById('select-all-checkbox');
                if (selectAll) selectAll.checked = false;
            });
        }
    }
    
    function handleDeleteOrder(orderId) {
        if (!orderId) return;
        if (confirm(`确定要删除订单 #${orderId} 吗？此操作不可恢复。`)) {
            orders = orders.filter(o => o.id != orderId);
            localStorage.setItem('orders', JSON.stringify(orders));
            renderOrders();
            showToast('订单已删除');
        }
    }
    
    function batchDeleteOrders() {
        const checkboxes = document.querySelectorAll('#order-list .order-checkbox:checked');
        if (checkboxes.length === 0) {
            showToast('请至少选择一个订单');
            return;
        }
        const orderIds = Array.from(checkboxes).map(cb => cb.dataset.id);
        if (confirm(`确定要批量删除 ${orderIds.length} 个订单吗？此操作不可恢复。`)) {
            orders = orders.filter(o => !orderIds.includes(String(o.id)));
            localStorage.setItem('orders', JSON.stringify(orders));
            renderOrders();
            const selectAll = document.getElementById('select-all-checkbox');
            if (selectAll) selectAll.checked = false;
            showToast(`已删除 ${orderIds.length} 个订单`);
        }
    }
    
    function batchUpdateStatus(status) {
        const checkboxes = document.querySelectorAll('#order-list .order-checkbox:checked');
        if (checkboxes.length === 0) {
            showToast('请至少选择一个订单');
            return;
        }
        const orderIds = Array.from(checkboxes).map(cb => cb.dataset.id);
        let updated = false;
        orders.forEach(order => {
            if (orderIds.includes(String(order.id))) {
                order.status = status;
                updated = true;
            }
        });
        if (updated) {
            localStorage.setItem('orders', JSON.stringify(orders));
            renderOrders();
            showToast(`已批量更新为「${status}」`);
        }
    }
    
    function bindAdminEvents() {
        const batchAccept = document.getElementById('batch-accept');
        const batchDispatch = document.getElementById('batch-dispatch');
        const batchDeliver = document.getElementById('batch-deliver');
        const batchDelete = document.getElementById('batch-delete-btn');
        
        if (batchAccept) batchAccept.addEventListener('click', () => batchUpdateStatus('已接单'));
        if (batchDispatch) batchDispatch.addEventListener('click', () => batchUpdateStatus('配送中'));
        if (batchDeliver) batchDeliver.addEventListener('click', () => batchUpdateStatus('已完成'));
        if (batchDelete) batchDelete.addEventListener('click', batchDeleteOrders);
        
        if (orderList) {
            orderList.addEventListener('change', (e) => {
                if (e.target.classList.contains('status-select')) {
                    const orderId = e.target.dataset.id;
                    const order = orders.find(o => o.id == orderId);
                    if (order) {
                        order.status = e.target.value;
                        localStorage.setItem('orders', JSON.stringify(orders));
                        showToast('订单状态已更新');
                    }
                }
            });
            
            orderList.addEventListener('click', (e) => {
                if (e.target.classList.contains('order-delete-btn') || e.target.closest('.order-delete-btn')) {
                    const btn = e.target.classList.contains('order-delete-btn') ? e.target : e.target.closest('.order-delete-btn');
                    const orderId = btn.dataset.id;
                    handleDeleteOrder(orderId);
                }
            });
        }
    }
    
    // ========== 分类管理 ==========
    function renderCategoryManagement() {
        if (!categoryManagementList) return;
        
        let html = '';
        
        categories.forEach(cat => {
            html += `
                <div class="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition-shadow">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <span class="font-bold text-lg text-indigo-600">${cat.name}</span>
                            <span class="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-full">ID: ${cat.id}</span>
                            <span class="text-sm text-gray-500">${cat.children ? cat.children.length : 0}个子分类</span>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="window.manageSubcategories(${cat.id}, '${cat.name}')" class="manage-subcategory-btn bg-purple-500 text-white px-3 py-1.5 rounded-lg hover:bg-purple-600 transition-colors text-sm flex items-center gap-1">
                                📋 管理子分类
                            </button>
                            <button onclick="window.editCategory(${cat.id})" class="edit-category-btn bg-blue-500 text-white px-3 py-1.5 rounded-lg hover:bg-blue-600 transition-colors text-sm flex items-center gap-1">
                                ✏️ 编辑
                            </button>
                            <button onclick="window.deleteCategory(${cat.id})" class="delete-category-btn bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors text-sm flex items-center gap-1">
                                🗑️ 删除
                            </button>
                        </div>
                    </div>
                    <div class="mt-2 text-sm text-gray-500">
                        ${products.filter(p => {
                            const category = flatCategories.find(c => c.id == p.category_id);
                            return category && category.parent_id == cat.id;
                        }).length} 件商品
                    </div>
                </div>
            `;
        });
        
        if (categories.length === 0) {
            html = '<p class="text-gray-500 text-center py-8">暂无分类，点击上方按钮添加</p>';
        }
        
        categoryManagementList.innerHTML = html;
    }
    
    window.editCategory = function(categoryId) {
        const category = categories.find(c => c.id == categoryId);
        if (!category) return;
        
        categoryModalTitle.textContent = '编辑一级分类';
        editCategoryId.value = category.id;
        categoryName.value = category.name;
        
        addCategoryModal.classList.remove('hidden');
    };
    
    window.deleteCategory = function(categoryId) {
        const category = categories.find(c => c.id == categoryId);
        if (!category) return;
        
        const productsInCategory = products.filter(p => {
            const cat = flatCategories.find(c => c.id == p.category_id);
            return cat && cat.parent_id == categoryId;
        });
        
        let message = `确定要删除一级分类「${category.name}」吗？`;
        if (productsInCategory.length > 0) {
            message += ` 该分类下有 ${productsInCategory.length} 件商品，删除后这些商品将变为未分类！`;
        }
        
        if (confirm(message)) {
            products.forEach(p => {
                const cat = flatCategories.find(c => c.id == p.category_id);
                if (cat && cat.parent_id == categoryId) {
                    p.category_id = null;
                }
            });
            
            categories = categories.filter(c => c.id != categoryId);
            
            flattenCategories();
            saveAllToStorage();
            
            renderCategoryManagement();
            renderAdminProducts();
            renderCategoryTree();
            renderCategorySections();
            updateCategoryLevel1Dropdown();
            
            showToast('分类已删除');
        }
    };
    
    window.manageSubcategories = function(parentId, parentName) {
        if (!subcategoryModal) {
            showToast('子分类管理功能需要更新HTML文件');
            return;
        }
        currentParentCategoryId.value = parentId;
        currentParentCategoryName.value = parentName;
        subcategoryModalTitle.textContent = `管理子分类 - ${parentName}`;
        renderSubcategories(parentId);
        subcategoryModal.classList.remove('hidden');
    };
    
    function renderSubcategories(parentId) {
        if (!subcategoryList) return;
        
        const parentCat = categories.find(c => c.id == parentId);
        if (!parentCat) return;
        
        let html = '';
        
        if (parentCat.children && parentCat.children.length > 0) {
            parentCat.children.forEach(child => {
                const productCount = products.filter(p => p.category_id == child.id).length;
                html += `
                    <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                        <div class="flex items-center gap-3">
                            <span class="font-medium">${child.name}</span>
                            <span class="text-xs text-gray-400">ID: ${child.id}</span>
                            <span class="text-xs text-gray-500">${productCount}件商品</span>
                        </div>
                        <div class="flex gap-2">
                            <button onclick="window.editSubcategory(${parentId}, ${child.id}, '${child.name}')" class="text-blue-500 hover:text-blue-700 text-sm">编辑</button>
                            <button onclick="window.deleteSubcategory(${parentId}, ${child.id}, '${child.name}')" class="text-red-500 hover:text-red-700 text-sm">删除</button>
                        </div>
                    </div>
                `;
            });
        } else {
            html = '<p class="text-gray-400 text-center py-4">暂无子分类，请在上方添加</p>';
        }
        
        subcategoryList.innerHTML = html;
    }
    
    window.editSubcategory = function(parentId, childId, childName) {
        const newName = prompt('请输入新的子分类名称', childName);
        if (newName && newName.trim()) {
            const parentCat = categories.find(c => c.id == parentId);
            if (parentCat && parentCat.children) {
                const child = parentCat.children.find(c => c.id == childId);
                if (child) {
                    child.name = newName.trim();
                    
                    flattenCategories();
                    saveAllToStorage();
                    
                    renderSubcategories(parentId);
                    renderCategoryManagement();
                    renderCategoryTree();
                    renderCategorySections();
                    updateCategoryLevel1Dropdown();
                    
                    if (newGoodsCategoryLevel1 && newGoodsCategoryLevel1.value == parentId) {
                        const event = new Event('change');
                        newGoodsCategoryLevel1.dispatchEvent(event);
                    }
                    
                    showToast('子分类已更新');
                }
            }
        }
    };
    
    window.deleteSubcategory = function(parentId, childId, childName) {
        const productsInSubcategory = products.filter(p => p.category_id == childId);
        
        let message = `确定要删除子分类「${childName}」吗？`;
        if (productsInSubcategory.length > 0) {
            message += ` 该分类下有 ${productsInSubcategory.length} 件商品，删除后这些商品将变为未分类！`;
        }
        
        if (confirm(message)) {
            products.forEach(p => {
                if (p.category_id == childId) {
                    p.category_id = null;
                }
            });
            
            const parentCat = categories.find(c => c.id == parentId);
            if (parentCat && parentCat.children) {
                parentCat.children = parentCat.children.filter(c => c.id != childId);
            }
            
            flattenCategories();
            saveAllToStorage();
            
            renderSubcategories(parentId);
            renderCategoryManagement();
            renderCategoryTree();
            renderCategorySections();
            updateCategoryLevel1Dropdown();
            
            if (newGoodsCategoryLevel1 && newGoodsCategoryLevel1.value == parentId) {
                const event = new Event('change');
                newGoodsCategoryLevel1.dispatchEvent(event);
            }
            
            showToast('子分类已删除');
        }
    };
    
    if (addSubcategoryBtn) {
        addSubcategoryBtn.addEventListener('click', () => {
            const parentId = parseInt(currentParentCategoryId.value);
            const parentName = currentParentCategoryName.value;
            const newName = newSubcategoryName.value.trim();
            
            if (!newName) {
                showToast('请输入子分类名称');
                return;
            }
            
            const parentCat = categories.find(c => c.id == parentId);
            if (parentCat) {
                if (!parentCat.children) {
                    parentCat.children = [];
                }
                
                const newId = Date.now();
                
                parentCat.children.push({
                    id: newId,
                    name: newName
                });
                
                flattenCategories();
                saveAllToStorage();
                
                newSubcategoryName.value = '';
                renderSubcategories(parentId);
                renderCategoryManagement();
                renderCategoryTree();
                renderCategorySections();
                updateCategoryLevel1Dropdown();
                
                if (newGoodsCategoryLevel1 && newGoodsCategoryLevel1.value == parentId) {
                    const event = new Event('change');
                    newGoodsCategoryLevel1.dispatchEvent(event);
                }
                
                showToast(`已在「${parentName}」下添加子分类`);
            }
        });
    }
    
    if (closeSubcategoryModal) {
        closeSubcategoryModal.addEventListener('click', () => {
            subcategoryModal.classList.add('hidden');
        });
    }
    
    if (closeSubcategoryModalBtn) {
        closeSubcategoryModalBtn.addEventListener('click', () => {
            subcategoryModal.classList.add('hidden');
        });
    }
    
    if (subcategoryModal) {
        subcategoryModal.addEventListener('click', (e) => {
            if (e.target === subcategoryModal) {
                subcategoryModal.classList.add('hidden');
            }
        });
    }
    
    function showAddCategoryModal() {
        categoryModalTitle.textContent = '添加一级分类';
        editCategoryId.value = '';
        categoryName.value = '';
        
        addCategoryModal.classList.remove('hidden');
    }
    
    function hideAddCategoryModal() {
        addCategoryModal.classList.add('hidden');
    }
    
    if (addCategoryBtn) {
        addCategoryBtn.addEventListener('click', showAddCategoryModal);
    }
    
    if (cancelAddCategory) {
        cancelAddCategory.addEventListener('click', hideAddCategoryModal);
    }
    
    if (addCategoryModal) {
        addCategoryModal.addEventListener('click', (e) => {
            if (e.target === addCategoryModal) {
                hideAddCategoryModal();
            }
        });
    }
    
    if (confirmAddCategory) {
        confirmAddCategory.addEventListener('click', () => {
            const name = categoryName.value.trim();
            const editId = editCategoryId.value ? parseInt(editCategoryId.value) : null;
            
            if (!name) {
                showToast('请输入分类名称');
                return;
            }
            
            if (editId) {
                const category = categories.find(c => c.id == editId);
                if (category) {
                    category.name = name;
                    showToast('分类已更新');
                }
            } else {
                const newId = Date.now();
                categories.push({
                    id: newId,
                    name: name,
                    children: []
                });
                showToast('一级分类已添加');
            }
            
            flattenCategories();
            saveAllToStorage();
            
            renderCategoryManagement();
            renderCategoryTree();
            renderCategorySections();
            updateCategoryLevel1Dropdown();
            
            hideAddCategoryModal();
        });
    }
    
    // ========== 商品管理 ==========
    function renderAdminProducts() {
        if (!adminProductList) return;
        adminProductList.innerHTML = '';
        
        if (products.length === 0) {
            adminProductList.innerHTML = '<p class="text-gray-500 text-center py-8">暂无商品，点击上方按钮添加</p>';
            return;
        }
        
        products.forEach(product => {
            const category = flatCategories.find(c => c.id == product.category_id);
            let categoryDisplay = '未分类';
            if (category) {
                if (category.parent_id) {
                    const parent = categories.find(c => c.id == category.parent_id);
                    categoryDisplay = parent ? `${parent.name} - ${category.name}` : category.name;
                } else {
                    categoryDisplay = category.name;
                }
            }
            
            const li = document.createElement('li');
            li.className = 'p-4 border rounded-lg flex justify-between items-center bg-white hover:shadow-md transition-shadow';
            li.innerHTML = `
                <div class="flex-1">
                    <div class="flex items-center gap-4">
                        <img src="${product.image}" alt="${product.name}" class="w-16 h-16 object-cover rounded-lg border">
                        <div>
                            <p class="font-bold text-gray-800">${product.name}</p>
                            <p class="text-pink-500 font-bold">¥${product.price} <span class="text-gray-500 font-normal text-sm ml-2">库存: ${product.stock}</span></p>
                            <p class="text-sm text-gray-600">分类: <span class="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">${categoryDisplay}</span></p>
                        </div>
                    </div>
                </div>
                <div class="flex gap-2">
                    <button data-id="${product.id}" class="edit-product-btn bg-blue-500 text-white px-3 py-1.5 rounded-lg hover:bg-blue-600 transition-colors text-sm flex items-center gap-1">
                        ✏️ 编辑
                    </button>
                    <button data-id="${product.id}" class="delete-product-btn bg-red-500 text-white px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors text-sm flex items-center gap-1">
                        🗑️ 删除
                    </button>
                </div>
            `;
            adminProductList.appendChild(li);
        });
    }
    
    if (adminProductList) {
        adminProductList.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-product-btn') || e.target.closest('.delete-product-btn')) {
                const btn = e.target.classList.contains('delete-product-btn') ? e.target : e.target.closest('.delete-product-btn');
                if (confirm('确定要删除此商品吗？')) {
                    const productId = btn.dataset.id;
                    products = products.filter(p => p.id != productId);
                    saveAllToStorage();
                    renderAdminProducts();
                    renderCategoryManagement();
                    renderCategorySections();
                    showToast('商品已删除');
                }
            } else if (e.target.classList.contains('edit-product-btn') || e.target.closest('.edit-product-btn')) {
                const btn = e.target.classList.contains('edit-product-btn') ? e.target : e.target.closest('.edit-product-btn');
                const productId = btn.dataset.id;
                const product = products.find(p => p.id == productId);
                if (product) {
                    showAddGoodsModal(product);
                }
            }
        });
    }
    
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => showAddGoodsModal());
    }
    
    if (cancelAddGoodsBtn) {
        cancelAddGoodsBtn.addEventListener('click', hideAddGoodsModal);
    }
    
    if (addGoodsModal) {
        addGoodsModal.addEventListener('click', (e) => {
            if (e.target === addGoodsModal) {
                hideAddGoodsModal();
            }
        });
    }
    
    function showAddGoodsModal(product = null) {
        addGoodsModal.classList.remove('hidden');
        
        updateCategoryLevel1Dropdown();
        
        if (product) {
            modalTitle.textContent = '编辑商品';
            editProductId.value = product.id;
            newGoodsName.value = product.name;
            newGoodsPrice.value = product.price;
            newGoodsStock.value = product.stock;
            
            const category = flatCategories.find(c => c.id == product.category_id);
            if (category && category.parent_id) {
                newGoodsCategoryLevel1.value = category.parent_id;
                const event = new Event('change');
                newGoodsCategoryLevel1.dispatchEvent(event);
                setTimeout(() => {
                    newGoodsCategoryLevel2.value = product.category_id;
                }, 100);
            } else {
                newGoodsCategoryLevel1.value = '';
                newGoodsCategoryLevel2.innerHTML = '<option value="">请先选择一级分类</option>';
            }
        } else {
            modalTitle.textContent = '添加商品';
            editProductId.value = '';
            newGoodsName.value = '';
            newGoodsPrice.value = '';
            newGoodsStock.value = '';
            newGoodsCategoryLevel1.value = '';
            newGoodsCategoryLevel2.innerHTML = '<option value="">请先选择一级分类</option>';
            newGoodsImage.value = '';
        }
    }
    
    function hideAddGoodsModal() {
        addGoodsModal.classList.add('hidden');
        newGoodsName.value = '';
        newGoodsPrice.value = '';
        newGoodsStock.value = '';
        newGoodsCategoryLevel1.value = '';
        newGoodsCategoryLevel2.innerHTML = '<option value="">请先选择一级分类</option>';
        newGoodsImage.value = '';
    }
    
    function updateCategoryLevel1Dropdown() {
        if (!newGoodsCategoryLevel1) return;
        
        newGoodsCategoryLevel1.innerHTML = '<option value="">请选择一级分类</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = cat.name;
            newGoodsCategoryLevel1.appendChild(option);
        });
    }
    
    function updateCategoryLevel2Dropdown(parentId) {
        if (!newGoodsCategoryLevel2) return;
        
        newGoodsCategoryLevel2.innerHTML = '<option value="">请选择二级分类</option>';
        
        if (!parentId) return;
        
        const parentCat = categories.find(c => c.id == parentId);
        if (parentCat && parentCat.children) {
            parentCat.children.forEach(child => {
                const option = document.createElement('option');
                option.value = child.id;
                option.textContent = child.name;
                newGoodsCategoryLevel2.appendChild(option);
            });
        }
    }
    
    if (newGoodsCategoryLevel1) {
        newGoodsCategoryLevel1.addEventListener('change', function() {
            const parentId = this.value ? parseInt(this.value) : null;
            updateCategoryLevel2Dropdown(parentId);
        });
    }
    
    if (confirmAddGoodsBtn) {
        const newConfirmBtn = confirmAddGoodsBtn.cloneNode(true);
        confirmAddGoodsBtn.parentNode.replaceChild(newConfirmBtn, confirmAddGoodsBtn);
        
        newConfirmBtn.addEventListener('click', async function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const name = newGoodsName.value.trim();
            const price = parseFloat(newGoodsPrice.value.trim());
            const stock = parseInt(newGoodsStock.value.trim());
            const categoryId = newGoodsCategoryLevel2.value ? parseInt(newGoodsCategoryLevel2.value) : null;
            const imageFile = newGoodsImage.files[0];
            const editId = editProductId.value ? parseInt(editProductId.value) : null;
            
            if (!name) {
                showToast('请输入商品名称');
                newGoodsName.focus();
                return;
            }
            
            if (isNaN(price) || price < 0) {
                showToast('请输入有效的价格');
                newGoodsPrice.focus();
                return;
            }
            
            if (isNaN(stock) || stock < 0) {
                showToast('请输入有效的库存');
                newGoodsStock.focus();
                return;
            }
            
            if (!categoryId) {
                showToast('请选择商品分类');
                return;
            }
            
            const categoryExists = flatCategories.some(c => c.id == categoryId);
            if (!categoryExists) {
                showToast('请选择有效的商品分类');
                return;
            }
            
            let imageBase64;
            if (imageFile) {
                try {
                    imageBase64 = await getImageBase64(imageFile);
                } catch (error) {
                    showToast('图片上传失败');
                    return;
                }
            }
            
            if (editId) {
                const product = products.find(p => p.id == editId);
                if (product) {
                    product.name = name;
                    product.price = price;
                    product.stock = stock;
                    product.category_id = categoryId;
                    if (imageBase64) {
                        product.image = imageBase64;
                    }
                    
                    saveAllToStorage();
                    renderAdminProducts();
                    renderCategoryManagement();
                    renderCategoryTree();
                    renderCategorySections();
                    
                    hideAddGoodsModal();
                    showToast('商品已更新成功');
                }
            } else {
                const newProduct = {
                    id: Date.now(),
                    name: name,
                    price: price,
                    stock: stock,
                    category_id: categoryId,
                    image: imageBase64 || 'https://images.pexels.com/photos/1295573/pexels-photo-1295573.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
                };
                
                products.push(newProduct);
                saveAllToStorage();
                renderAdminProducts();
                renderCategoryManagement();
                renderCategoryTree();
                renderCategorySections();
                
                hideAddGoodsModal();
                showToast('商品已上架成功');
            }
        });
    }
    
    // ========== 我的订单页面 - 按用户过滤 ==========
    function renderCustomerOrders() {
        if (!customerOrderList) return;
        
        loadOrdersFromStorage();
        
        // 如果未登录，不显示任何订单
        if (!currentUser) {
            customerOrderList.innerHTML = `
                <div class="empty-orders">
                    <div class="empty-orders-icon">📦</div>
                    <div class="empty-orders-text">请先登录查看订单</div>
                    <div class="empty-orders-subtext">登录后即可查看您的订单历史</div>
                </div>
            `;
            updateStatusCounts();
            return;
        }
        
        // 只显示当前用户的订单
        let userOrders = orders.filter(order => order.userId === currentUser.id);
        
        if (customerFilter.status !== '全部') {
            if (customerFilter.status === '配送完成') {
                userOrders = userOrders.filter(order => order.status === '已完成' || order.status === '已送达');
            } else {
                userOrders = userOrders.filter(order => order.status === customerFilter.status);
            }
        }
        
        if (customerFilter.date) {
            const filterDate = new Date(customerFilter.date).setHours(0,0,0,0);
            userOrders = userOrders.filter(order => {
                if (!order.time) return false;
                const orderDate = new Date(order.time.split(' ')[0].replace(/\//g, '-')).setHours(0,0,0,0);
                return orderDate === filterDate;
            });
        }
        
        userOrders.sort((a, b) => (b.time || '').localeCompare(a.time || ''));
        updateStatusCounts();
        
        if (userOrders.length === 0) {
            let emptyMessage = '暂无订单';
            if (customerFilter.status !== '全部' && customerFilter.date) {
                emptyMessage = `暂无 ${customerFilter.status} 且日期为 ${customerFilter.date} 的订单`;
            } else if (customerFilter.status !== '全部') {
                emptyMessage = `暂无 ${customerFilter.status} 的订单`;
            } else if (customerFilter.date) {
                emptyMessage = `暂无 ${customerFilter.date} 的订单`;
            }
            
            customerOrderList.innerHTML = `
                <div class="empty-orders">
                    <div class="empty-orders-icon">📦</div>
                    <div class="empty-orders-text">${emptyMessage}</div>
                    <div class="empty-orders-subtext">快去购物吧，美味等你来选~</div>
                </div>
            `;
            return;
        }
        
        customerOrderList.innerHTML = '';
        userOrders.forEach(order => {
            const productNames = order.products.map(p => p.name).join('、');
            let statusClass = '';
            if (order.status === '已接单') statusClass = 'status-已接单';
            else if (order.status === '配送中') statusClass = 'status-配送中';
            else if (order.status === '已完成' || order.status === '已送达') statusClass = 'status-配送完成';
            
            let displayStatus = order.status;
            if (order.status === '已完成' || order.status === '已送达') displayStatus = '配送完成';
            
            const item = document.createElement('div');
            item.className = 'bg-white p-4 rounded-lg shadow-sm border';
            item.innerHTML = `
                <div class="flex justify-between items-start mb-2">
                    <span class="font-bold text-gray-800">订单号: ${order.id}</span>
                    <span class="order-status-badge ${statusClass}">${displayStatus}</span>
                </div>
                <div class="text-sm text-gray-600 mb-1">🍱 商品: ${productNames}</div>
                <div class="text-sm text-gray-600 mb-1">📍 配送: ${order.remarks || '无备注'}</div>
                <div class="flex justify-between items-center mt-2">
                    <span class="text-pink-500 font-bold text-base">¥${(order.amount || 0).toFixed(2)}</span>
                    <span class="text-xs text-gray-400">🕐 ${order.time || ''}</span>
                </div>
            `;
            customerOrderList.appendChild(item);
        });
    }
    
    function updateStatusCounts() {
        if (!currentUser) {
            const counts = { '全部': 0, '已接单': 0, '配送中': 0, '配送完成': 0 };
            const statusTabs = document.querySelectorAll('.status-tab');
            statusTabs.forEach(tab => {
                const status = tab.dataset.status;
                const countSpan = tab.querySelector('.count');
                if (countSpan && counts[status] !== undefined) {
                    countSpan.textContent = counts[status];
                }
            });
            return;
        }
        
        const userOrders = orders.filter(order => order.userId === currentUser.id);
        const counts = {
            '全部': userOrders.length,
            '已接单': userOrders.filter(o => o.status === '已接单').length,
            '配送中': userOrders.filter(o => o.status === '配送中').length,
            '配送完成': userOrders.filter(o => o.status === '已完成' || o.status === '已送达').length
        };
        
        const statusTabs = document.querySelectorAll('.status-tab');
        statusTabs.forEach(tab => {
            const status = tab.dataset.status;
            const countSpan = tab.querySelector('.count');
            if (countSpan && counts[status] !== undefined) {
                countSpan.textContent = counts[status];
            }
        });
    }
    
    function rebuildCustomerOrderFilters() {
        const myOrdersPage = document.getElementById('my-orders-page');
        if (!myOrdersPage) return;
        
        const main = myOrdersPage.querySelector('main');
        if (!main) return;
        
        const existingStatusNav = main.querySelector('.order-status-nav');
        const existingDateFilter = main.querySelector('.customer-date-filter');
        if (existingStatusNav) existingStatusNav.remove();
        if (existingDateFilter) existingDateFilter.remove();
        
        const statusNav = document.createElement('div');
        statusNav.className = 'order-status-nav';
        statusNav.innerHTML = `
            <button class="status-tab active" data-status="全部">全部 <span class="count">0</span></button>
            <button class="status-tab" data-status="已接单">已接单 <span class="count">0</span></button>
            <button class="status-tab" data-status="配送中">配送中 <span class="count">0</span></button>
            <button class="status-tab" data-status="配送完成">配送完成 <span class="count">0</span></button>
        `;
        
        const dateFilterBar = document.createElement('div');
        dateFilterBar.className = 'customer-date-filter';
        dateFilterBar.innerHTML = `
            <div class="filter-label"><span>📅 订单日期</span></div>
            <div class="date-picker-group">
                <div class="date-input-wrapper">
                    <input type="date" id="customer-order-date" class="date-input" value="${customerFilter.date || ''}">
                    <span class="date-clear-icon" id="clear-customer-date" title="清空日期">✕</span>
                </div>
                <button id="apply-customer-filter" class="filter-btn">查询</button>
                <button id="reset-customer-filter" class="clear-filter-btn">重置</button>
            </div>
        `;
        
        const orderList = document.getElementById('customer-order-list');
        if (orderList) {
            main.insertBefore(statusNav, orderList);
            main.insertBefore(dateFilterBar, orderList);
        }
        
        const statusTabs = document.querySelectorAll('.status-tab');
        statusTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                statusTabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                customerFilter.status = this.dataset.status;
                renderCustomerOrders();
            });
        });
        
        const applyBtn = document.getElementById('apply-customer-filter');
        const resetBtn = document.getElementById('reset-customer-filter');
        const dateInput = document.getElementById('customer-order-date');
        const clearDateBtn = document.getElementById('clear-customer-date');
        
        if (applyBtn) {
            applyBtn.addEventListener('click', function() {
                if (dateInput.value) {
                    customerFilter.date = dateInput.value;
                    renderCustomerOrders();
                } else {
                    showToast('请先选择日期');
                }
            });
        }
        
        if (resetBtn) {
            resetBtn.addEventListener('click', function() {
                customerFilter = { status: '全部', date: '' };
                if (dateInput) dateInput.value = '';
                statusTabs.forEach(t => t.classList.remove('active'));
                document.querySelector('.status-tab[data-status="全部"]')?.classList.add('active');
                renderCustomerOrders();
            });
        }
        
        if (clearDateBtn) {
            clearDateBtn.addEventListener('click', function() {
                if (dateInput) {
                    dateInput.value = '';
                    customerFilter.date = '';
                    renderCustomerOrders();
                }
            });
        }
        
        if (dateInput) {
            dateInput.addEventListener('change', function() {
                if (!this.value) {
                    customerFilter.date = '';
                    renderCustomerOrders();
                }
            });
        }
        
        setTimeout(() => {
            updateStatusCounts();
        }, 100);
    }
    
    // ========== 管理员导航 ==========
    function initAdminNav() {
        if (navOrder) {
            navOrder.addEventListener('click', function() {
                document.querySelectorAll('.admin-nav-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                this.classList.add('active');
                
                moduleOrder.classList.add('active');
                moduleCategory.classList.remove('active');
                moduleProduct.classList.remove('active');
                
                renderOrders();
            });
        }
        
        if (navCategory) {
            navCategory.addEventListener('click', function() {
                document.querySelectorAll('.admin-nav-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                this.classList.add('active');
                
                moduleOrder.classList.remove('active');
                moduleCategory.classList.add('active');
                moduleProduct.classList.remove('active');
                
                renderCategoryManagement();
            });
        }
        
        if (navProduct) {
            navProduct.addEventListener('click', function() {
                document.querySelectorAll('.admin-nav-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                this.classList.add('active');
                
                moduleOrder.classList.remove('active');
                moduleCategory.classList.remove('active');
                moduleProduct.classList.add('active');
                
                renderAdminProducts();
            });
        }
    }
    
    function initBottomNav() {
        navItems.forEach(item => {
            item.addEventListener('click', function() {
                const targetPageId = this.dataset.page;
                let pageName;
                if (targetPageId === 'home-page') {
                    pageName = 'home';
                } else if (targetPageId === 'my-orders-page') {
                    pageName = 'myOrders';
                } else {
                    pageName = targetPageId.replace('-page', '');
                }
                navigateTo(pageName);
            });
        });
    }
    
    // ========== 结算页面 ==========
    if (dormBuilding) {
        dormBuilding.addEventListener('input', checkCheckoutForm);
    }
    if (dormNumber) {
        dormNumber.addEventListener('input', checkCheckoutForm);
    }
    if (phoneNumber) {
        phoneNumber.addEventListener('input', checkCheckoutForm);
    }
    
    if (wechatPay) {
        wechatPay.addEventListener('click', () => {
            wechatPay.classList.add('border-indigo-600', 'bg-indigo-50');
            if (alipayPay) alipayPay.classList.remove('border-indigo-600', 'bg-indigo-50');
            selectedPayment = 'wechat';
            checkCheckoutForm();
        });
    }
    
    if (alipayPay) {
        alipayPay.addEventListener('click', () => {
            alipayPay.classList.add('border-indigo-600', 'bg-indigo-50');
            if (wechatPay) wechatPay.classList.remove('border-indigo-600', 'bg-indigo-50');
            selectedPayment = 'alipay';
            checkCheckoutForm();
        });
    }
    
    if (confirmPaymentBtn) {
        confirmPaymentBtn.addEventListener('click', function() {
            // 再次检查登录状态
            if (!currentUser) {
                showLoginTip();
                return;
            }
            
            const building = dormBuilding ? dormBuilding.value.trim() : '';
            const number = dormNumber ? dormNumber.value.trim() : '';
            const phone = phoneNumber ? phoneNumber.value.trim() : '';
            const remarks = checkoutRemarks ? checkoutRemarks.value.trim() : '无';
            
            if (!building || !number || !phone) {
                showToast('请填写所有必填项');
                return;
            }
            
            const phoneReg = /^1[3-9]\d{9}$/;
            if (!phoneReg.test(phone)) {
                showToast('请输入有效的11位手机号码');
                return;
            }
            
            if (!selectedPayment) {
                showToast('请选择支付方式');
                return;
            }
            
            const finalRemarks = `宿舍楼：${building} | 门牌号：${number} | 备注：${remarks}`;
            const totalAmount = calculateTotalPrice();
            
            // 创建新订单，关联当前用户ID - 确保userId保存正确
            const newOrder = {
                id: Date.now(),
                userId: currentUser.id,  // 保持为数字类型
                username: currentUser.username, // 额外保存用户名，方便显示
                contact: {
                    phone: phone
                },
                products: [...selectedProducts],
                remarks: finalRemarks,
                amount: totalAmount,
                status: '已接单',
                time: new Date().toLocaleString('zh-CN'),
                payment_type: selectedPayment === 'wechat' ? '微信支付' : '支付宝支付'
            };
            
            console.log('创建新订单:', newOrder); // 调试用
            
            let existingOrders = JSON.parse(localStorage.getItem('orders') || '[]');
            existingOrders.unshift(newOrder);
            localStorage.setItem('orders', JSON.stringify(existingOrders));
            
            orders = existingOrders;
            
            selectedProducts = [];
            updateCartDisplay();
            
            paymentSuccessModal.classList.remove('hidden');
        });
    }
    
    if (paymentSuccessClose) {
        paymentSuccessClose.addEventListener('click', () => {
            paymentSuccessModal.classList.add('hidden');
            navigateTo('myOrders');
        });
    }
    
    if (backToCartBtn) {
        backToCartBtn.addEventListener('click', () => {
            navigateTo('home');
            openCart();
        });
    }
    
    if (backToHomeFromCheckout) {
        backToHomeFromCheckout.addEventListener('click', () => {
            navigateTo('home');
        });
    }
    
    // ========== 快捷键管理员登录 ==========
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey && e.shiftKey && e.key === 'A') {
            e.preventDefault();
            const modal = document.getElementById('admin-password-modal');
            if (modal) {
                modal.classList.remove('hidden');
                const pwdInput = document.getElementById('admin-password');
                const errorTip = document.getElementById('password-error');
                if (pwdInput) pwdInput.value = '';
                if (errorTip) errorTip.classList.add('hidden');
            }
        }
    });
    
    const ADMIN_PASSWORD = 'DSNSCDGZ';
    const verifyBtn = document.getElementById('verify-password-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    
    if (verifyBtn) {
        verifyBtn.addEventListener('click', () => {
            const pwdInput = document.getElementById('admin-password');
            const errorTip = document.getElementById('password-error');
            const modal = document.getElementById('admin-password-modal');
            if (!pwdInput || !errorTip || !modal) return;
            const inputPwd = pwdInput.value.trim();
            if (inputPwd === ADMIN_PASSWORD) {
                isAdmin = true;
                modal.classList.add('hidden');
                
                // 先隐藏所有页面
                document.querySelectorAll('.page').forEach(page => {
                    page.classList.remove('active');
                    page.classList.add('hidden');
                });
                
                // 显示管理员页面
                document.getElementById('admin-page').classList.remove('hidden');
                document.getElementById('admin-page').classList.add('active');
                
                // 隐藏底部导航
                document.querySelectorAll('.front-footer').forEach(footer => {
                    footer.style.display = 'none';
                });
                
                // 初始化管理员页面
                navOrder.classList.add('active');
                moduleOrder.classList.add('active');
                moduleCategory.classList.remove('active');
                moduleProduct.classList.remove('active');
                
                renderOrders();
                renderCategoryManagement();
                renderAdminProducts();
                showToast('管理员登录成功');
            } else {
                errorTip.classList.remove('hidden');
                pwdInput.focus();
            }
        });
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            const modal = document.getElementById('admin-password-modal');
            if (modal) modal.classList.add('hidden');
        });
    }
    
    if (logoutAdminBtn) {
        logoutAdminBtn.addEventListener('click', () => {
            if (confirm('确定要退出管理页面吗？')) {
                isAdmin = false;
                
                // 先隐藏所有页面
                document.querySelectorAll('.page').forEach(page => {
                    page.classList.remove('active');
                    page.classList.add('hidden');
                });
                
                // 显示首页
                document.getElementById('home-page').classList.remove('hidden');
                document.getElementById('home-page').classList.add('active');
                
                // 显示底部导航
                document.querySelectorAll('.front-footer').forEach(footer => {
                    footer.style.display = 'block';
                });
                
                showToast('管理员已退出');
            }
        });
    }
    
    // ========== 登录注册事件绑定 ==========
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const ordersLogoutBtn = document.getElementById('orders-logout-btn');
    const closeLoginModal = document.getElementById('close-login-modal');
    const closeRegisterModal = document.getElementById('close-register-modal');
    const gotoRegister = document.getElementById('goto-register');
    const gotoLogin = document.getElementById('goto-login');
    const loginSubmit = document.getElementById('login-submit');
    const registerSubmit = document.getElementById('register-submit');
    const toggleLoginPassword = document.getElementById('toggle-login-password');
    const toggleRegisterPassword = document.getElementById('toggle-register-password');
    const toggleRegisterConfirm = document.getElementById('toggle-register-confirm');
    
    // 登录按钮
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            const loginModal = document.getElementById('login-modal');
            if (loginModal) loginModal.style.display = 'block';
        });
    }
    
    // 注册按钮
    if (registerBtn) {
        registerBtn.addEventListener('click', function() {
            const registerModal = document.getElementById('register-modal');
            if (registerModal) registerModal.style.display = 'block';
        });
    }
    
    // 关闭登录
    if (closeLoginModal) {
        closeLoginModal.addEventListener('click', function() {
            const loginModal = document.getElementById('login-modal');
            if (loginModal) loginModal.style.display = 'none';
        });
    }
    
    // 关闭注册
    if (closeRegisterModal) {
        closeRegisterModal.addEventListener('click', function() {
            const registerModal = document.getElementById('register-modal');
            if (registerModal) registerModal.style.display = 'none';
        });
    }
    
    // 跳转到注册
    if (gotoRegister) {
        gotoRegister.addEventListener('click', function(e) {
            e.preventDefault();
            const loginModal = document.getElementById('login-modal');
            const registerModal = document.getElementById('register-modal');
            if (loginModal) loginModal.style.display = 'none';
            if (registerModal) registerModal.style.display = 'block';
        });
    }
    
    // 跳转到登录
    if (gotoLogin) {
        gotoLogin.addEventListener('click', function(e) {
            e.preventDefault();
            const registerModal = document.getElementById('register-modal');
            const loginModal = document.getElementById('login-modal');
            if (registerModal) registerModal.style.display = 'none';
            if (loginModal) loginModal.style.display = 'block';
        });
    }
    
    // 密码显示切换
    if (toggleLoginPassword) {
        const loginPassword = document.getElementById('login-password');
        toggleLoginPassword.addEventListener('click', function() {
            const type = loginPassword.type === 'password' ? 'text' : 'password';
            loginPassword.type = type;
            this.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
        });
    }
    
    if (toggleRegisterPassword) {
        const registerPassword = document.getElementById('register-password');
        toggleRegisterPassword.addEventListener('click', function() {
            const type = registerPassword.type === 'password' ? 'text' : 'password';
            registerPassword.type = type;
            this.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
        });
    }
    
    if (toggleRegisterConfirm) {
        const registerConfirmPassword = document.getElementById('register-confirm-password');
        toggleRegisterConfirm.addEventListener('click', function() {
            const type = registerConfirmPassword.type === 'password' ? 'text' : 'password';
            registerConfirmPassword.type = type;
            this.textContent = type === 'password' ? '👁️' : '👁️‍🗨️';
        });
    }
    
    // 密码一致性检查
    const registerPassword = document.getElementById('register-password');
    const registerConfirmPassword = document.getElementById('register-confirm-password');
    const passwordError = document.getElementById('password-error');
    
    function checkPasswordMatch() {
        if (registerPassword && registerConfirmPassword) {
            if (registerPassword.value !== registerConfirmPassword.value) {
                if (passwordError) passwordError.style.display = 'block';
                return false;
            } else {
                if (passwordError) passwordError.style.display = 'none';
                return true;
            }
        }
        return true;
    }
    
    if (registerPassword) {
        registerPassword.addEventListener('input', checkPasswordMatch);
    }
    
    if (registerConfirmPassword) {
        registerConfirmPassword.addEventListener('input', checkPasswordMatch);
    }
    
    // 登录提交
    if (loginSubmit) {
        loginSubmit.addEventListener('click', function() {
            const loginUsername = document.getElementById('login-username');
            const loginPassword = document.getElementById('login-password');
            const loginError = document.getElementById('login-error');
            
            const username = loginUsername ? loginUsername.value.trim() : '';
            const password = loginPassword ? loginPassword.value.trim() : '';
            
            if (!username || !password) {
                if (loginError) {
                    loginError.textContent = '请输入用户名和密码';
                    loginError.style.display = 'block';
                }
                return;
            }
            
            loadUsers();
            const user = users.find(u => u.username === username && u.password === password);
            
            if (user) {
                currentUser = { id: user.id, username: user.username };
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                const loginModal = document.getElementById('login-modal');
                if (loginModal) loginModal.style.display = 'none';
                
                updateUIForLogin();
                
                if (loginUsername) loginUsername.value = '';
                if (loginPassword) loginPassword.value = '';
                if (loginError) loginError.style.display = 'none';
                
                showToast('登录成功！');
            } else {
                if (loginError) {
                    loginError.textContent = '用户名或密码错误';
                    loginError.style.display = 'block';
                }
            }
        });
    }
    
    // 注册提交
    if (registerSubmit) {
        registerSubmit.addEventListener('click', function() {
            const registerUsername = document.getElementById('register-username');
            const registerPassword = document.getElementById('register-password');
            const registerConfirmPassword = document.getElementById('register-confirm-password');
            const registerError = document.getElementById('register-error');
            
            const username = registerUsername ? registerUsername.value.trim() : '';
            const password = registerPassword ? registerPassword.value.trim() : '';
            const confirmPassword = registerConfirmPassword ? registerConfirmPassword.value.trim() : '';
            
            if (!username || !password || !confirmPassword) {
                if (registerError) {
                    registerError.textContent = '请填写所有字段';
                    registerError.style.display = 'block';
                }
                return;
            }
            
            if (password !== confirmPassword) {
                if (passwordError) passwordError.style.display = 'block';
                return;
            }
            
            loadUsers();
            if (users.some(u => u.username === username)) {
                if (registerError) {
                    registerError.textContent = '用户名已存在';
                    registerError.style.display = 'block';
                }
                return;
            }
            
            const newUser = { id: Date.now(), username, password };
            users.push(newUser);
            saveUsers();
            
            const registerModal = document.getElementById('register-modal');
            if (registerModal) registerModal.style.display = 'none';
            
            if (registerUsername) registerUsername.value = '';
            if (registerPassword) registerPassword.value = '';
            if (registerConfirmPassword) registerConfirmPassword.value = '';
            if (registerError) registerError.style.display = 'none';
            if (passwordError) passwordError.style.display = 'none';
            
            showToast('注册成功，请登录');
            
            const loginModal = document.getElementById('login-modal');
            if (loginModal) loginModal.style.display = 'block';
        });
    }
    
    // 退出登录
    function logout() {
        currentUser = null;
        localStorage.removeItem('currentUser');
        updateUIForLogout();
        showToast('已退出登录');
        
        // 如果在订单页，刷新订单列表
        if (!pages.myOrders.classList.contains('hidden')) {
            renderCustomerOrders();
        }
    }
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', logout);
    }
    
    if (ordersLogoutBtn) {
        ordersLogoutBtn.addEventListener('click', logout);
    }
    
    // 点击背景关闭
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    
    if (loginModal) {
        loginModal.addEventListener('click', function(e) {
            if (e.target === loginModal) {
                loginModal.style.display = 'none';
            }
        });
    }
    
    if (registerModal) {
        registerModal.addEventListener('click', function(e) {
            if (e.target === registerModal) {
                registerModal.style.display = 'none';
            }
        });
    }
    
    // ========== 拦截加入购物车和结算按钮 ==========
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart-btn') && !e.target.disabled) {
            if (!currentUser) {
                e.preventDefault();
                e.stopPropagation();
                showLoginTip();
                return false;
            }
        }
    }, true);
    
    // 重新绑定结算按钮的函数
    function bindCheckoutButtons() {
        console.log('重新绑定结算按钮');
        
        // 底部导航的去结算按钮
        const bottomBtn = document.getElementById('cart-checkout-btn');
        if (bottomBtn) {
            const newBottomBtn = bottomBtn.cloneNode(true);
            bottomBtn.parentNode.replaceChild(newBottomBtn, bottomBtn);
            
            // 设置按钮状态
            newBottomBtn.disabled = selectedProducts.length === 0;
            
            newBottomBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                console.log('底部结算按钮被点击');
                
                if (!currentUser) {
                    showLoginTip();
                    return;
                }
                
                if (selectedProducts.length === 0) {
                    showToast('购物车是空的');
                    return;
                }
                
                goToCheckout();
            });
        }
        
        // 购物车弹窗的去结算按钮
        const modalBtn = document.getElementById('cart-page-checkout-btn');
        if (modalBtn) {
            const newModalBtn = modalBtn.cloneNode(true);
            modalBtn.parentNode.replaceChild(newModalBtn, modalBtn);
            
            // 设置按钮状态
            newModalBtn.disabled = selectedProducts.length === 0;
            
            newModalBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                console.log('购物车弹窗结算按钮被点击');
                
                if (!currentUser) {
                    showLoginTip();
                    return;
                }
                
                if (selectedProducts.length === 0) {
                    showToast('购物车是空的');
                    return;
                }
                
                goToCheckout();
            });
        }
    }
    
    // ========== 事件绑定 ==========
    if (cartIcon) {
        cartIcon.addEventListener('click', openCart);
    }
    
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCart);
    }
    
    // ========== 初始化 ==========
    function init() {
        console.log('初始化应用...');
        
        initData();
        checkLoginStatus();
        
        // 绑定事件
        if (productCategoriesContainer) {
            productCategoriesContainer.addEventListener('click', (e) => {
                const btn = e.target.closest('.add-to-cart-btn');
                if (!btn) return;
                
                // 已经通过全局拦截检查登录，这里只需要处理加入购物车逻辑
                const productId = btn.dataset.id;
                const product = products.find(p => p.id == productId);
                
                if (product && product.stock > 0) {
                    selectedProducts.push({...product});
                    updateCartDisplay();
                    product.stock--;
                    saveAllToStorage();
                    
                    renderCategorySections();
                    showToast('已加入购物车');
                }
            });
        }
        
        if (cartItemsList) {
            cartItemsList.addEventListener('click', (e) => {
                const target = e.target;
                if (target.classList.contains('cart-increase')) {
                    const productId = target.dataset.id;
                    handleCartItemChange(productId, 'increase');
                } else if (target.classList.contains('cart-decrease')) {
                    const productId = target.dataset.id;
                    handleCartItemChange(productId, 'decrease');
                } else if (target.classList.contains('cart-remove')) {
                    const productId = target.dataset.id;
                    handleCartRemove(productId);
                }
            });
        }
        
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', handleClearCart);
        }
        
        bindAdminEvents();
        bindDateFilterEvents();
        initAdminNav();
        initBottomNav();
        
        // 绑定结算按钮
        bindCheckoutButtons();
        
        navigateTo('home');
        updateCartDisplay();
        
        console.log('初始化完成');
    }
    
    init();
});