import Buyable from './Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        this._items.push(item);
    }

    get items(): Buyable[] {
        return [...this._items];
    }

    sumAll(): number {
        return this.items.reduce((acc, el) => acc + el.price, 0)
    }

    discount(num: number): number {
        return this.sumAll() - num;
    }


    discountInterest(num: number): number {
        if (num > 100) {
            throw new Error("Скидка в процентах не может быть больше 100")
        }
        return ((100 - num) / 100 * this.sumAll());
    }

    remove(id: number): void {
        this.items.forEach((el, index) => {
            if (el.id === id) {
                this._items.splice(index, 1);
            }
        })
    }
}
