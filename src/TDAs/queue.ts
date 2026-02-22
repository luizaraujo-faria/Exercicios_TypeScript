export class Queue<T> {
    private items: T[] = [];
    private head: number = 0; // ELEMENTO NO TOPO DA FILA

    enqueue(item: T): void {
        this.items.push(item);
    }

    dequeue(): T | undefined {
        if(this.items.length === 0) return undefined;

        const headItem = this.items[this.head];
        this.head++; // SEMPRE PULA O ELEMENTO NO TOPO E O IGNORA

        return headItem;
    }
    
    peek(): T | undefined {
        if(this.isEmpty()) return undefined;

        return this.items[0];
    }

    size(): number {
        return this.items.length;
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }
}