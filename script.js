const nameItem = document.getElementById('text-name');
const dueDate = document.getElementById('due-date');
const btn = document.getElementById('add-btn');
const textDisplay = document.getElementById('text-display');
const deleteBtn = document.querySelectorAll('.delete-btn');

const todoList = [{ name: '', date: '' }];



const addTodoList = () => {
  let todoHTML = '';
  for (i = 0; i < todoList.length; i++) {
    const todoObj = todoList[i];
    const name = todoObj.name;
    const date = todoObj.date;
    const html = `<p>
    ${name} ${date}
    <button class="delete-btn">Delete</button>
    </p>`;
    todoHTML += html;
  }
  console.log(todoHTML);
  textDisplay.innerHTML = `${todoHTML}`

  document.querySelectorAll('.delete-btn').forEach((deleteButton, i) => {
    deleteButton.addEventListener('click', () => {
      todoList.splice(i, 1);
      addTodoList();
    })
  })
}




const getName = () => {
  const nameText = nameItem.value;
  nameItem.value = '';
  const dateValue = dueDate.value;
  // console.log(nameText)
  // console.log(dateValue);
  todoList.push({
    name: nameText,
    date: dateValue
  });
  // console.log(todoList);
}





  ;

btn.addEventListener('click', () => {
  getName();
  addTodoList();
})









