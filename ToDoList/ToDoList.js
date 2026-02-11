const addButton = document.getElementById("button");
const textInput = document.getElementById("text_input");
const toDo = document.getElementById("to_do");
const closeButton = document.getElementById("close-button");
addButton.addEventListener("click", () =>
{
   toDo.style.display = "block";
   const newWord = document.createElement('p');
    newWord.className = "task-item";
   newWord.textContent = textInput.value+"";
   const buttonCopy = closeButton.cloneNode(true);
   buttonCopy.style.display = "inline";
   buttonCopy.addEventListener("click", () => {
      newWord.remove();
   })
   newWord.appendChild(buttonCopy);
   toDo.appendChild(newWord);
   textInput.value = "";
});