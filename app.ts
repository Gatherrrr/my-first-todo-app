/**
 * 待办事项应用 (To-Do List)
 * 使用 TypeScript 编写，通过 tsc 编译为 JavaScript
 */
export {}; // 防止全局变量污染
//定义任务的“形状”
interface Todo {
    id: number;        // 任务的唯一标识符
    text: string;     // 任务内容
    completed: boolean; // 是否已完成
}
//现在的todos数组不再是简单的字符串数组string[]，而是Todo对象的数组[]
let todos: Todo[] = JSON.parse(localStorage.getItem('myTodos') || '[]');
// --- 1. 获取 DOM 元素 ---
// 使用 'as' (类型断言) 告诉 TypeScript 这些元素的具体类型，否则 TS 会认为它们只是通用的 Element
const input = document.getElementById('todo-input') as HTMLInputElement;     // 输入框
const addButton = document.getElementById('add-button') as HTMLButtonElement; // 添加按钮
const todoList = document.getElementById('todo-list') as HTMLUListElement;    // 列表容器 (ul)

// --- 2. 初始化数据 ---
// 从浏览器的 localStorage 加载数据。如果没存过，就给一个空数组的字符串 '[]'
// JSON.parse 会把字符串转回真正的数组

// --- 3. 事件监听 ---

// 监听添加按钮的点击
addButton.addEventListener('click', function() {
    addTodo(); // 调用添加函数
});

// 监听整个列表区域的点击 (事件委托)
todoList.addEventListener('click', function(event: MouseEvent) {
    // 明确告诉 TS，点击的目标是一个 HTML 元素
    const target = event.target as HTMLElement;

    //获取点击项对应的ID
    //我们找一下当前点击元素的父元素<li>里的删除按钮拿ID
    const deleteBtn = target.closest('.delete-btn') || target;
    const idStr = deleteBtn.getAttribute('data-id');
    const id = idStr ? parseInt(idStr) : null;

    // 情况 A: 如果点击的是“删除”按钮
    if (target.classList.contains('delete-btn')&& id !== null) {
        //使用filter过滤掉那个要删除的ID
        todos = todos.filter(t => t.id !== id);
        renderTodos(); // 重新渲染页面
    }
        else if (target.tagName === 'SPAN') {
            //这里的逻辑有点巧妙：我们需要找到对应的ID的对象并取反他的completed属性
            //先通过删除按钮拿到ID（或者我们可以从DOM结构推算）
            const idFromBtn = target.nextElementSibling?.getAttribute('data-id');
            if (idFromBtn) {
                const currentId = parseInt(idFromBtn);
                const foundTodo = todos.find(t => t.id === currentId);
                if (foundTodo) {
                    foundTodo.completed = !foundTodo.completed; // 切换完成状态
                    renderTodos(); // 重新渲染页面
                }
            }
    } 
    // 情况 B: 如果点击的是任务文字 (SPAN)
   
});

// 监听输入框的回车键
input.addEventListener('keypress', (event: KeyboardEvent) => {
    if (event.key === 'Enter') {
        addTodo();
    }
});

// --- 4. 核心功能函数 ---

/**
 * 添加任务函数
 */
function addTodo(){
    const text = input.value.trim(); // 获取并去除首尾空格
    if (text === '') return;               // 如果输入为空，直接返回不处理

    //创建一个新的Todo对象，而不是只存储字符串
    const newTodo: Todo = {
        id: Date.now(), // 使用时间戳作为唯一ID
        text: text,     // 任务内容
        completed: false // 默认未完成
    };
    todos.push(newTodo);               // 把新任务添加到数组中
    input.value = '';                  // 清空输入框
    input.focus();                     // 让输入框重新获得焦点
    renderTodos();                     // 重新渲染页面
}
/**
 * 渲染列表函数：将 todos 数组的内容同步到网页 HTML 上
 */
function renderTodos(): void {
    todoList.innerHTML = ''; // 先清空当前列表内容

    todos.forEach((todo: Todo) => {//这里的参数是 Todo 对象
        const li = document.createElement('li'); // 创建一个新的列表项 (li)

        //如果任务已完成，给span添加已完成的样式
        const completedClass = todo.completed ? 'completed' : '';

        li.innerHTML = `
            <span class="${completedClass}">${todo.text}</span>
            <button class="delete-btn" data-id="${todo.id}">删除</button>
        `;

        todoList.appendChild(li); // 把新的列表项添加到 ul 中
    });

   localStorage.setItem('myTodos', JSON.stringify(todos)); // 同步更新本地存储
}
// --- 5. 页面初始化 ---
// 当页面刷新或第一次打开时，先执行一次渲染，把存好的数据显示出来
renderTodos();