// The three coffees, shared by the product cards and the enquiry form.
// TODO: prices and bag sizes are stand-ins. Confirm them with Ember.
export const coffees = [
  {
    name: "House Blend",
    note: "Dark chocolate, toasted almond and brown sugar.",
    price: "$22",
    size: "250 g",
    image: "/images/product-house-blend.webp",
    alt: "A bag of House Blend tipped on its side, beans and almonds spilling onto stone",
  },
  {
    name: "Midnight Espresso",
    note: "Cacao, molasses and smoky caramel.",
    price: "$24",
    size: "250 g",
    image: "/images/product-midnight-espresso.webp",
    alt: "A bag of Midnight Espresso standing beside a cup of espresso with thick crema",
  },
  {
    name: "Đà Lạt Arabica",
    note: "Red apple, honey and jasmine.",
    price: "$28",
    size: "250 g",
    image: "/images/product-yirgacheffe.webp",
    alt: "A bag of Đà Lạt Arabica with an orange tab, standing on stone in soft light",
  },
];

export const coffeeNames = coffees.map((coffee) => coffee.name);
