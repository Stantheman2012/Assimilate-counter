let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let specialEl = document.getElementById('special-el')
let count = 0


function increment() {
    count += 1
    countEl.textContent = count
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}

function special() {
    let userEntry = prompt("Enter unit name:")
    saveEl.textContent += `${userEntry}` + ' - '
    if(userEntry === null) {
        saveEl.textContent += ' - '
    }
    
    if(userEntry === 'Picard' || 'picard') {
        specialEl.textContent = 'Welcome back, Locutus '
        alert('Easter egg found!')
    }
    
    
}
