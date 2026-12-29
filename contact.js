const contacts=[
    ["Sunny",1234567890,"sunny@gmail.com"],
    ["Rahul",9876543210,"rahul@gmail.com"],
    ["Amit",7418529630,"amit@gmail.com"]
];
function addContact(name,mob,email){
    contacts.push([name,mob,email]);
}
function viewContacts(){
    contacts.forEach(c=>{
        console.log(c)
    });
}

function viewContactByName(name){
    const index=contacts.findIndex(contact=>contact[0]===name);
    if(index===-1){
        console.log("Contact found!")
    }
    const removedKontact=contacts.splice(index,1);
    console.log(removedKontact);
}
function deleteContactByName(name){
    const index =contacts.findIndex(contact=>contact[0]===name);
    if(index===-1){
        console.log("Contact found!")
    }
    const removedContact= contacts.splice(index,1);
    //due to splice, the original contact array will also be modified
}

console.log("before adding:-- ");
viewContacts();

console.log("after adding: ");
addContact("Rakesh",8521473690,"rakesh@gmail.com");
viewContacts();

console.log("before removal-->");
viewContacts();
console.log("after removal:-->");
deleteContactByName("Rahul");
viewContacts();
console.log("view contact by name:");
viewContactByName("Rakesh");

