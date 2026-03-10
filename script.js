document.querySelector('button').addEventListener('click', function() {
    let email = document.querySelector('input[type="email"]').value;
    if (email === "") {
        alert("કૃપા કરીને તમારું ઈમેઈલ એડ્રેસ લખો!");
    } else {
        alert("આભાર! અમે ટૂંક સમયમાં તમારો સંપર્ક કરીશું.");
    }
});