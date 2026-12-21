const nameItem = document.getElementById('text-name');
const dueDate = document.getElementById('due-date');
const btn = document.getElementById('add-btn');
const textDisplay = document.getElementById('text-display');
const deleteBtn = document.querySelectorAll('.delete-btn');

const todoList = ['make dinner', 'wash dishes'];

const addTodoList = () => {
  let todoHTML = '';
  for (i = 0; i < todoList.length; i++) {
    const todo = todoList[i];
    const html = `<p>
    ${todo}
    <button class="delete-btn">Delete</button>
    </p>`
    todoHTML += html;
  }
  console.log(todoHTML);
  textDisplay.innerHTML = `${todoHTML}`

  deleteBtn.forEach((deleteButton, index) => {
    deleteButton.addEventListener('click', () => {
      todo.splice(index, 1)
      getName();
      addTodoList();
    })
  })

}








const getName = () => {
  const name = nameItem.value;
  nameItem.value = '';
  todoList.push(name)
  console.log(todoList);
}



// btn.addEventListener('click', getName);
// btn.addEventListener('click', addTodoList);

btn.addEventListener('click', (e) => {
  getName();
  addTodoList();
  console.log(deleteBtn);
})









