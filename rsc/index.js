let isPalindromo = prompt("Give me a word ")

function checkPalindromo(word){
    let reverseWord = ""
        for(let i = word.length-1; i>=0; i--){
         reverseWord += `${word[i]}`
        }
return (word==reverseWord)
}
console.log(`Is this word is Palimdrome? ${checkPalindromo(isPalindromo)}`)

function checkPalindromo2(word){
    let limite =Math.floor(word.length/2)
    if (word.length%2!=0) limite--
    let isPalindrome = true
    for(let i=0; i<=limite; i++){
        if (word[i]!=word[word.length-1-i]){
            isPalindrome = false
            break
        }
    }
    return isPalindrome
}
console.log(`Is this word is Palimdrome? ${checkPalindromo2(isPalindromo)}`)

