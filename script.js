// thus here we would be needing to implement the toast function

// this basically stores what happens when we would be saving flash cards
const saveFlashcardBtn = document.getElementById("saveFlashcardBtn");
// this will be implemented when we would be saving the flashcard
const statsDisplay = document.getElementById("statsDisplay");
// and then we would be fetching the toast
const toast = document.getElementById("toast");
// now we would be needing to fetch the study mode first
const studyMode = document.getElementById("studyMode");
// we would be needing to fetch the study card button which is basically the flip button
const flipStudyCardbtn = document.getElementById("flipStudyCardBtn");

// we would be implementing the close study element
const closeStudyBtn = document.getElementById("closeStudy");

// adding event listener for flip card functionlaity
flipStudyCardBtn.addEventListener("click" , flipcard);
// now we would be saving a flashcard
// for saving a flash card , we would be needing to add an event listener adn then we would be saving this in click
// and here we should be saving the flashcard
saveFlashcardBtn.addEventListener("click", saveFlashcard);
// this will be having the flip study card button embeded inside this
// add an eventlistner for closing when you will click on close it will close
closeStudyBtn.addEventListener("click" , closeStudySession);
// this will basically everytime pull the flash cards from the local storage and show us the output
// so this will be pulling everytime from local stoage and have the count inside that


let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [];
updateStats();
updateFlashCardsDisplay();

// now whenever you would be implementing the flash card functionality , this would be showing the toast at the place
// wherever it got an empty space now we would be needing to make the toast variable great
function saveFlashcard() {
    // whatever we have typed , fetch the value from html and then put this by trim so that no white spaces are there
    const title = document.getElementById("flashcardTitle").value.trim();
    const front = document.getElementById("flashcardFront").value.trim();
    const back = document.getElementById("flashcardBack").value.trim();

    // in case of error , we would be needing to put this
    if (!title || !front || !back) {
        showToast("Please fill in all required fields", "error");
        return;
    }
    // in case of no error , we would be needing to make a flash cards and thats basically 
    // creation of new flash cards
    const newFlashCard = {
        id: Date.now().toString(),
        title,
        front,
        back,
        createdAt: new Date().toISOString(),
    };
    // then after creation of the new flash cards , we would be needing to push the new flashcards
    flashcards.push(newFlashCard);
    // after pushing this , we would be needing to put inside local storage
    // this save to local storage would be saving the files inside local storage
    saveToLocalStorage();
    clearForm();
    // just after saving the flashcard should be visible inside the bucket
    updateFlashCardsDisplay();
    // in case of success , this would be showing as success
    showToast("Flashcard saved successfully!", "success");
}

function showToast(message , type = "") {
    // thus this would be the text content which we would be showing
    toast.textContent = message;
    // we would be needing the class name because to showcase the error and success scenario
    toast.className = `toast ${type}`;
    // in the toast class we are adding a show form basically this would be adding the class show this could have 
    // added with the help of html but js is also fine
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
      }, 3000);
}

// this function would be used to save the file inside the local storage
function saveToLocalStorage() {
    // this will everytime save the flash card inside the local storage
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
    // here we would be needing to update the stats so that whenever we would be saving , out stats should be coming
    updateStats();
}

// clear form will basically clear the entire form and would be showing the values as empty when one flashcard is cone
function clearForm() {
    // this will make the value for the ans as empty
    document.getElementById("flashcardTitle").value="";
    document.getElementById("flashcardFront").value="";
    document.getElementById("flashcardBack").value="";
}

//now the place where 0 flash cards are being showing , we would be needing to have some flash cards reflected

function updateStats() {
    const count = flashcards.length;
    // we are already having the statsDisplay so we can manipulate this
    // if this would be 1 then no else else s would be there
    statsDisplay.textContent = `${count} flashcard${count !== 1 ? "s" : ""}`;
}


// now we would be displaying the saved flash cards so which ever flash card has been
// saved , now we would be displaying that

