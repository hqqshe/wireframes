/**
 * 通用导航脚本
 * 为所有线框图页面添加导航功能
 */

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    
    // 为所有侧边栏菜单项添加点击事件(如果还没有onclick)
    const menuItems = document.querySelectorAll('.menu-item:not([onclick])');
    menuItems.forEach(item => {
        // 如果不是当前激活页面,添加点击事件
        if (!item.classList.contains('active')) {
            item.style.cursor = 'pointer';
            item.addEventListener('click', function() {
                // 尝试从内部链接获取href
                const link = this.querySelector('a');
                if (link) {
                    window.location.href = link.getAttribute('href');
                }
            });
        }
    });

    // 为所有表格中的"查看"、"编辑"等按钮添加点击提示
    const tableButtons = document.querySelectorAll('table button:not([onclick])');
    tableButtons.forEach(button => {
        button.style.cursor = 'pointer';
        button.addEventListener('click', function(e) {
            const buttonText = this.textContent.trim();
            console.log('点击了按钮:', buttonText);
            
            // 可以根据按钮文字判断跳转
            if (buttonText.includes('查看')) {
                // 在实际项目中,这里应该跳转到详情页
                alert('💡 查看功能: 在实际项目中将跳转到详情页');
            } else if (buttonText.includes('编辑')) {
                alert('💡 编辑功能: 在实际项目中将打开编辑弹窗');
            } else if (buttonText.includes('删除')) {
                if (confirm('确认删除吗?')) {
                    alert('💡 删除功能: 在实际项目中将调用删除API');
                }
            }
        });
    });

    // 添加悬停效果
    const clickableItems = document.querySelectorAll('[onclick], .menu-item:not(.active)');
    clickableItems.forEach(item => {
        item.style.cursor = 'pointer';
    });
});

/**
 * 通用跳转函数
 */
function navigateTo(page) {
    window.location.href = page;
}

/**
 * 返回上一页
 */
function goBack() {
    window.history.back();
}

/**
 * 刷新当前页面
 */
function refreshPage() {
    window.location.reload();
}

/**
 * 打开新窗口
 */
function openInNewTab(url) {
    window.open(url, '_blank');
}

