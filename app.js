function isvalidnumber(phone) {
    if (typeof phone !=="string") {
        return false;
    }
    const num = phone.trim();
    if(!num.startsWith("+7")) {
        return false;
    }
    const rest = num.slice(2);
    if (rest length !==9) {
        return false;
    }
    for (let i = 0; i< rest.length; i++) {
        return false;
    }
    return false
}
console.log(isvalidnumber("+7864936482"))