// function to update the flash cards
// this is the main function for flash cards which is if this is 0 display the box else 
// have a new html for each of the box
function updateFlashCardsDisplay() {
    // if the flashcards.size is 0 if this is 0 then show this  
    // once this has been implemented , you can see the changes in text inside flashcard container
    if (flashcards.length === 0) {
        flashcardsContainer.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-layer-group"></i>
            <h3>No Flashcards Found</h3>
            <p>Try adjusting your search or create a new flashcard.</p> 
        </div>
        `   ;
        return;
    }
    // now when one card would be there , just erase the flashcard container
    // reason why u need to save this blank because whenever we would be having a flash card 
    // we would able to delete that box and should be able to start something new
    flashcardsContainer.innerHTML = "";
    // now you would be needing to iterate over each of the cards
    flashcards.forEach((card) => {
        // this element would be creating an element which has been named as div
        const flashcardElement = document.createElement("div");
        // each div would be having a class name and that name would be flashcard
        // this is basically same as div<class>
        flashcardElement.className = "flashcard";
        // and each dataset should be havinf an id which should be the card.id itself
        // as flash card id is a json so this would be having an id for itself
        flashcardElement.dataset.id = card.id;
        
        // and this would be creating an html for the following things means it will create
        // the respective element for the following
        flashcardElement.innerHTML = `
                <div class="flashcard-content">
                    <div class="flashcard-front">
                        <h3 class="flashcard-title">${card.title}</h3>
                        <p class="flashcard-body">${card.front}</p>
                    </div> 
                    <div class="flashcard-actions">
                        <button class="edit-btn" title="Edit"><i class="fas fa-edit"></i></button>
                        <button class="delete-btn" title="Delete"><i class="fas fa-trash"></i></button>
                        <button class="study-btn" title="Study"><i class="fas fa-graduation-cap"></i></button>
                    </div>
                </div>
            `;
            // here you would be needing to add everyelement inside flash card container
            // so that we would be able to see the elements for the flashcards
        flashcardsContainer.appendChild(flashcardElement);
        //Now we would be using the edit and delete flash card things
        // thus we would be editing the flash card with the help of edit flashcards

        // fetching the constant edit buttion for each of the flashcards
        const editBtn = flashcardElement.querySelector(".edit-btn");
        const deleteBtn = flashcardElement.querySelector(".delete-btn");
        const studyBtn = flashcardElement.querySelector(".study-btn");

        // as this is a button , we would be needing to add an eventlistener to this
        // thus this will take the card.id means which card we would be taking and would be 
        // editing that
        editBtn.addEventListener("click", () => {
            editFlashcard(card.id);
        });
        // deleting the button is basically when you click on delete , this would be deleting 
        // the files
        deleteBtn.addEventListener("click", () => {
            deleteFlashcard(card.id);
        });
        // now we would be having a study button and this basically tells that everytime we 
        // would be clicking the study button this would be showing to us and then we would be passing an entire card
        studyBtn.addEventListener("click", () => {
            startStudySession(card);
        });
      });
}

// now how the edit functionality would be working basically edit functionality delete the current one
// and would be printing the rest of the elements
function editFlashcard(id) {
    // this will find the card index which will be having the id
    const cardIndex = flashcards.findIndex((card) => card.id === id);
    // this would be the index where the flash card would be present
    const card = flashcards[cardIndex];
    // now we would be putting the title , front and back here and would be setting
    // to the assigned values so that this would be appearing
    document.getElementById("flashcardTitle").value = card.title;
    document.getElementById("flashcardFront").value = card.front;
    document.getElementById("flashcardBack").value = card.back;

    // now which ever card will get edited , you need to remove the card from flash card
    // this can be done with filter means you would be needing to put filter so that the card id shouldnt be coming
    flashcards = flashcards.filter((c) => c.id !== id);
    // thus now flash cards is not having that id and now we would be needing to save the flashcard in website
    saveToLocalStorage();
    updateFlashCardsDisplay();
}

// thus this would be the implementation for the delete flash card scenario
function deleteFlashcard(id) {
    // now we would be needing to confirm that do we want to delete or not with the help of google notification
    if (confirm("Are you sure you want to delete this flashcard?")) {
        // for deleting , we would be needing to keep the id by filtering this out
        flashcards = flashcards.filter((c) => c.id !== id);
        saveToLocalStorage();
        updateFlashCardsDisplay();
        showToast("Flashcard Deleted Successfully" , "delete");
    }
}
// this function would be toggling the flipped


// now we would be working on the study button for the flash card. 
// now everytime I would be clicking on study , then a modal would be showing and when you would be 
// clicking the study button , basically the backend or the back card would be showing
function startStudySession(card) {
    // thus we are adding an active class here
    studyMode.classList.add("active");
    updateStudyCard(card);
}
// now I would be needing to study this because when we are clicking this , I am having the default values , 
// now I would be needing to change this

// now this would be activating all the things and would be assigning to study card
function updateStudyCard(card) {
    document.getElementById("studyFrontTitle").textContent = card.title;
    document.getElementById("studyFrontContent").textContent = card.front;
    document.getElementById("studyBackContent").textContent = card.back;
}
// now when you click on close , what do you want to have displayed
// the ans is you would like to see the active class only so you would be having the active class
// and you need to see the active class
function closeStudySession () {
    // thus here we are removing the active and flipped class
    studyMode.classList.remove("active");
    // one of the major thimgs which needs to be super careful that is 
    // we would be needing to remove the flipped from the studyCard because we are toggling
    // there only for that we would be needing to add that there
    studyCard.classList.remove("flipped");
}
function flipcard() {
    studyCard.classList.toggle("flipped");
}