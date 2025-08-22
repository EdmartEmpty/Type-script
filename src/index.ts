import Movie from "./ts/movie";
import Cart from "./ts/cart";

let a = new Movie("a",1,"b","c","d","22");

let c = new Cart();
console.log(a);
c.add({id:1,name:"name",price:30});
c.add({id:2,name:"Oleg",price:10});
console.log(c.discountInterest(10));

c.remove(1);

console.log(c.items);