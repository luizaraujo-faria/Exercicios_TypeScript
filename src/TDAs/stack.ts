 export class Stack<T> {

    private items: T[] = [];

    push(item: T): void {
        this.items.push(item);
    }

    pop(): T | undefined {
        if(this.isEmpty())
            return undefined;

        const lastIndex = this.items.length - 1;
        const lastValue = this.items[lastIndex];
        this.items.length = lastIndex;   

        return lastValue;
    }

    peek(): T | undefined{
        if(!this.isEmpty())
            return undefined;

        return this.items[this.items.length - 1];
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    size(): number {
        return this.items.length;
    }
}