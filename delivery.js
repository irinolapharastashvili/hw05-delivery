// delivery.js - ითვლის მიტანის საფასურს და ბეჭდავს შედეგს ერთი წინადადებით.
// Rules: მიტანა უფასოა წევრებისთვის ან თუ შეკვეთა 50 ლარი ან მეტია.
//        სხვა შემთხვევაში საფასურია 3 ლარს პლუს 0.5 ლარი ყოველ კილომეტრზე.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation

const distanceFee = 3 + distanceKm * 0.5;

// decision

let delivery

if (isMember === true || orderTotal >= 50) {
  delivery = "Delivery: $0";
} else {
  delivery = distanceFee;
}

//

let freeDelivery
 
freeDelivery = (orderTotal >= 50 && distanceKm <= 3)

// result

console.log(`Delivery: $${delivery}.`)

console.log (freeDelivery)
