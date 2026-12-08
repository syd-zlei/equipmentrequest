const form = document.getElementById("requestForm");
const message = document.getElementById("message");
const confirmation = document.getElementById("confirmation");
 
form.addEventListener("submit", function(event) {
 
    event.preventDefault();
 
    // get form values
    const name = document.getElementById("name").value.trim();
    const studentId = document.getElementById("studentId").value.trim();
    const email = document.getElementById("email").value.trim();
    const equipment = document.getElementById("equipment").value;
    const quantity = Number(document.getElementById("quantity").value);
    const borrowDate = document.getElementById("borrowDate").value;
    const returnDate = document.getElementById("returnDate").value;
    const purpose = document.getElementById("purpose").value.trim();
 
    // clear previous messages
    message.textContent = "";
    message.className = "";
    confirmation.textContent = "";
    confirmation.className = "";
 
    // validate quantity
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 2) {
        message.className = "error";
        message.textContent =
            "Error: You can only borrow a maximum of 2 equipment items per request.";
        return;
    }
 
    // validate dates
    if (returnDate <= borrowDate) {
        message.className = "error";
        message.textContent =
            "Error: Your return date must be after your borrowing date.";
        return;
    }
 
    // display confirmation
    confirmation.className = "success";
 
    const heading = document.createElement("h3");
    heading.textContent = "✓ Request Submitted Successfully!";
    confirmation.appendChild(heading);
 
    // details to display
    const details = [
        ["Borrower", name],
        ["Student ID", studentId],
        ["Email", email],
        ["Equipment", equipment],
        ["Quantity", quantity],
        ["Borrowing Date", borrowDate],
        ["Return Date", returnDate],
        ["Purpose", purpose]
    ];
 
    details.forEach(function(detail) {
 
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");
 
        strong.textContent = detail[0] + ": ";
 
        paragraph.appendChild(strong);
        paragraph.appendChild(
            document.createTextNode(detail[1])
        );
 
        confirmation.appendChild(paragraph);
    });
 
    const note = document.createElement("p");
    note.textContent =
        "Your borrowing request has been recorded for demonstration.";
 
    confirmation.appendChild(note);
 
    // scroll to confirmation
    confirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
 
});
