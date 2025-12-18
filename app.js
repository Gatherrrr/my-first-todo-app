// Simple To-Do List Application
let todos = JSON.parse(localStorage.getItem('myTodos')) || [];//从本地存储加载已有的待办事项，或者初始化为空数组
const input = document.getElementById('todo-input');//找到输入框
const addButton = document.getElementById('add-button');//找到添加按钮
const todoList = document.getElementById('todo-list');//找到待办事项列表
//为添加按钮绑定点击事件
addButton.addEventListener('click', function() {
    const text = input.value;
    if (text === '') return;

    todos.push(text); // 动作 1：改数组
    renderTodos();    // 动作 2：刷新屏幕
    input.value = '';
});
//为列表容器（ul）添加点击事件监听器
todoList.addEventListener('click', function(event) {
    if (event.target.classList.contains('delete-btn')) {
        // 获取刚才在 HTML 里埋下的 index 索引
        const index = event.target.getAttribute('data-index');
        
        todos.splice(index, 1); // 动作 1：从数组删掉第 index 项
        renderTodos();          // 2. 刷新屏幕
    } 
    else if (event.target.tagName === 'SPAN') {
        event.target.classList.toggle('completed');
    }
});
//为输入框添加键盘监听器
input.addEventListener('keypress', function(event) {
    //检查按下的键是不是回车键
    if(event.key === 'Enter') {
        //这里有一个小技巧：触发添加按钮的点击事件
        //不用重写添加逻辑，直接复用已有代码
        addButton.click();//模拟点击添加按钮
    }
});
function renderTodos() {
    //清空当前列表，防止重复渲染
    todoList.innerHTML = '';
    //遍历todos数组，把每个任务变成HTML
    todos.forEach((todoText, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${todoText}</span> <button class="delete-btn" data-index="${index}">删除</button>`;
        todoList.appendChild(li);
    });
    //把最新的todos数组保存到浏览器本地存储
    localStorage.setItem('myTodos', JSON.stringify(todos));
}
renderTodos(); // 页面加载时，先把存的数据画出来