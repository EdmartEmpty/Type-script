import Cart from '../ts/cart';

test('new card should be empty', () => {
    const cart = new Cart();

    expect(cart.items.length).toBe(0);


});

test('items arr', () => {
    const cart = new Cart();

    cart.add({ id: 1, name: "Oleg", price: 10 });
    cart.add({ id: 2, name: "Vova", price: 20 });
    expect(cart.items).toEqual([{ id: 1, name: "Oleg", price: 10 }, { id: 2, name: "Vova", price: 20 }]);

});

test('sumAll', () => {
    const cart = new Cart();

    cart.add({ id: 1, name: "Oleg", price: 10 });
    cart.add({ id: 2, name: "Vova", price: 20 });
    expect(cart.sumAll()).toBe(30);

});



test('discount', () => {
    const cart = new Cart();

    cart.add({ id: 1, name: "Oleg", price: 10 });
    cart.add({ id: 2, name: "Vova", price: 20 });
    expect(cart.discount(10)).toBe(20);

});

test('discountInterest', () => {
    const cart = new Cart();

    cart.add({ id: 1, name: "Oleg", price: 10 });
    cart.add({ id: 2, name: "Vova", price: 20 });
    expect(cart.discountInterest(10)).toBe(27);
    
});

 


test('discountInterest with error', () => {
    const cart = new Cart();

    cart.add({ id: 1, name: "Oleg", price: 10 });
    cart.add({ id: 2, name: "Vova", price: 20 });
    expect(() => {
    cart.discountInterest(101);}).toThrow(new Error("Скидка в процентах не может быть больше 100"))
   
});


test('remove', () => {
    const cart = new Cart();

    cart.add({ id: 1, name: "Oleg", price: 10 });
    cart.add({ id: 2, name: "Vova", price: 20 });
    cart.remove(1)
    expect(cart.items.length).toBe(1);
    
});